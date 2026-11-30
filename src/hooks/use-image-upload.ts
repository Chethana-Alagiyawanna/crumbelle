"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import type {
  ImageUploadItem,
  ImageUploadHandler,
  ImageValidationConfig,
  ImageValidationError,
} from "@/components/ui/image-upload/types";

import {
  DEFAULT_MAX_FILES,
  validateImageFile,
  validateImageFiles,
  createImageUploadItem,
  revokeImagePreview,
  normalizeUploadProgress,
  normalizeImageSortOrder,
  ensurePrimaryImage,
  setPrimaryImage as setPrimaryImageUtil,
  reorderImages as reorderImagesUtil,
} from "@/components/ui/image-upload/image-upload-utils";

/* =========================================
   Hook Options
========================================= */

export interface UseImageUploadOptions {
  value?: ImageUploadItem[];

  defaultValue?: ImageUploadItem[];

  validation?: ImageValidationConfig;

  maxFiles?: number;

  disabled?: boolean;

  readOnly?: boolean;

  autoUpload?: boolean;

  uploadHandler?: ImageUploadHandler;

  onChange?: (
    images: ImageUploadItem[]
  ) => void;

  onValidationError?: (
    errors: ImageValidationError[]
  ) => void;

  onUploadStart?: (
    item: ImageUploadItem
  ) => void;

  onUploadComplete?: (
    item: ImageUploadItem
  ) => void;

  onUploadError?: (
    item: ImageUploadItem,
    error: string
  ) => void;
}

/* =========================================
   Image Upload Hook
========================================= */

