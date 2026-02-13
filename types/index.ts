// ═══════════════════════════════════════════════════════════════════════════════
// MAINSNOTFLY — Type Definitions
// ═══════════════════════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════════════════════
// Image & Content Types
// ═══════════════════════════════════════════════════════════════════════════════

export interface FashionImage {
  id: string;
  url: string;
  cdnUrl?: string;
  blurHash?: string;
  width: number;
  height: number;
  
  // Source attribution
  source: ImageSource;
  sourceName?: string;
  sourceUrl?: string;
  photographer?: string;
  license?: string;
  
  // Fashion metadata
  category: Category;
  subcategory?: string;
  tags: string[];
  
  // Visual attributes (ML-extracted)
  dominantColors?: string[];
  detectedItems?: DetectedItem[];
  styleLabels?: string[];
  
  // Shopping
  shoppingLinks?: ShoppingLink[];
}

export type ImageSource = 
  | 'UNSPLASH' 
  | 'PEXELS' 
  | 'WIKIMEDIA' 
  | 'BRAND_PARTNER' 
  | 'USER_UPLOAD' 
  | 'AFFILIATE';

export type Category =
  | 'HIGH_FASHION'
  | 'STREETWEAR'
  | 'LUXURY'
  | 'VINTAGE'
  | 'TECHWEAR'
  | 'BUSINESS_CASUAL'
  | 'SPORTS_CASUAL'
  | 'AFRICAN_NATIVE'
  | 'ASIAN_CULTURAL'
  | 'AVANT_GARDE'
  | 'GENDERLESS';

export interface DetectedItem {
  type: string;        // "jacket", "pants", "shoes", etc.
  confidence: number;  // 0-1
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  attributes?: {
    color?: string;
    pattern?: string;
    material?: string;
  };
}

// ═══════════════════════════════════════════════════════════════════════════════
// Shopping Types
// ═══════════════════════════════════════════════════════════════════════════════

export interface ShoppingLink {
  id: string;
  imageId: string;
  
  itemType: string;
  itemName?: string;
  brand?: string;
  
  priceTier: PriceTier;
  price?: number;
  currency?: string;
  
  retailer: string;
  url: string;
  affiliateId?: string;
  
  isAvailable: boolean;
}

export type PriceTier = 
  | 'THRIFT'      // $0-50
  | 'BUDGET'      // $50-150
  | 'MID_RANGE'   // $150-400
  | 'PREMIUM'     // $400-1000
  | 'LUXURY';     // $1000+

export interface SearchFilters {
  query?: string;
  categories?: Category[];
  priceTiers?: PriceTier[];
  colors?: string[];
  sizes?: string[];
  brands?: string[];
  retailers?: string[];
}

export interface SearchResult {
  items: ShoppingLink[];
  totalCount: number;
  page: number;
  pageSize: number;
  filters: SearchFilters;
}

// ═══════════════════════════════════════════════════════════════════════════════
// Page & Book Types
// ═══════════════════════════════════════════════════════════════════════════════

export interface PageSpread {
  leftPage: PageData;
  rightPage: PageData;
}

export interface PageData {
  pageNumber: number;
  image: FashionImage | null;
  isLoading: boolean;
  error?: string;
}

export type FlipDirection = 'forward' | 'backward';

export interface FlipState {
  isFlipping: boolean;
  direction: FlipDirection | null;
  progress: number; // 0-1
}

// ═══════════════════════════════════════════════════════════════════════════════
// User Types
// ═══════════════════════════════════════════════════════════════════════════════

export interface User {
  id: string;
  email: string;
  name?: string;
  username?: string;
  image?: string;
  pageSeed: number;
  currentPage: number;
  createdAt: Date;
}

export interface UserPreferences {
  preferredCategories: Category[];
  preferredColors: string[];
  preferredBrands: string[];
  preferredPriceRange: {
    min: number;
    max: number;
  };
  excludeCategories: Category[];
}

export interface Favorite {
  id: string;
  userId: string;
  imageId: string;
  image: FashionImage;
  collection?: string;
  notes?: string;
  pageNumber?: number;
  createdAt: Date;
}

// ═══════════════════════════════════════════════════════════════════════════════
// Interaction & Analytics Types
// ═══════════════════════════════════════════════════════════════════════════════

export type InteractionType =
  | 'VIEW'
  | 'LONG_VIEW'
  | 'FAVORITE'
  | 'UNFAVORITE'
  | 'CLICK_SHOP'
  | 'SHARE'
  | 'SEARCH_SIMILAR';

export interface Interaction {
  id: string;
  userId: string;
  imageId: string;
  type: InteractionType;
  pageNumber?: number;
  dwellTime?: number;
  createdAt: Date;
}

// ═══════════════════════════════════════════════════════════════════════════════
// Visual Search Types
// ═══════════════════════════════════════════════════════════════════════════════

export interface VisualSearchResult {
  query: {
    imageUrl: string;
    detectedItems: DetectedItem[];
  };
  results: ShoppingLink[];
  similarImages: FashionImage[];
}

export interface VisualSearchOptions {
  imageUrl: string;
  selectedRegion?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  filters?: SearchFilters;
}

// ═══════════════════════════════════════════════════════════════════════════════
// API Response Types
// ═══════════════════════════════════════════════════════════════════════════════

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
