import type { ReactNode } from "react";

/* =========================================
   Image Upload Status
========================================= */

export type ImageUploadStatus =
  | "pending"
  | "uploading"
  | "success"
  | "error";

/* =========================================
   Image Upload Size
========================================= */

export type ImageUploadSize =
  | "sm"
  | "md"
  | "lg";

/* =========================================
   Image Upload Variant
========================================= */

export type ImageUploadVariant =
  | "default"
  | "compact"
  | "avatar"
  | "banner";

/* =========================================
   Image Aspect Ratio
========================================= */

export type ImageAspectRatio =
  | "square"
  | "portrait"
  | "landscape"
  | "wide"
  | "auto";

/* =========================================
   Supported Image MIME Types
========================================= */

export type ImageMimeType =
  | "image/jpeg"
  | "image/png"
  | "image/webp"
  | "image/gif"
  | "image/avif";

/* =========================================
   Image Validation Error Codes
========================================= */

export type ImageValidationErrorCode =
  | "invalid-type"
  | "file-too-large"
  | "too-many-files"
  | "duplicate-file"
  | "invalid-dimensions"
  | "invalid-image"
  | "empty-file";

/* =========================================
   Image Validation Error
========================================= */

export interface ImageValidationError {
  code: ImageValidationErrorCode;

  message: string;

  fileName?: string;
}

/* =========================================
   Image Dimensions
========================================= */

export interface ImageDimensions {
  width: number;

  height: number;
}

/* =========================================
   Image Validation Configuration
========================================= */

export interface ImageValidationConfig {
  acceptedTypes?: ImageMimeType[];

  maxFileSize?: number;

  maxFiles?: number;

  minWidth?: number;

  minHeight?: number;

  maxWidth?: number;

  maxHeight?: number;

  allowDuplicates?: boolean;
}

/* =========================================
   Image Validation Result
========================================= */

export interface ImageValidationResult {
  valid: boolean;

  errors: ImageValidationError[];

  dimensions?: ImageDimensions;
}

/* =========================================
   Image Upload Item
========================================= */

export interface ImageUploadItem {
  id: string;

  file?: File;

  name: string;

  size?: number;

  mimeType?: string;

  previewUrl: string;

  uploadedUrl?: string;

  storageId?: string;

  altText?: string;

  width?: number;

  height?: number;

  status: ImageUploadStatus;

  progress: number;

  error?: string;

  isPrimary?: boolean;

  sortOrder?: number;
}

/* =========================================
   Uploaded Image Result
========================================= */

export interface UploadedImageResult {
  url: string;

  storageId?: string;

  width?: number;

  height?: number;
}

/* =========================================
   Upload Handler
========================================= */

export type ImageUploadHandler = (
  file: File,

  onProgress: (progress: number) => void,

  signal?: AbortSignal
) => Promise<UploadedImageResult>;

/* =========================================
   Shared Image Upload Properties
========================================= */

export interface BaseImageUploadProps {
  label?: string;

  description?: string;

  helperText?: string;

  error?: string;

  required?: boolean;

  disabled?: boolean;

  readOnly?: boolean;

  size?: ImageUploadSize;

  variant?: ImageUploadVariant;

  aspectRatio?: ImageAspectRatio;

  validation?: ImageValidationConfig;

  showPreview?: boolean;

  showFileName?: boolean;

  showFileSize?: boolean;

  showProgress?: boolean;

  allowRemove?: boolean;

  allowReplace?: boolean;

  autoUpload?: boolean;

  uploadHandler?: ImageUploadHandler;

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

  className?: string;
}

/* =========================================
   Single Image Upload Properties
========================================= */

export interface SingleImageUploadProps
  extends BaseImageUploadProps {
  value?: ImageUploadItem | null;

  defaultValue?: ImageUploadItem | null;

  onChange?: (
    image: ImageUploadItem | null
  ) => void;

  placeholder?: ReactNode;
}

/* =========================================
   Multiple Image Upload Properties
========================================= */

export interface MultipleImageUploadProps
  extends BaseImageUploadProps {
  value?: ImageUploadItem[];

  defaultValue?: ImageUploadItem[];

  onChange?: (
    images: ImageUploadItem[]
  ) => void;

  maxFiles?: number;

  columns?: 2 | 3 | 4 | 5 | 6;

  allowReorder?: boolean;

  allowPrimarySelection?: boolean;

  showImageCount?: boolean;

  placeholder?: ReactNode;
}

