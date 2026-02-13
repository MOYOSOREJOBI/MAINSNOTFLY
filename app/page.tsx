'use client';

// ═══════════════════════════════════════════════════════════════════════════════
// MAINSNOTFLY — Home Page
// The main magazine experience
// ═══════════════════════════════════════════════════════════════════════════════

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Book } from '@/components/book/Book';
import { SearchPanel } from '@/components/search/SearchPanel';
import { useBookStore, useUIStore, useFavoritesStore } from '@/lib/store';
import { Heart, Menu } from 'lucide-react';

// ═══════════════════════════════════════════════════════════════════════════════
// Header Component with Logo and Eyes
// ═══════════════════════════════════════════════════════════════════════════════

function Header() {
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });
  const { favorites } = useFavoritesStore();
  const { toggleFavoritesPanel, isFavoritesPanelOpen } = useUIStore();
  
  // Track mouse position for the eyes
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 6;
      const y = (e.clientY / window.innerHeight - 0.5) * 5;
      setEyePosition({ x, y });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  return (
    <header className="fixed top-0 left-0 right-0 z-header flex justify-between items-center px-6 md:px-10 py-5 pointer-events-none">
      <div className="pointer-events-auto">
        {/* Logo with tracking eyes */}
        <div className="flex items-center gap-3">
          <span className="font-display text-lg md:text-xl tracking-[0.25em] text-ink-900">
            MAINSNOTFLY
          </span>
          
          {/* Eyes */}
          <div className="flex gap-1.5">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="w-4 h-4 md:w-5 md:h-5 rounded-full border-2 border-ink-900 bg-paper-50 flex items-center justify-center overflow-hidden"
              >
                <motion.div
                  className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-ink-900"
                  animate={{
                    x: eyePosition.x,
                    y: eyePosition.y,
                  }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Right side - Navigation hint and favorites */}
      <div className="flex items-center gap-6 pointer-events-auto">
        <span className="hidden md:block text-xs tracking-[0.2em] text-ink-400 uppercase">
          ← Flip →
        </span>
        
        {/* Favorites button */}
        <button
          className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
            isFavoritesPanelOpen ? 'bg-ink-900 text-paper-50' : 'bg-paper-100 text-ink-900 hover:bg-paper-200'
          }`}
          onClick={toggleFavoritesPanel}
        >
          <Heart className={`w-5 h-5 ${favorites.length > 0 ? 'fill-current' : ''}`} />
          {favorites.length > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {favorites.length > 99 ? '99+' : favorites.length}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Footer Component with Page Indicator and Credit
// ═══════════════════════════════════════════════════════════════════════════════

function Footer() {
  const { currentPage } = useBookStore();
  
  const formatPageNumber = (num: number): string => {
    if (num >= 0) return num.toLocaleString();
    return `−${Math.abs(num).toLocaleString()}`;
  };
  
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-header flex justify-between items-end px-6 md:px-10 py-5 pointer-events-none">
      {/* Credit */}
      <span className="text-[9px] md:text-[10px] tracking-[0.15em] text-ink-400 uppercase opacity-60">
        Created by Moyosore Joseph Jobi
      </span>
      
      {/* Page indicator */}
      <div className="bg-paper-50/90 backdrop-blur-sm px-5 py-2.5 rounded-full shadow-soft">
        <span className="font-display text-sm md:text-base tracking-[0.12em] text-ink-900 italic">
          {formatPageNumber(currentPage)}
        </span>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Favorites Panel
// ═══════════════════════════════════════════════════════════════════════════════

function FavoritesPanel() {
  const { isFavoritesPanelOpen, toggleFavoritesPanel } = useUIStore();
  const { favorites, removeFavorite, collections } = useFavoritesStore();
  const [activeCollection, setActiveCollection] = useState('All');
  
  const filteredFavorites = activeCollection === 'All' 
    ? favorites 
    : favorites.filter(f => f.collection === activeCollection);
  
  return (
    <AnimatePresence>
      {isFavoritesPanelOpen && (
        <motion.div
          className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-paper-50 shadow-xl z-modal"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-paper-200">
              <h2 className="font-display text-xl tracking-wide">Saved Looks</h2>
              <button
                className="w-10 h-10 rounded-full bg-paper-100 flex items-center justify-center hover:bg-paper-200 transition-colors"
                onClick={toggleFavoritesPanel}
              >
                ✕
              </button>
            </div>
            
            {/* Collection tabs */}
            <div className="flex gap-2 p-4 overflow-x-auto no-scrollbar border-b border-paper-200">
              {collections.map(collection => (
                <button
                  key={collection}
                  className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                    activeCollection === collection
                      ? 'bg-ink-900 text-paper-50'
                      : 'bg-paper-200 text-ink-600 hover:bg-paper-300'
                  }`}
                  onClick={() => setActiveCollection(collection)}
                >
                  {collection}
                </button>
              ))}
            </div>
            
            {/* Favorites grid */}
            <div className="flex-1 overflow-y-auto p-4">
              {filteredFavorites.length > 0 ? (
                <div className="grid grid-cols-2 gap-3">
                  {filteredFavorites.map(favorite => (
                    <div key={favorite.id} className="relative group aspect-[2/3] rounded-lg overflow-hidden">
                      <img
                        src={favorite.image.url}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center"
                          onClick={() => removeFavorite(favorite.imageId)}
                        >
                          ✕
                        </button>
                        <div className="absolute bottom-2 left-2 right-2">
                          <p className="text-white text-xs">
                            Page {favorite.pageNumber?.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <Heart className="w-12 h-12 text-paper-300 mb-4" />
                  <p className="text-ink-400">No saved looks yet</p>
                  <p className="text-sm text-ink-300 mt-1">
                    Tap the heart on any page to save it
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Rotate Prompt for Portrait Mobile
// ═══════════════════════════════════════════════════════════════════════════════

function RotatePrompt() {
  return (
    <div className="rotate-prompt">
      <div className="phone-icon" />
      <h2 className="font-display text-2xl md:text-3xl tracking-[0.1em] mb-4">
        ROTATE YOUR DEVICE
      </h2>
      <p className="text-sm tracking-wide opacity-60 max-w-xs">
        MAINSNOTFLY is designed to be experienced in landscape mode, like a real magazine
      </p>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Loading Screen
// ═══════════════════════════════════════════════════════════════════════════════

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 300);
          return 100;
        }
        return prev + 5;
      });
    }, 50);
    
    return () => clearInterval(interval);
  }, [onComplete]);
  
  return (
    <motion.div
      className="fixed inset-0 z-[99999] bg-paper-50 flex flex-col items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.span
        className="font-display text-2xl md:text-3xl tracking-[0.3em] text-ink-900 mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        MAINSNOTFLY
      </motion.span>
      
      <div className="w-48 h-0.5 bg-paper-300 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-ink-900"
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Main Page Component
// ═══════════════════════════════════════════════════════════════════════════════

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true);
  
  return (
    <>
      {/* Loading screen */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>
      
      {/* Rotate prompt for portrait mobile */}
      <RotatePrompt />
      
      {/* Main app */}
      <main className="main-app w-full h-screen bg-surface overflow-hidden">
        {/* Header */}
        <Header />
        
        {/* The Magazine/Book */}
        <Book />
        
        {/* Footer */}
        <Footer />
        
        {/* Visual Search Panel */}
        <SearchPanel />
        
        {/* Favorites Panel */}
        <FavoritesPanel />
        
        {/* Grain overlay for cinematic texture */}
        <div className="grain-overlay" />
      </main>
    </>
  );
}
