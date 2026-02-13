'use client';

// ═══════════════════════════════════════════════════════════════════════════════
// MAINSNOTFLY — Visual Search Panel
// Google Lens-style visual search for finding and purchasing similar fashion items
// ═══════════════════════════════════════════════════════════════════════════════

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchStore } from '@/lib/store';
import { X, Search, Filter, ExternalLink, Loader2 } from 'lucide-react';
import type { PriceTier, ShoppingLink } from '@/types';

// ═══════════════════════════════════════════════════════════════════════════════
// Price Tier Configuration
// ═══════════════════════════════════════════════════════════════════════════════

const PRICE_TIERS: { id: PriceTier; label: string; range: string; retailers: string[] }[] = [
  { 
    id: 'THRIFT', 
    label: 'Thrift & Resale', 
    range: '$0-50',
    retailers: ['Depop', 'Grailed', 'Poshmark', 'ThredUp', 'Vinted']
  },
  { 
    id: 'BUDGET', 
    label: 'Budget', 
    range: '$50-150',
    retailers: ['ASOS', 'Zara', 'H&M', 'Uniqlo', 'Mango']
  },
  { 
    id: 'MID_RANGE', 
    label: 'Mid-Range', 
    range: '$150-400',
    retailers: ['COS', 'Arket', 'Reiss', '& Other Stories', 'Massimo Dutti']
  },
  { 
    id: 'PREMIUM', 
    label: 'Premium', 
    range: '$400-1000',
    retailers: ['Net-a-Porter', 'Mr Porter', 'SSENSE', 'Matches Fashion', 'Farfetch']
  },
  { 
    id: 'LUXURY', 
    label: 'Luxury', 
    range: '$1000+',
    retailers: ['Mytheresa', 'Bergdorf Goodman', 'Neiman Marcus', 'Saks Fifth Avenue']
  },
];

// Color options for filtering
const COLORS = [
  { name: 'Black', value: 'black', hex: '#000000' },
  { name: 'White', value: 'white', hex: '#FFFFFF' },
  { name: 'Navy', value: 'navy', hex: '#1a1a3e' },
  { name: 'Gray', value: 'gray', hex: '#808080' },
  { name: 'Brown', value: 'brown', hex: '#8B4513' },
  { name: 'Beige', value: 'beige', hex: '#D4C4A8' },
  { name: 'Red', value: 'red', hex: '#C41E3A' },
  { name: 'Blue', value: 'blue', hex: '#0066CC' },
  { name: 'Green', value: 'green', hex: '#228B22' },
  { name: 'Pink', value: 'pink', hex: '#FFB6C1' },
];

// ═══════════════════════════════════════════════════════════════════════════════
// Mock Search Results (In production, this would call your API)
// ═══════════════════════════════════════════════════════════════════════════════

function generateMockResults(imageUrl: string, filters: any): ShoppingLink[] {
  const results: ShoppingLink[] = [];
  
  // Generate results for each price tier
  PRICE_TIERS.forEach((tier, tierIndex) => {
    // Skip if tier is filtered out
    if (filters.priceTiers?.length && !filters.priceTiers.includes(tier.id)) {
      return;
    }
    
    tier.retailers.forEach((retailer, i) => {
      results.push({
        id: `result-${tierIndex}-${i}`,
        imageId: 'mock',
        itemType: ['jacket', 'pants', 'shirt', 'dress', 'shoes'][Math.floor(Math.random() * 5)],
        itemName: `Similar ${['Jacket', 'Trousers', 'Top', 'Dress', 'Sneakers'][Math.floor(Math.random() * 5)]}`,
        brand: ['Unknown Brand', 'Emerging Designer', 'Classic Label'][Math.floor(Math.random() * 3)],
        priceTier: tier.id,
        price: Math.floor(Math.random() * (parseInt(tier.range.split('-')[1] || '2000') - parseInt(tier.range.split('$')[1])) + parseInt(tier.range.split('$')[1])),
        currency: 'USD',
        retailer,
        url: `https://www.google.com/search?q=${encodeURIComponent(`${retailer} fashion`)}&tbm=shop`,
        isAvailable: true,
      });
    });
  });
  
  return results;
}

// ═══════════════════════════════════════════════════════════════════════════════
// Search Panel Component
// ═══════════════════════════════════════════════════════════════════════════════