export function useImageUpload(
  options: UseImageUploadOptions = {}
) {
  const {
    value,
    defaultValue = [],
    validation = {},
    maxFiles =
      validation.maxFiles ?? DEFAULT_MAX_FILES,
    disabled = false,
    readOnly = false,
    autoUpload = false,
    uploadHandler,
    onChange,
    onValidationError,
    onUploadStart,
    onUploadComplete,
    onUploadError,
  } = options;

  const isControlled = value !== undefined;

  const isDisabled = disabled || readOnly;

  /* =========================================
     State
  ========================================= */

  const [internalImages, setInternalImages] =
    useState<ImageUploadItem[]>(() =>
      ensurePrimaryImage(
        normalizeImageSortOrder(defaultValue)
      )
    );

  const [errors, setErrors] = useState<
    ImageValidationError[]
  >([]);

  const [isValidating, setIsValidating] =
    useState(false);

  const images = value ?? internalImages;

  /* =========================================
     References
  ========================================= */

  const imagesRef = useRef(images);

  const mountedRef = useRef(false);

  const validationLockRef = useRef(false);

  const controllersRef = useRef(
    new Map<string, AbortController>()
  );

  const ownedPreviewsRef = useRef(
    new Set<string>()
  );

  /* =========================================
     Synchronize Image State
  ========================================= */

  useEffect(() => {
    imagesRef.current = images;

    const activeUrls = new Set(
      images.map((image) => image.previewUrl)
    );

    for (const url of ownedPreviewsRef.current) {
      if (!activeUrls.has(url)) {
        URL.revokeObjectURL(url);

        ownedPreviewsRef.current.delete(url);
      }
    }
  }, [images]);

  /* =========================================
     Lifecycle Cleanup
  ========================================= */

  useEffect(() => {
    mountedRef.current = true;

    const controllers = controllersRef.current;

    const previews = ownedPreviewsRef.current;

    return () => {
      mountedRef.current = false;

      controllers.forEach((controller) => {
        controller.abort();
      });

      controllers.clear();

      previews.forEach((url) => {
        URL.revokeObjectURL(url);
      });

      previews.clear();
    };
  }, []);

  /* =========================================
     Update Images
  ========================================= */

  const updateImages = useCallback(
    (
      next:
        | ImageUploadItem[]
        | ((
            current: ImageUploadItem[]
          ) => ImageUploadItem[])
    ) => {
      if (!mountedRef.current) {
        return;
      }

      const nextImages =
        typeof next === "function"
          ? next(imagesRef.current)
          : next;

      const normalizedImages =
        ensurePrimaryImage(
          normalizeImageSortOrder(nextImages)
        );

      imagesRef.current = normalizedImages;

      if (!isControlled) {
        setInternalImages(normalizedImages);
      }

      onChange?.(normalizedImages);
    },
    [isControlled, onChange]
  );

  /* =========================================
     Update Individual Image
  ========================================= */

  const updateImage = useCallback(
    (
      imageId: string,
      updates: Partial<ImageUploadItem>
    ) => {
      updateImages((current) =>
        current.map((image) =>
          image.id === imageId
            ? {
                ...image,
                ...updates,
              }
            : image
        )
      );
    },
    [updateImages]
  );

  /* =========================================
     Validation Errors
  ========================================= */

  const reportErrors = useCallback(
    (nextErrors: ImageValidationError[]) => {
      if (!mountedRef.current) {
        return;
      }

      setErrors(nextErrors);

      if (nextErrors.length > 0) {
        onValidationError?.(nextErrors);
      }
    },
    [onValidationError]
  );

  const clearErrors = useCallback(() => {
    setErrors([]);
  }, []);

  /* =========================================
     Release Owned Preview
  ========================================= */

  const releasePreview = useCallback(
    (image: ImageUploadItem) => {
      if (
        ownedPreviewsRef.current.has(
          image.previewUrl
        )
      ) {
        revokeImagePreview(image);

        ownedPreviewsRef.current.delete(
          image.previewUrl
        );
      }
    },
    []
  );

  /* =========================================
     Upload Individual Image
  ========================================= */

  const uploadImage = useCallback(
    async (
      imageId: string
    ): Promise<ImageUploadItem | null> => {
      if (isDisabled || !uploadHandler) {
        return null;
      }

      const image = imagesRef.current.find(
        (item) => item.id === imageId
      );

      if (
        !image?.file ||
        image.status === "success" ||
        controllersRef.current.has(imageId)
      ) {
        return null;
      }

      const controller = new AbortController();

      controllersRef.current.set(
        imageId,
        controller
      );

      const uploadingImage: ImageUploadItem = {
        ...image,
        status: "uploading",
        progress: 0,
        error: undefined,
      };

      updateImage(imageId, uploadingImage);

      const isCurrentUpload = () =>
        mountedRef.current &&
        !controller.signal.aborted &&
        controllersRef.current.get(imageId) ===
          controller;

      try {
        onUploadStart?.(uploadingImage);

        const result = await uploadHandler(
          image.file,

          (progress) => {
            if (!isCurrentUpload()) {
              return;
            }

            updateImage(imageId, {
              progress: normalizeUploadProgress(
                progress
              ),
            });
          },

          controller.signal
        );

        if (!isCurrentUpload()) {
          return null;
        }

        if (!result.url) {
          throw new Error(
            "The upload did not return an image URL."
          );
        }

        const currentImage =
          imagesRef.current.find(
            (item) => item.id === imageId
          );

        if (!currentImage) {
          return null;
        }

        const uploadedImage: ImageUploadItem = {
          ...currentImage,

          uploadedUrl: result.url,

          storageId: result.storageId,

          width:
            result.width ?? currentImage.width,

          height:
            result.height ?? currentImage.height,

          status: "success",

          progress: 100,

          error: undefined,
        };

        updateImage(imageId, uploadedImage);

        onUploadComplete?.(uploadedImage);

        return uploadedImage;
      } catch (error) {
        if (!isCurrentUpload()) {
          return null;
        }

        const message =
          error instanceof Error
            ? error.message
            : "Unable to upload the image.";

        const failedImage: ImageUploadItem = {
          ...(
            imagesRef.current.find(
              (item) => item.id === imageId
            ) ?? image
          ),

          status: "error",

          error: message,
        };

        updateImage(imageId, failedImage);

        onUploadError?.(failedImage, message);

        return null;
      } finally {
        if (
          controllersRef.current.get(imageId) ===
          controller
        ) {
          controllersRef.current.delete(imageId);
        }
      }
    },
    [
      isDisabled,
      uploadHandler,
      updateImage,
      onUploadStart,
      onUploadComplete,
      onUploadError,
    ]
  );

  /* =========================================
     Add Images
  ========================================= */

  const addImages = useCallback(
    async (
      files: File[]
    ): Promise<ImageUploadItem[]> => {
      if (
        isDisabled ||
        files.length === 0 ||
        validationLockRef.current
      ) {
        return [];
      }

      validationLockRef.current = true;

      setIsValidating(true);

      clearErrors();

      try {
        const result = await validateImageFiles(
          files,

          {
            ...validation,
            maxFiles,
          },

          imagesRef.current
        );

        if (!mountedRef.current) {
          return [];
        }

        reportErrors(result.errors);

        const currentImages = imagesRef.current;

        const remainingSlots = Math.max(
          0,
          maxFiles - currentImages.length
        );

        const acceptedFiles =
          result.validFiles.slice(
            0,
            remainingSlots
          );

        const newImages = acceptedFiles.map(
          ({ file, dimensions }, index) => {
            const image = createImageUploadItem(
              file,
              dimensions,
              currentImages.length + index,
              currentImages.length === 0 &&
                index === 0
            );

            ownedPreviewsRef.current.add(
              image.previewUrl
            );

            return image;
          }
        );

        if (newImages.length === 0) {
          return [];
        }

        updateImages((current) => [
          ...current,
          ...newImages,
        ]);

        if (autoUpload && uploadHandler) {
          await Promise.all(
            newImages.map((image) =>
              uploadImage(image.id)
            )
          );
        }

        return newImages;
      } finally {
        validationLockRef.current = false;

        if (mountedRef.current) {
          setIsValidating(false);
        }
      }
    },
    [
      isDisabled,
      validation,
      maxFiles,
      autoUpload,
      uploadHandler,
      uploadImage,
      updateImages,
      clearErrors,
      reportErrors,
    ]
  );

  /* =========================================
     Cancel Upload
  ========================================= */

  const cancelUpload = useCallback(
    (imageId: string) => {
      const controller =
        controllersRef.current.get(imageId);

      if (!controller) {
        return;
      }

      controller.abort();

      controllersRef.current.delete(imageId);

      updateImage(imageId, {
        status: "pending",

        progress: 0,

        error: undefined,
      });
    },
    [updateImage]
  );

  /* =========================================
     Cancel All Uploads
  ========================================= */

  const cancelAllUploads = useCallback(() => {
    const activeIds = new Set(
      controllersRef.current.keys()
    );

    controllersRef.current.forEach(
      (controller) => {
        controller.abort();
      }
    );

    controllersRef.current.clear();

    updateImages((current) =>
      current.map((image) =>
        activeIds.has(image.id)
          ? {
              ...image,
              status: "pending",
              progress: 0,
              error: undefined,
            }
          : image
      )
    );
  }, [updateImages]);

  /* =========================================
     Remove Image
  ========================================= */

  const removeImage = useCallback(
    (imageId: string) => {
      if (isDisabled) {
        return;
      }

      const image = imagesRef.current.find(
        (item) => item.id === imageId
      );

      if (!image) {
        return;
      }

      controllersRef.current
        .get(imageId)
        ?.abort();

      controllersRef.current.delete(imageId);

      updateImages((current) =>
        current.filter(
          (item) => item.id !== imageId
        )
      );

      releasePreview(image);
    },
    [
      isDisabled,
      updateImages,
      releasePreview,
    ]
  );

  /* =========================================
     Replace Image
  ========================================= */

  const replaceImage = useCallback(
    async (
      imageId: string,
      file: File
    ): Promise<ImageUploadItem | null> => {
      if (
        isDisabled ||
        validationLockRef.current
      ) {
        return null;
      }

      const existingImage =
        imagesRef.current.find(
          (image) => image.id === imageId
        );

      if (!existingImage) {
        return null;
      }

      validationLockRef.current = true;

      setIsValidating(true);

      clearErrors();

      try {
        const result = await validateImageFile(
          file,

          validation,

          imagesRef.current.filter(
            (image) => image.id !== imageId
          )
        );

        if (!mountedRef.current) {
          return null;
        }

        if (!result.valid) {
          reportErrors(result.errors);

          return null;
        }

        const currentImage =
          imagesRef.current.find(
            (image) => image.id === imageId
          );

        if (!currentImage) {
          return null;
        }

        controllersRef.current
          .get(imageId)
          ?.abort();

        controllersRef.current.delete(imageId);

        const replacement = {
          ...createImageUploadItem(
            file,
            result.dimensions,
            currentImage.sortOrder ?? 0,
            currentImage.isPrimary ?? false
          ),

          altText: currentImage.altText,
        };

        ownedPreviewsRef.current.add(
          replacement.previewUrl
        );

        updateImages((current) =>
          current.map((image) =>
            image.id === imageId
              ? replacement
              : image
          )
        );

        releasePreview(currentImage);

        if (autoUpload && uploadHandler) {
          await uploadImage(replacement.id);
        }

        return replacement;
      } finally {
        validationLockRef.current = false;

        if (mountedRef.current) {
          setIsValidating(false);
        }
      }
    },
    [
      isDisabled,
      validation,
      autoUpload,
      uploadHandler,
      uploadImage,
      updateImages,
      releasePreview,
      clearErrors,
      reportErrors,
    ]
  );

  /* =========================================
     Clear All Images
  ========================================= */

  const clearImages = useCallback(() => {
    if (
      isDisabled ||
      validationLockRef.current
    ) {
      return;
    }

    controllersRef.current.forEach(
      (controller) => {
        controller.abort();
      }
    );

    controllersRef.current.clear();

    const previousImages = [
      ...imagesRef.current,
    ];

    updateImages([]);

    previousImages.forEach(releasePreview);

    clearErrors();
  }, [
    isDisabled,
    updateImages,
    releasePreview,
    clearErrors,
  ]);

  /* =========================================
     Upload All Pending Images
  ========================================= */

  const uploadAll = useCallback(async () => {
    if (isDisabled || !uploadHandler) {
      return [];
    }

    const pendingImages =
      imagesRef.current.filter(
        (image) =>
          image.file &&
          (
            image.status === "pending" ||
            image.status === "error"
          )
      );

    const results = await Promise.all(
      pendingImages.map((image) =>
        uploadImage(image.id)
      )
    );

    return results.filter(
      (image): image is ImageUploadItem =>
        image !== null
    );
  }, [
    isDisabled,
    uploadHandler,
    uploadImage,
  ]);

  /* =========================================
     Retry Failed Upload
  ========================================= */

  const retryUpload = useCallback(
    async (imageId: string) => {
      const image = imagesRef.current.find(
        (item) => item.id === imageId
      );

      if (image?.status !== "error") {
        return null;
      }

      return uploadImage(imageId);
    },
    [uploadImage]
  );

  /* =========================================
     Reorder Images
  ========================================= */

  const reorderImages = useCallback(
    (
      fromIndex: number,
      toIndex: number
    ) => {
      if (isDisabled) {
        return;
      }

      updateImages((current) =>
        reorderImagesUtil(
          current,
          fromIndex,
          toIndex
        )
      );
    },
    [isDisabled, updateImages]
  );

  /* =========================================
     Select Primary Image
  ========================================= */

  const setPrimaryImage = useCallback(
    (imageId: string) => {
      if (isDisabled) {
        return;
      }

      updateImages((current) =>
        setPrimaryImageUtil(
          current,
          imageId
        )
      );
    },
    [isDisabled, updateImages]
  );

  /* =========================================
     Update Alternative Text
  ========================================= */

  const updateAltText = useCallback(
    (
      imageId: string,
      altText: string
    ) => {
      if (isDisabled) {
        return;
      }

      updateImage(imageId, {
        altText,
      });
    },
    [isDisabled, updateImage]
  );

  /* =========================================
     Derived State
  ========================================= */

  const pendingImages = images.filter(
    (image) => image.status === "pending"
  );

  const uploadingImages = images.filter(
    (image) => image.status === "uploading"
  );

  const uploadedImages = images.filter(
    (image) => image.status === "success"
  );

  const failedImages = images.filter(
    (image) => image.status === "error"
  );

  const primaryImage =
    images.find(
      (image) => image.isPrimary
    ) ?? null;

  const totalProgress =
    images.length === 0
      ? 0
      : normalizeUploadProgress(
          images.reduce(
            (total, image) =>
              total + image.progress,
            0
          ) / images.length
        );

  const remainingSlots = Math.max(
    0,
    maxFiles - images.length
  );

  const isUploading =
    uploadingImages.length > 0;

  const hasErrors =
    errors.length > 0 ||
    failedImages.length > 0;

  const isComplete =
    images.length > 0 &&
    images.every(
      (image) => image.status === "success"
    );

  const canAddMore =
    !isDisabled &&
    !isValidating &&
    remainingSlots > 0;

  /* =========================================
     Return Hook API
  ========================================= */

  return {
    images,

    errors,

    primaryImage,

    pendingImages,

    uploadingImages,

    uploadedImages,

    failedImages,

    imageCount: images.length,

    maxFiles,

    remainingSlots,

    totalProgress,

    isValidating,

    isUploading,

    isComplete,

    hasErrors,

    canAddMore,

    isDisabled,

    addImages,

    removeImage,

    replaceImage,

    clearImages,

    uploadImage,

    uploadAll,

    cancelUpload,

    cancelAllUploads,

    retryUpload,

    reorderImages,

    setPrimaryImage,

    updateAltText,

    clearErrors,
  };
}