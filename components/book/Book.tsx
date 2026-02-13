'use client';

// ═══════════════════════════════════════════════════════════════════════════════
// MAINSNOTFLY — The Book Component
// This is the heart of the application - a realistic digital magazine with
// physics-based page turning animation.
// ═══════════════════════════════════════════════════════════════════════════════

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useAnimation, useMotionValue, useTransform } from 'framer-motion';
import { useBookStore, getImageIndexForPage, getCategoryForPage } from '@/lib/store';
import { useSearchStore, useFavoritesStore } from '@/lib/store';
import type { FashionImage, Category } from '@/types';
import { Heart, Search, ExternalLink } from 'lucide-react';

// ═══════════════════════════════════════════════════════════════════════════════
// Configuration
// ═══════════════════════════════════════════════════════════════════════════════

const CONFIG = {
  FLIP_DURATION: 800, // milliseconds
  TOTAL_IMAGES: 6000, // Your image library size
  START_PAGE: 220304,
};

// Fashion categories with their Unsplash search terms (for demo)
// In production, these would map to your actual image database
const CATEGORY_SEARCH_TERMS: Record<Category, string[]> = {
  HIGH_FASHION: ['haute couture', 'fashion editorial', 'runway model', 'vogue fashion'],
  STREETWEAR: ['streetwear style', 'urban fashion', 'street style', 'hypebeast'],
  LUXURY: ['luxury fashion', 'designer clothes', 'high end fashion'],
  VINTAGE: ['vintage fashion', 'retro style', '90s fashion', 'vintage clothing'],
  TECHWEAR: ['techwear fashion', 'technical clothing', 'futuristic fashion'],
  BUSINESS_CASUAL: ['business casual', 'smart casual', 'office fashion'],
  SPORTS_CASUAL: ['athleisure', 'sporty style', 'athletic fashion'],
  AFRICAN_NATIVE: ['african fashion', 'ankara style', 'african print'],
  ASIAN_CULTURAL: ['korean fashion', 'japanese street style', 'asian fashion'],
  AVANT_GARDE: ['avant garde fashion', 'experimental fashion', 'artistic clothing'],
  GENDERLESS: ['genderless fashion', 'unisex style', 'androgynous fashion'],
};

// ═══════════════════════════════════════════════════════════════════════════════
// Helper Functions
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Generate a demo image URL. In production, this would fetch from your database.
 */
function getImageURL(pageNumber: number, userSeed: number): string {
  const imageIndex = getImageIndexForPage(pageNumber, userSeed, CONFIG.TOTAL_IMAGES);
  const category = getCategoryForPage(pageNumber, userSeed);
  const searchTerms = CATEGORY_SEARCH_TERMS[category];
  const term = searchTerms[imageIndex % searchTerms.length];
  
  // For production: return your actual image URL from database
  // return `/api/images/${imageIndex}`;
  
  // For demo: using Unsplash
  return `https://source.unsplash.com/800x1200/?${encodeURIComponent(term)}&sig=${pageNumber}-${userSeed}`;
}

/**
 * Format page number for display (handles negative pages elegantly)
 */
function formatPageNumber(num: number): string {
  if (num >= 0) return num.toLocaleString();
  return `−${Math.abs(num).toLocaleString()}`;
}

// ═══════════════════════════════════════════════════════════════════════════════
// Page Component — Individual page with image
// ═══════════════════════════════════════════════════════════════════════════════

interface PageProps {
  pageNumber: number;
  side: 'left' | 'right';
  userSeed: number;
  onImageClick?: (imageUrl: string, pageNumber: number) => void;
}

