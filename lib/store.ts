// ═══════════════════════════════════════════════════════════════════════════════
// MAINSNOTFLY — Global State Store
// Using Zustand for efficient, minimal state management
// ═══════════════════════════════════════════════════════════════════════════════

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import type { FashionImage, FlipDirection, Favorite, Category, PriceTier, SearchFilters } from '@/types';

// ═══════════════════════════════════════════════════════════════════════════════
// Store Types
// ═══════════════════════════════════════════════════════════════════════════════

interface BookState {
  // Current position in the magazine
  currentPage: number;
  
  // User's unique seed for deterministic randomization
  // This ensures the same user always sees the same images on the same pages
  userSeed: number;
  
  // Flip animation state
  isFlipping: boolean;
  flipDirection: FlipDirection | null;
  flipProgress: number;
  
  // Image cache (page number -> image data)
  pageCache: Map<number, FashionImage | null>;
  
  // Loading states
  loadingPages: Set<number>;
  
  // Actions
  flipForward: () => void;
  flipBackward: () => void;
  setFlipProgress: (progress: number) => void;
  finishFlip: () => void;
  goToPage: (page: number) => void;
  cacheImage: (pageNumber: number, image: FashionImage | null) => void;
  setLoadingPage: (pageNumber: number, isLoading: boolean) => void;
  getUserSeed: () => number;
}

interface FavoritesState {
  favorites: Favorite[];
  collections: string[];
  
  // Actions
  addFavorite: (image: FashionImage, pageNumber?: number, collection?: string) => void;
  removeFavorite: (imageId: string) => void;
  isFavorite: (imageId: string) => boolean;
  getFavoritesByCollection: (collection?: string) => Favorite[];
  createCollection: (name: string) => void;
  moveToCollection: (imageId: string, collection: string) => void;
}

interface SearchState {
  isSearchOpen: boolean;
  selectedImage: FashionImage | null;
  filters: SearchFilters;
  results: any[];
  isSearching: boolean;
  
  // Actions
  openSearch: (image: FashionImage) => void;
  closeSearch: () => void;
  setFilters: (filters: Partial<SearchFilters>) => void;
  clearFilters: () => void;
  setResults: (results: any[]) => void;
  setSearching: (isSearching: boolean) => void;
}

interface UIState {
  // Panel visibility
  isFavoritesPanelOpen: boolean;
  isSettingsPanelOpen: boolean;
  
  // Loading
  isInitialLoading: boolean;
  
  // Actions
  toggleFavoritesPanel: () => void;
  toggleSettingsPanel: () => void;
  setInitialLoading: (isLoading: boolean) => void;
}

// ═══════════════════════════════════════════════════════════════════════════════
// Deterministic Random Number Generator (Mulberry32)
// This is crucial for ensuring each user sees consistent page content
// ═══════════════════════════════════════════════════════════════════════════════

function mulberry32(seed: number): number {
  let t = (seed + 0x6D2B79F5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

// Generate a unique seed for new users
function generateUserSeed(): number {
  return Date.now() ^ (Math.random() * 0xFFFFFFFF >>> 0);
}

// ═══════════════════════════════════════════════════════════════════════════════
// Book Store — Controls the magazine/flipbook state
// ═══════════════════════════════════════════════════════════════════════════════

export const useBookStore = create<BookState>()(
  persist(
    immer((set, get) => ({
      // Initial state
      currentPage: 220304, // Starting page as specified
      userSeed: 0, // Will be initialized on first load
      isFlipping: false,
      flipDirection: null,
      flipProgress: 0,
      pageCache: new Map(),
      loadingPages: new Set(),
      
      // Get or create user seed
      getUserSeed: () => {
        let seed = get().userSeed;
        if (seed === 0) {
          seed = generateUserSeed();
          set(state => { state.userSeed = seed; });
        }
        return seed;
      },
      
      // Flip to next spread (forward 2 pages)
      flipForward: () => {
        if (get().isFlipping) return;
        set(state => {
          state.isFlipping = true;
          state.flipDirection = 'forward';
          state.flipProgress = 0;
        });
      },
      
      // Flip to previous spread (backward 2 pages)
      flipBackward: () => {
        if (get().isFlipping) return;
        set(state => {
          state.isFlipping = true;
          state.flipDirection = 'backward';
          state.flipProgress = 0;
        });
      },
      
      // Update flip animation progress
      setFlipProgress: (progress: number) => {
        set(state => { state.flipProgress = progress; });
      },
      
      // Complete the flip and update page number
      finishFlip: () => {
        const direction = get().flipDirection;
        set(state => {
          if (direction === 'forward') {
            state.currentPage += 2;
          } else if (direction === 'backward') {
            state.currentPage -= 2;
          }
          state.isFlipping = false;
          state.flipDirection = null;
          state.flipProgress = 0;
        });
      },
      
      // Jump to a specific page (aligns to even numbers for spreads)
      goToPage: (page: number) => {
        const alignedPage = page - (page % 2);
        set(state => { state.currentPage = alignedPage; });
      },
      
      // Cache an image for a page
      cacheImage: (pageNumber: number, image: FashionImage | null) => {
        set(state => {
          state.pageCache.set(pageNumber, image);
        });
      },
      
      // Track loading state for pages
      setLoadingPage: (pageNumber: number, isLoading: boolean) => {
        set(state => {
          if (isLoading) {
            state.loadingPages.add(pageNumber);
          } else {
            state.loadingPages.delete(pageNumber);
          }
        });
      },
    })),
    {
      name: 'mainsnotfly-book',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        currentPage: state.currentPage,
        userSeed: state.userSeed,
      }),
    }
  )
);

