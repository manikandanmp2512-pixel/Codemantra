export interface AltText {
  text: string;
  generatedAt: string;
}

export interface ImageMetrics {
  complexity: "Simple" | "Medium" | "Complex";
  confidence: number;
  imageType: string;
}

export interface ImageItem {
  id: string;
  thumbnailUrl: string;
  metrics: ImageMetrics;
  altText: {
    short: AltText;
    long: AltText;
  };
}

export interface Pagination {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
}