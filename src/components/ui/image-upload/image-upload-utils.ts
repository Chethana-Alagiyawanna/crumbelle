import type {
    ImageMimeType,
    ImageDimensions,
    ImageUploadItem,
    ImageValidationConfig,
    ImageValidationError,
    ImageValidationResult,
  } from "./types";
  
  /* =========================================
     Default Configuration
  ========================================= */
  
  export const DEFAULT_ACCEPTED_TYPES: ImageMimeType[] = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];
  
  export const DEFAULT_MAX_FILE_SIZE = 5 * 1024 * 1024;
  
  export const DEFAULT_MAX_FILES = 6;
  
  /* =========================================
     MIME Type Labels
  ========================================= */
  
  export const IMAGE_TYPE_LABELS: Record<
    ImageMimeType,
    string
  > = {
    "image/jpeg": "JPG",
    "image/png": "PNG",
    "image/webp": "WebP",
    "image/gif": "GIF",
    "image/avif": "AVIF",
  };
  
  /* =========================================
     Format File Size
  ========================================= */
  
  export function formatFileSize(bytes: number): string {
    if (!Number.isFinite(bytes) || bytes <= 0) {
      return "0 B";
    }
  
    const units = ["B", "KB", "MB", "GB", "TB"];
  
    const index = Math.min(
      Math.max(
        0,
        Math.floor(Math.log(bytes) / Math.log(1024))
      ),
      units.length - 1
    );
  
    const value = bytes / Math.pow(1024, index);
  
    return `${Number(value.toFixed(2))} ${units[index]}`;
  }
  
  /* =========================================
     Accepted File Types
  ========================================= */
  
  export function getAcceptedTypes(
    types: ImageMimeType[] = DEFAULT_ACCEPTED_TYPES
  ): string {
    return types.join(",");
  }
  
  export function getAcceptedTypeLabels(
    types: ImageMimeType[] = DEFAULT_ACCEPTED_TYPES
  ): string {
    return types
      .map((type) => IMAGE_TYPE_LABELS[type])
      .join(", ");
  }
  
  /* =========================================
     Generate Unique Image ID
  ========================================= */
  
  export function generateImageId(): string {
    return crypto.randomUUID();
  }
  
  /* =========================================
     Validate MIME Type
  ========================================= */
  
  export function isAcceptedImageType(
    file: File,
    acceptedTypes: ImageMimeType[] =
      DEFAULT_ACCEPTED_TYPES
  ): boolean {
    return acceptedTypes.some(
      (type) => type === file.type
    );
  }
  
  /* =========================================
     Validate File Size
  ========================================= */
  
  export function isValidFileSize(
    file: File,
    maxFileSize: number = DEFAULT_MAX_FILE_SIZE
  ): boolean {
    return file.size > 0 && file.size <= maxFileSize;
  }
  
  /* =========================================
     Duplicate File Detection
  ========================================= */
  
  export function isDuplicateFile(
    file: File,
    existingImages: ImageUploadItem[]
  ): boolean {
    return existingImages.some((image) => {
      if (!image.file) {
        return false;
      }
  
      return (
        image.file.name === file.name &&
        image.file.size === file.size &&
        image.file.type === file.type &&
        image.file.lastModified === file.lastModified
      );
    });
  }
  
  /* =========================================
     Read Image Dimensions
  ========================================= */
  
  export function getImageDimensions(
    file: File
  ): Promise<ImageDimensions> {
    return new Promise((resolve, reject) => {
      const image = new Image();
  
      const objectUrl = URL.createObjectURL(file);
  
      image.onload = () => {
        const dimensions = {
          width: image.naturalWidth,
          height: image.naturalHeight,
        };
  
        URL.revokeObjectURL(objectUrl);
  
        if (
          dimensions.width <= 0 ||
          dimensions.height <= 0
        ) {
          reject(
            new Error("Invalid image dimensions.")
          );
  
          return;
        }
  
        resolve(dimensions);
      };
  
      image.onerror = () => {
        URL.revokeObjectURL(objectUrl);
  
        reject(
          new Error("Unable to read the selected image.")
        );
      };
  
      image.src = objectUrl;
    });
  }
  
  /* =========================================
     Validate Image Dimensions
  ========================================= */
  
  export function validateImageDimensions(
    dimensions: ImageDimensions,
    config: ImageValidationConfig,
    fileName?: string
  ): ImageValidationError[] {
    const errors: ImageValidationError[] = [];
  
    const {
      minWidth,
      minHeight,
      maxWidth,
      maxHeight,
    } = config;
  
    if (
      minWidth !== undefined &&
      dimensions.width < minWidth
    ) {
      errors.push({
        code: "invalid-dimensions",
        message: `Image width must be at least ${minWidth}px.`,
        fileName,
      });
    }
  
    if (
      minHeight !== undefined &&
      dimensions.height < minHeight
    ) {
      errors.push({
        code: "invalid-dimensions",
        message: `Image height must be at least ${minHeight}px.`,
        fileName,
      });
    }
  
    if (
      maxWidth !== undefined &&
      dimensions.width > maxWidth
    ) {
      errors.push({
        code: "invalid-dimensions",
        message: `Image width must not exceed ${maxWidth}px.`,
        fileName,
      });
    }
  
    if (
      maxHeight !== undefined &&
      dimensions.height > maxHeight
    ) {
      errors.push({
        code: "invalid-dimensions",
        message: `Image height must not exceed ${maxHeight}px.`,
        fileName,
      });
    }
  
    return errors;
  }
  
  /* =========================================
     Validate Single Image
  ========================================= */
  
  export async function validateImageFile(
    file: File,
    config: ImageValidationConfig = {},
    existingImages: ImageUploadItem[] = []
  ): Promise<ImageValidationResult> {
    const errors: ImageValidationError[] = [];
  
    const acceptedTypes =
      config.acceptedTypes ?? DEFAULT_ACCEPTED_TYPES;
  
    const maxFileSize =
      config.maxFileSize ?? DEFAULT_MAX_FILE_SIZE;
  
    const allowDuplicates =
      config.allowDuplicates ?? false;
  
    if (file.size === 0) {
      errors.push({
        code: "empty-file",
        message: "The selected file is empty.",
        fileName: file.name,
      });
    }
  
    if (!isAcceptedImageType(file, acceptedTypes)) {
      errors.push({
        code: "invalid-type",
        message: `Only ${getAcceptedTypeLabels(
          acceptedTypes
        )} images are supported.`,
        fileName: file.name,
      });
    }
  
    if (file.size > maxFileSize) {
      errors.push({
        code: "file-too-large",
        message: `Image size must not exceed ${formatFileSize(
          maxFileSize
        )}.`,
        fileName: file.name,
      });
    }
  
    if (
      !allowDuplicates &&
      isDuplicateFile(file, existingImages)
    ) {
      errors.push({
        code: "duplicate-file",
        message: "This image has already been selected.",
        fileName: file.name,
      });
    }
  
    if (errors.length > 0) {
      return {
        valid: false,
        errors,
      };
    }
  
    try {
      const dimensions = await getImageDimensions(file);
  
      const dimensionErrors = validateImageDimensions(
        dimensions,
        config,
        file.name
      );
  
      errors.push(...dimensionErrors);
  
      return {
        valid: errors.length === 0,
        errors,
        dimensions,
      };
    } catch {
      return {
        valid: false,
        errors: [
          {
            code: "invalid-image",
            message:
              "The selected file is not a readable image.",
            fileName: file.name,
          },
        ],
      };
    }
  }
  
  /* =========================================
     Multiple Image Validation Result
  ========================================= */
  
  export interface MultipleImageValidationResult {
    validFiles: {
      file: File;
      dimensions?: ImageDimensions;
    }[];
  
    errors: ImageValidationError[];
  }
  
  /* =========================================
     Validate Multiple Images
  ========================================= */
  
  export async function validateImageFiles(
    files: File[],
    config: ImageValidationConfig = {},
    existingImages: ImageUploadItem[] = []
  ): Promise<MultipleImageValidationResult> {
    const maxFiles =
      config.maxFiles ?? DEFAULT_MAX_FILES;
  
    const validFiles: MultipleImageValidationResult["validFiles"] =
      [];
  
    const errors: ImageValidationError[] = [];
  
    const acceptedImages = [...existingImages];
  
    for (const file of files) {
      if (acceptedImages.length >= maxFiles) {
        errors.push({
          code: "too-many-files",
          message: `You can select a maximum of ${maxFiles} images.`,
          fileName: file.name,
        });
  
        continue;
      }
  
      const result = await validateImageFile(
        file,
        config,
        acceptedImages
      );
  
      if (!result.valid) {
        errors.push(...result.errors);
  
        continue;
      }
  
      validFiles.push({
        file,
        dimensions: result.dimensions,
      });
  
      acceptedImages.push({
        id: generateImageId(),
        file,
        name: file.name,
        size: file.size,
        mimeType: file.type,
        previewUrl: "",
        status: "pending",
        progress: 0,
        width: result.dimensions?.width,
        height: result.dimensions?.height,
      });
    }
  
    return {
      validFiles,
      errors,
    };
  }
  
  /* =========================================
     Create Image Upload Item
  ========================================= */
  
  export function createImageUploadItem(
    file: File,
    dimensions?: ImageDimensions,
    sortOrder = 0,
    isPrimary = false
  ): ImageUploadItem {
    return {
      id: generateImageId(),
  
      file,
  
      name: file.name,
  
      size: file.size,
  
      mimeType: file.type,
  
      previewUrl: URL.createObjectURL(file),
  
      width: dimensions?.width,
  
      height: dimensions?.height,
  
      status: "pending",
  
      progress: 0,
  
      sortOrder,
  
      isPrimary,
    };
  }
  
  /* =========================================
     Create Existing Uploaded Image
  ========================================= */
  
  export function createUploadedImageItem(
    url: string,
    options: Partial<
      Omit<
        ImageUploadItem,
        | "id"
        | "file"
        | "previewUrl"
        | "uploadedUrl"
        | "status"
        | "progress"
      >
    > = {}
  ): ImageUploadItem {
    const name =
      options.name ??
      url.split("?")[0].split("/").pop() ??
      "Uploaded image";
  
    return {
      ...options,
  
      id: generateImageId(),
  
      name: name || "Uploaded image",
  
      previewUrl: url,
  
      uploadedUrl: url,
  
      status: "success",
  
      progress: 100,
    };
  }
  
  /* =========================================
     Release Local Preview URL
  ========================================= */
  
  export function revokeImagePreview(
    image: ImageUploadItem
  ): void {
    if (image.previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(image.previewUrl);
    }
  }
  
  /* =========================================
     Release Multiple Preview URLs
  ========================================= */
  
  export function revokeImagePreviews(
    images: ImageUploadItem[]
  ): void {
    images.forEach(revokeImagePreview);
  }
  
  /* =========================================
     Normalize Upload Progress
  ========================================= */
  
  export function normalizeUploadProgress(
    progress: number
  ): number {
    if (!Number.isFinite(progress)) {
      return 0;
    }
  
    return Math.min(
      100,
      Math.max(0, Math.round(progress))
    );
  }
  
  /* =========================================
     Update Image Sort Order
  ========================================= */
  
  export function normalizeImageSortOrder(
    images: ImageUploadItem[]
  ): ImageUploadItem[] {
    return images.map((image, index) => ({
      ...image,
      sortOrder: index,
    }));
  }
  
  /* =========================================
     Set Primary Image
  ========================================= */
  
  export function setPrimaryImage(
    images: ImageUploadItem[],
    imageId: string
  ): ImageUploadItem[] {
    if (!images.some((image) => image.id === imageId)) {
      return images;
    }
  
    return images.map((image) => ({
      ...image,
      isPrimary: image.id === imageId,
    }));
  }
  
  /* =========================================
     Ensure One Primary Image
  ========================================= */
  
  export function ensurePrimaryImage(
    images: ImageUploadItem[]
  ): ImageUploadItem[] {
    if (images.length === 0) {
      return images;
    }
  
    const primaryImage =
      images.find((image) => image.isPrimary) ??
      images[0];
  
    return setPrimaryImage(
      images,
      primaryImage.id
    );
  }
  
  /* =========================================
     Reorder Images
  ========================================= */
  
  export function reorderImages(
    images: ImageUploadItem[],
    fromIndex: number,
    toIndex: number
  ): ImageUploadItem[] {
    if (
      !Number.isInteger(fromIndex) ||
      !Number.isInteger(toIndex) ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= images.length ||
      toIndex >= images.length ||
      fromIndex === toIndex
    ) {
      return images;
    }
  
    const reorderedImages = [...images];
  
    const [movedImage] = reorderedImages.splice(
      fromIndex,
      1
    );
  
    reorderedImages.splice(
      toIndex,
      0,
      movedImage
    );
  
    return normalizeImageSortOrder(reorderedImages);
  }
  
  /* =========================================
     Image Aspect Ratio Classes
  ========================================= */
  
  export const IMAGE_ASPECT_RATIO_CLASSES = {
    square: "aspect-square",
  
    portrait: "aspect-[3/4]",
  
    landscape: "aspect-[4/3]",
  
    wide: "aspect-video",
  
    auto: "aspect-auto",
  } as const;