/* =========================================
   Image Dropzone Properties
========================================= */

export interface ImageDropzoneProps {
    onFilesSelected: (
      files: File[]
    ) => void | Promise<void>;
  
    multiple?: boolean;
  
    acceptedTypes?: ImageMimeType[];
  
    maxFileSize?: number;
  
    disabled?: boolean;
  
    readOnly?: boolean;
  
    isLoading?: boolean;
  
    hasError?: boolean;
  
    isFull?: boolean;
  
    remainingSlots?: number;
  
    size?: ImageUploadSize;
  
    variant?: ImageUploadVariant;
  
    title?: string;
  
    description?: string;
  
    browseText?: string;
  
    loadingText?: string;
  
    disabledText?: string;
  
    fullText?: string;
  
    showIcon?: boolean;
  
    showBrowseButton?: boolean;
  
    showFileRequirements?: boolean;
  
    showRemainingSlots?: boolean;
  
    inputId?: string;
  
    ariaLabel?: string;
  
    ariaDescribedBy?: string;
  
    children?: ReactNode;
  
    className?: string;
  }

/* =========================================
   Image Preview Properties
========================================= */

export interface ImagePreviewProps {
    image: ImageUploadItem;
  
    size?: ImageUploadSize;
  
    aspectRatio?: ImageAspectRatio;
  
    showPreview?: boolean;
  
    showFileName?: boolean;
  
    showFileSize?: boolean;
  
    showDimensions?: boolean;
  
    showProgress?: boolean;
  
    showStatus?: boolean;
  
    showPrimaryBadge?: boolean;
  
    allowRemove?: boolean;
  
    allowReplace?: boolean;
  
    allowPrimarySelection?: boolean;
  
    disabled?: boolean;
  
    readOnly?: boolean;
  
    onRemove?: (id: string) => void;
  
    onReplace?: (id: string) => void;
  
    onRetry?: (id: string) => void;
  
    onCancel?: (id: string) => void;
  
    onUpload?: (id: string) => void;
  
    onSetPrimary?: (id: string) => void;
  
    overlay?: ReactNode;
  
    actions?: ReactNode;
  
    className?: string;
  
    imageClassName?: string;
  }

/* =========================================
   Image Gallery Properties
========================================= */

export interface ImageGalleryProps {
    images: ImageUploadItem[];
  
    columns?: 2 | 3 | 4 | 5 | 6;
  
    size?: ImageUploadSize;
  
    aspectRatio?: ImageAspectRatio;
  
    showPreview?: boolean;
  
    showFileName?: boolean;
  
    showFileSize?: boolean;
  
    showDimensions?: boolean;
  
    showProgress?: boolean;
  
    showStatus?: boolean;
  
    showPrimaryBadge?: boolean;
  
    showImageCount?: boolean;
  
    showReorderInstructions?: boolean;
  
    allowReorder?: boolean;
  
    allowRemove?: boolean;
  
    allowReplace?: boolean;
  
    allowPrimarySelection?: boolean;
  
    disabled?: boolean;
  
    readOnly?: boolean;
  
    isValidating?: boolean;
  
    emptyMessage?: string;
  
    onReorder?: (
      images: ImageUploadItem[]
    ) => void;
  
    onRemove?: (id: string) => void;
  
    onReplace?: (id: string) => void;
  
    onSetPrimary?: (id: string) => void;
  
    onUpload?: (id: string) => void;
  
    onRetry?: (id: string) => void;
  
    onCancel?: (id: string) => void;
  
    trailingContent?: ReactNode;
  
    className?: string;
  }

/* =========================================
   Upload Progress Properties
========================================= */

export interface ImageUploadProgressProps {
    image: ImageUploadItem;
  
    size?: ImageUploadSize;
  
    variant?: "default" | "compact" | "minimal";
  
    showIcon?: boolean;
  
    showFileName?: boolean;
  
    showFileSize?: boolean;
  
    showStatus?: boolean;
  
    showPercentage?: boolean;
  
    showProgressBar?: boolean;
  
    showSuccessProgress?: boolean;
  
    showErrorMessage?: boolean;
  
    allowCancel?: boolean;
  
    allowRetry?: boolean;
  
    allowRemove?: boolean;
  
    disabled?: boolean;
  
    onUpload?: () => void;
  
    onCancel?: () => void;
  
    onRetry?: () => void;
  
    onRemove?: () => void;
  
    className?: string;
  }