/* =========================================
   Image Upload Components
========================================= */

export { SingleImageUpload } from "./single-image-upload";

export { MultipleImageUpload } from "./multiple-image-upload";

export { ImageDropzone } from "./image-dropzone";

export { ImagePreview } from "./image-preview";

export { ImageGallery } from "./image-gallery";

export { ImageUploadProgress } from "./image-upload-progress";

/* =========================================
   Image Upload Types
========================================= */

export type {
  ImageUploadStatus,
  ImageUploadSize,
  ImageUploadVariant,
  ImageAspectRatio,
  ImageMimeType,
  ImageValidationErrorCode,
  ImageValidationError,
  ImageDimensions,
  ImageValidationConfig,
  ImageValidationResult,
  ImageUploadItem,
  UploadedImageResult,
  ImageUploadHandler,
  BaseImageUploadProps,
  SingleImageUploadProps,
  MultipleImageUploadProps,
  ImageDropzoneProps,
  ImagePreviewProps,
  ImageGalleryProps,
  ImageUploadProgressProps,
} from "./types";

/* =========================================
   Image Upload Constants
========================================= */

export {
  DEFAULT_ACCEPTED_TYPES,
  DEFAULT_MAX_FILE_SIZE,
  DEFAULT_MAX_FILES,
  IMAGE_TYPE_LABELS,
  IMAGE_ASPECT_RATIO_CLASSES,
} from "./image-upload-utils";

/* =========================================
   Image Upload Utilities
========================================= */

export {
  formatFileSize,
  getAcceptedTypes,
  getAcceptedTypeLabels,
  generateImageId,
  isAcceptedImageType,
  isValidFileSize,
  isDuplicateFile,
  getImageDimensions,
  validateImageDimensions,
  validateImageFile,
  validateImageFiles,
  createImageUploadItem,
  createUploadedImageItem,
  revokeImagePreview,
  revokeImagePreviews,
  normalizeUploadProgress,
  normalizeImageSortOrder,
  setPrimaryImage,
  ensurePrimaryImage,
  reorderImages,
} from "./image-upload-utils";

export type {
  MultipleImageValidationResult,
} from "./image-upload-utils";