export function SearchPanel() {
  const { 
    isSearchOpen, 
    selectedImage, 
    filters, 
    results, 
    isSearching,
    closeSearch, 
    setFilters, 
    setResults,
    setSearching 
  } = useSearchStore();
  
  const [selectedPriceTiers, setSelectedPriceTiers] = useState<PriceTier[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  
  // Perform search when image or filters change
  useEffect(() => {
    if (!isSearchOpen || !selectedImage) return;
    
    const performSearch = async () => {
      setSearching(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In production, this would call your visual search API
      const searchResults = generateMockResults(selectedImage.url, {
        priceTiers: selectedPriceTiers,
        colors: selectedColors,
      });
      
      setResults(searchResults);
      setSearching(false);
    };
    
    performSearch();
  }, [isSearchOpen, selectedImage, selectedPriceTiers, selectedColors, setResults, setSearching]);
  
  // Toggle price tier filter
  const togglePriceTier = (tier: PriceTier) => {
    setSelectedPriceTiers(prev => 
      prev.includes(tier) 
        ? prev.filter(t => t !== tier)
        : [...prev, tier]
    );
  };
  
  // Toggle color filter
  const toggleColor = (color: string) => {
    setSelectedColors(prev =>
      prev.includes(color)
        ? prev.filter(c => c !== color)
        : [...prev, color]
    );
  };
  
  // Group results by price tier
  const groupedResults = PRICE_TIERS.map(tier => ({
    tier,
    items: results.filter((r: ShoppingLink) => r.priceTier === tier.id),
  })).filter(group => group.items.length > 0);
  
  return (
    <AnimatePresence>
      {isSearchOpen && selectedImage && (
        <motion.div
          className="shop-panel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div 
            className="shop-backdrop"
            onClick={closeSearch}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          
          {/* Content */}
          <motion.div
            className="shop-content"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Close button */}
            <button
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-paper-100 flex items-center justify-center hover:bg-paper-200 transition-colors"
              onClick={closeSearch}
            >
              <X className="w-5 h-5" />
            </button>
            
            {/* Image section */}
            <div className="w-full md:w-2/5 h-64 md:h-auto relative bg-paper-200">
              <img
                src={selectedImage.url}
                alt="Selected look"
                className="w-full h-full object-cover"
              />
              
              {/* Scanning overlay animation */}
              {isSearching && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-b from-accent-gold/20 to-transparent"
                  initial={{ y: '-100%' }}
                  animate={{ y: '100%' }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                />
              )}
            </div>
            
            {/* Results section */}
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b border-paper-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-2xl tracking-wide">Shop Similar</h2>
                  <button
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-colors ${
                      showFilters ? 'bg-ink-900 text-white' : 'bg-paper-200 text-ink-900'
                    }`}
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    <Filter className="w-4 h-4" />
                    Filters
                  </button>
                </div>
                
                {/* Filters */}
                <AnimatePresence>
                  {showFilters && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      {/* Price tier filters */}
                      <div className="mb-4">
                        <p className="text-xs text-ink-400 uppercase tracking-wider mb-2">Price Range</p>
                        <div className="flex flex-wrap gap-2">
                          {PRICE_TIERS.map(tier => (
                            <button
                              key={tier.id}
                              className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
                                selectedPriceTiers.includes(tier.id)
                                  ? 'bg-ink-900 text-white'
                                  : 'bg-paper-200 text-ink-600 hover:bg-paper-300'
                              }`}
                              onClick={() => togglePriceTier(tier.id)}
                            >
                              {tier.label} ({tier.range})
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      {/* Color filters */}
                      <div>
                        <p className="text-xs text-ink-400 uppercase tracking-wider mb-2">Color</p>
                        <div className="flex flex-wrap gap-2">
                          {COLORS.map(color => (
                            <button
                              key={color.value}
                              className={`w-8 h-8 rounded-full border-2 transition-all ${
                                selectedColors.includes(color.value)
                                  ? 'border-ink-900 scale-110'
                                  : 'border-transparent hover:border-paper-400'
                              }`}
                              style={{ backgroundColor: color.hex }}
                              onClick={() => toggleColor(color.value)}
                              title={color.name}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              {/* Results */}
              <div className="flex-1 overflow-y-auto p-6">
                {isSearching ? (
                  <div className="flex flex-col items-center justify-center h-full">
                    <Loader2 className="w-8 h-8 animate-spin text-ink-400 mb-4" />
                    <p className="text-ink-400 text-sm">Searching for similar items...</p>
                  </div>
                ) : groupedResults.length > 0 ? (
                  <div className="space-y-8">
                    {groupedResults.map(({ tier, items }) => (
                      <div key={tier.id}>
                        <h3 className="text-sm font-medium text-ink-500 mb-3 flex items-center gap-2">
                          <span>{tier.label}</span>
                          <span className="text-ink-300">{tier.range}</span>
                        </h3>
                        <div className="grid grid-cols-1 gap-3">
                          {items.map((item: ShoppingLink) => (
                            <a
                              key={item.id}
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between p-4 bg-paper-100 rounded-xl hover:bg-paper-200 transition-colors group"
                            >
                              <div>
                                <p className="font-medium text-ink-900">{item.retailer}</p>
                                <p className="text-sm text-ink-500">
                                  {item.itemName} {item.price ? `• $${item.price}` : ''}
                                </p>
                              </div>
                              <ExternalLink className="w-4 h-4 text-ink-400 group-hover:text-ink-900 transition-colors" />
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <Search className="w-12 h-12 text-paper-400 mb-4" />
                    <p className="text-ink-400">No results found</p>
                    <p className="text-sm text-ink-300">Try adjusting your filters</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SearchPanel;