function Page({ pageNumber, side, userSeed, onImageClick }: PageProps) {
  const [imageUrl, setImageUrl] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const { addFavorite, removeFavorite, isFavorite } = useFavoritesStore();
  const { openSearch } = useSearchStore();
  
  // Generate the image URL for this page
  useEffect(() => {
    const url = getImageURL(pageNumber, userSeed);
    setImageUrl(url);
    setIsLoaded(false);
  }, [pageNumber, userSeed]);
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const image: FashionImage = {
      id: `img-${pageNumber}-${userSeed}`,
      url: imageUrl,
      width: 800,
      height: 1200,
      source: 'UNSPLASH',
      category: getCategoryForPage(pageNumber, userSeed),
      tags: [],
    };
    
    if (isFavorite(image.id)) {
      removeFavorite(image.id);
    } else {
      addFavorite(image, pageNumber);
    }
  };
  
  const handleSearchClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const image: FashionImage = {
      id: `img-${pageNumber}-${userSeed}`,
      url: imageUrl,
      width: 800,
      height: 1200,
      source: 'UNSPLASH',
      category: getCategoryForPage(pageNumber, userSeed),
      tags: [],
    };
    openSearch(image);
  };
  
  const isFav = isFavorite(`img-${pageNumber}-${userSeed}`);
  
  return (
    <div 
      className={`page ${side === 'left' ? 'page-left' : 'page-right'} relative flex-1 overflow-hidden`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Loading state */}
      {!isLoaded && (
        <div className="page-loading absolute inset-0" />
      )}
      
      {/* Image */}
      <motion.img
        src={imageUrl}
        alt={`Page ${formatPageNumber(pageNumber)}`}
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        onLoad={() => setIsLoaded(true)}
        draggable={false}
      />
      
      {/* Hover overlay with actions */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered && isLoaded ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Action buttons */}
        <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
          {/* Search similar button */}
          <motion.button
            className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-ink-900 text-xs font-medium tracking-wide"
            onClick={handleSearchClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Search className="w-4 h-4" />
            Shop Similar
          </motion.button>
          
          {/* Favorite button */}
          <motion.button
            className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm ${
              isFav ? 'bg-red-500 text-white' : 'bg-white/90 text-ink-900'
            }`}
            onClick={handleFavoriteClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Heart className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
          </motion.button>
        </div>
      </motion.div>
      
      {/* Page number */}
      <span className={`page-number absolute bottom-5 ${side === 'left' ? 'left-6' : 'right-6'} text-white/30 mix-blend-difference`}>
        {formatPageNumber(pageNumber)}
      </span>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Flipping Page — The page that animates during flip
// ═══════════════════════════════════════════════════════════════════════════════

interface FlippingPageProps {
  frontImageUrl: string;
  backImageUrl: string;
  direction: 'forward' | 'backward';
  progress: number; // 0 to 1
}

function FlippingPage({ frontImageUrl, backImageUrl, direction, progress }: FlippingPageProps) {
  // Calculate rotation based on progress and direction
  const rotation = direction === 'forward' 
    ? progress * -180 
    : progress * 180;
  
  return (
    <div 
      className={`flip-container absolute top-0 w-1/2 h-full ${
        direction === 'forward' ? 'flip-forward left-1/2' : 'flip-backward left-0'
      }`}
      style={{
        transform: `rotateY(${rotation}deg)`,
        transformOrigin: direction === 'forward' ? 'left center' : 'right center',
      }}
    >
      {/* Front of the flipping page */}
      <div className={`flip-page flip-front absolute inset-0 ${
        direction === 'forward' ? 'rounded-r-page' : 'rounded-l-page'
      }`}>
        <img 
          src={frontImageUrl} 
          alt="" 
          className="w-full h-full object-cover"
          draggable={false}
        />
        {/* Shadow on front during flip */}
        <div 
          className="absolute inset-0 bg-gradient-to-l from-transparent to-black/20"
          style={{ opacity: Math.sin(progress * Math.PI) * 0.5 }}
        />
      </div>
      
      {/* Back of the flipping page */}
      <div className={`flip-page flip-back absolute inset-0 ${
        direction === 'forward' ? 'rounded-l-page' : 'rounded-r-page'
      }`}>
        <img 
          src={backImageUrl} 
          alt="" 
          className="w-full h-full object-cover"
          draggable={false}
        />
        {/* Shadow on back during flip */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-transparent to-black/30"
          style={{ opacity: Math.sin(progress * Math.PI) * 0.5 }}
        />
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Main Book Component
// ═══════════════════════════════════════════════════════════════════════════════

export function Book() {
  const bookRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  
  // Store state
  const {
    currentPage,
    userSeed,
    isFlipping,
    flipDirection,
    flipProgress,
    flipForward,
    flipBackward,
    setFlipProgress,
    finishFlip,
    getUserSeed,
  } = useBookStore();
  
  // Ensure we have a user seed
  const [seed, setSeed] = useState<number>(0);
  
  useEffect(() => {
    setSeed(getUserSeed());
  }, [getUserSeed]);
  
  // Handle flip animation
  useEffect(() => {
    if (!isFlipping) return;
    
    const startTime = performance.now();
    
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / CONFIG.FLIP_DURATION, 1);
      
      // Easing function for natural paper feel
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      
      setFlipProgress(easedProgress);
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        finishFlip();
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isFlipping, setFlipProgress, finishFlip]);
  
  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        flipForward();
      } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        flipBackward();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [flipForward, flipBackward]);
  
  // Touch/swipe handling
  const touchStartX = useRef(0);
  
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  
  const handleTouchEnd = (e: React.TouchEvent) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 50) {
      if (deltaX < 0) {
        flipForward();
      } else {
        flipBackward();
      }
    }
  };
  
  // Don't render until we have the user seed
  if (seed === 0) return null;
  
  // Calculate image URLs for current spread and flip animation
  const currentLeftUrl = getImageURL(currentPage, seed);
  const currentRightUrl = getImageURL(currentPage + 1, seed);
  const nextLeftUrl = getImageURL(currentPage + 2, seed);
  const nextRightUrl = getImageURL(currentPage + 3, seed);
  const prevLeftUrl = getImageURL(currentPage - 2, seed);
  const prevRightUrl = getImageURL(currentPage - 1, seed);
  
  return (
    <div 
      ref={bookRef}
      className="book-container w-full h-full flex items-center justify-center p-10 md:p-16 lg:p-20"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="book relative w-full max-w-[1200px] h-full max-h-[700px] preserve-3d">
        {/* Current spread */}
        <div className="spread absolute inset-0 flex">
          <Page pageNumber={currentPage} side="left" userSeed={seed} />
          <Page pageNumber={currentPage + 1} side="right" userSeed={seed} />
        </div>
        
        {/* Book spine */}
        <div className="spine" />
        
        {/* Flip shadows */}
        <div 
          className="flip-shadow flip-shadow-right"
          style={{ 
            opacity: isFlipping && flipDirection === 'forward' 
              ? Math.sin(flipProgress * Math.PI) * 0.7 
              : 0 
          }}
        />
        <div 
          className="flip-shadow flip-shadow-left"
          style={{ 
            opacity: isFlipping && flipDirection === 'backward' 
              ? Math.sin(flipProgress * Math.PI) * 0.7 
              : 0 
          }}
        />
        
        {/* Flipping page animation */}
        {isFlipping && flipDirection && (
          <FlippingPage
            frontImageUrl={flipDirection === 'forward' ? currentRightUrl : currentLeftUrl}
            backImageUrl={flipDirection === 'forward' ? nextLeftUrl : prevRightUrl}
            direction={flipDirection}
            progress={flipProgress}
          />
        )}
        
        {/* Click zones for flipping */}
        <div 
          className="flip-zone flip-zone-left"
          onClick={() => !isFlipping && flipBackward()}
        />
        <div 
          className="flip-zone flip-zone-right"
          onClick={() => !isFlipping && flipForward()}
        />
      </div>
    </div>
  );
}

export default Book;