// ═══════════════════════════════════════════════════════════════════════════════
// Favorites Store — Manages saved looks
// ═══════════════════════════════════════════════════════════════════════════════

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    immer((set, get) => ({
      favorites: [],
      collections: ['All', 'Inspiration', 'Want to Buy'],
      
      addFavorite: (image: FashionImage, pageNumber?: number, collection?: string) => {
        if (get().favorites.some(f => f.imageId === image.id)) return;
        
        const newFavorite: Favorite = {
          id: `fav_${Date.now()}`,
          userId: 'local', // Will be replaced with actual user ID when auth is added
          imageId: image.id,
          image,
          collection: collection || 'All',
          pageNumber,
          createdAt: new Date(),
        };
        
        set(state => {
          state.favorites.push(newFavorite);
        });
      },
      
      removeFavorite: (imageId: string) => {
        set(state => {
          state.favorites = state.favorites.filter(f => f.imageId !== imageId);
        });
      },
      
      isFavorite: (imageId: string) => {
        return get().favorites.some(f => f.imageId === imageId);
      },
      
      getFavoritesByCollection: (collection?: string) => {
        const favorites = get().favorites;
        if (!collection || collection === 'All') return favorites;
        return favorites.filter(f => f.collection === collection);
      },
      
      createCollection: (name: string) => {
        if (get().collections.includes(name)) return;
        set(state => {
          state.collections.push(name);
        });
      },
      
      moveToCollection: (imageId: string, collection: string) => {
        set(state => {
          const fav = state.favorites.find(f => f.imageId === imageId);
          if (fav) {
            fav.collection = collection;
          }
        });
      },
    })),
    {
      name: 'mainsnotfly-favorites',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// ═══════════════════════════════════════════════════════════════════════════════
// Search Store — Visual search and shopping
// ═══════════════════════════════════════════════════════════════════════════════

export const useSearchStore = create<SearchState>()(
  immer((set, get) => ({
    isSearchOpen: false,
    selectedImage: null,
    filters: {},
    results: [],
    isSearching: false,
    
    openSearch: (image: FashionImage) => {
      set(state => {
        state.isSearchOpen = true;
        state.selectedImage = image;
        state.filters = {};
        state.results = [];
      });
    },
    
    closeSearch: () => {
      set(state => {
        state.isSearchOpen = false;
        state.selectedImage = null;
        state.results = [];
      });
    },
    
    setFilters: (filters: Partial<SearchFilters>) => {
      set(state => {
        state.filters = { ...state.filters, ...filters };
      });
    },
    
    clearFilters: () => {
      set(state => {
        state.filters = {};
      });
    },
    
    setResults: (results: any[]) => {
      set(state => {
        state.results = results;
      });
    },
    
    setSearching: (isSearching: boolean) => {
      set(state => {
        state.isSearching = isSearching;
      });
    },
  }))
);

// ═══════════════════════════════════════════════════════════════════════════════
// UI Store — General UI state
// ═══════════════════════════════════════════════════════════════════════════════

export const useUIStore = create<UIState>()(
  immer((set) => ({
    isFavoritesPanelOpen: false,
    isSettingsPanelOpen: false,
    isInitialLoading: true,
    
    toggleFavoritesPanel: () => {
      set(state => {
        state.isFavoritesPanelOpen = !state.isFavoritesPanelOpen;
        if (state.isFavoritesPanelOpen) {
          state.isSettingsPanelOpen = false;
        }
      });
    },
    
    toggleSettingsPanel: () => {
      set(state => {
        state.isSettingsPanelOpen = !state.isSettingsPanelOpen;
        if (state.isSettingsPanelOpen) {
          state.isFavoritesPanelOpen = false;
        }
      });
    },
    
    setInitialLoading: (isLoading: boolean) => {
      set(state => {
        state.isInitialLoading = isLoading;
      });
    },
  }))
);

// ═══════════════════════════════════════════════════════════════════════════════
// Utility Functions for Image Selection
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Get the deterministic image index for a given page and user seed.
 * This ensures the same user always sees the same image on the same page,
 * while different users see different arrangements.
 */
export function getImageIndexForPage(
  pageNumber: number, 
  userSeed: number, 
  totalImages: number
): number {
  // Combine the user seed with the page number for deterministic but unique results
  const combinedSeed = userSeed ^ (Math.abs(pageNumber) * 2654435761);
  const random = mulberry32(combinedSeed);
  return Math.floor(random * totalImages);
}

/**
 * Get the category for a page based on deterministic randomization.
 * This creates variety while maintaining consistency for each user.
 */
export function getCategoryForPage(
  pageNumber: number, 
  userSeed: number
): Category {
  const categories: Category[] = [
    'HIGH_FASHION',
    'STREETWEAR',
    'LUXURY',
    'VINTAGE',
    'TECHWEAR',
    'BUSINESS_CASUAL',
    'SPORTS_CASUAL',
    'AFRICAN_NATIVE',
    'ASIAN_CULTURAL',
    'AVANT_GARDE',
  ];
  
  const combinedSeed = userSeed ^ (Math.abs(pageNumber) * 1597334677);
  const random = mulberry32(combinedSeed);
  return categories[Math.floor(random * categories.length)];
}
