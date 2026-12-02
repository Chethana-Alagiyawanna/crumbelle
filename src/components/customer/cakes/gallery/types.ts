export interface ProductGalleryImage {
    id: string;
  
    url: string;
  
    alt?: string;
  
    thumbnailUrl?: string;
  
    isPrimary?: boolean;
  }
  
  export type GalleryAspectRatio =
    | "square"
    | "portrait"
    | "landscape";
  
  export type GalleryThumbnailPosition =
    | "bottom"
    | "left";
  
  export interface ProductGalleryImageProps {
    src?: string;
  
    alt: string;
  
    fit?: "cover" | "contain";
  
    priority?: boolean;
  
    className?: string;
  
    imageClassName?: string;
  }
  
  export interface ProductGalleryThumbnailsProps {
    images: ProductGalleryImage[];
  
    activeIndex: number;
  
    position?: GalleryThumbnailPosition;
  
    onSelect: (index: number) => void;
  
    className?: string;
  }
  
  export interface ProductGalleryLightboxProps {
    images: ProductGalleryImage[];
  
    activeIndex: number;
  
    isOpen: boolean;
  
    onClose: () => void;
  
    onSelect: (index: number) => void;
  
    productName?: string;
  
    loop?: boolean;
  }
  
  export interface ProductImageGalleryProps {
    images: ProductGalleryImage[];
  
    productName?: string;
  
    initialIndex?: number;
  
    activeIndex?: number;
  
    aspectRatio?: GalleryAspectRatio;
  
    thumbnailPosition?: GalleryThumbnailPosition;
  
    showThumbnails?: boolean;
  
    showNavigation?: boolean;
  
    showCounter?: boolean;
  
    showZoom?: boolean;
  
    showFullscreen?: boolean;
  
    enableSwipe?: boolean;
  
    loop?: boolean;
  
    isLoading?: boolean;
  
    onImageChange?: (
      image: ProductGalleryImage,
      index: number
    ) => void;
  
    className?: string;
  }