// ═══════════════════════════════════════════════════════════════════════════════
// MAINSNOTFLY — Images API
// This API handles fetching images for the magazine pages
// In production, this would connect to your database and CDN
// ═══════════════════════════════════════════════════════════════════════════════

import { NextRequest, NextResponse } from 'next/server';
import type { FashionImage, Category } from '@/types';

// ═══════════════════════════════════════════════════════════════════════════════
// Configuration
// ═══════════════════════════════════════════════════════════════════════════════

const TOTAL_IMAGES = 6000;

// Category search terms for Unsplash (demo) - replace with your database queries
const CATEGORY_KEYWORDS: Record<Category, string[]> = {
  HIGH_FASHION: ['haute couture', 'fashion editorial', 'runway model'],
  STREETWEAR: ['streetwear style', 'urban fashion', 'street style'],
  LUXURY: ['luxury fashion', 'designer clothes', 'high end fashion'],
  VINTAGE: ['vintage fashion', 'retro style', '90s fashion'],
  TECHWEAR: ['techwear fashion', 'technical clothing', 'futuristic fashion'],
  BUSINESS_CASUAL: ['business casual', 'smart casual', 'office fashion'],
  SPORTS_CASUAL: ['athleisure', 'sporty style', 'athletic fashion'],
  AFRICAN_NATIVE: ['african fashion', 'ankara style', 'african print'],
  ASIAN_CULTURAL: ['korean fashion', 'japanese street style', 'asian fashion'],
  AVANT_GARDE: ['avant garde fashion', 'experimental fashion'],
  GENDERLESS: ['genderless fashion', 'unisex style'],
};

// ═══════════════════════════════════════════════════════════════════════════════
// Deterministic Random Functions
// ═══════════════════════════════════════════════════════════════════════════════

function mulberry32(seed: number): number {
  let t = (seed + 0x6D2B79F5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function getImageIndexForPage(pageNumber: number, userSeed: number): number {
  const combinedSeed = userSeed ^ (Math.abs(pageNumber) * 2654435761);
  return Math.floor(mulberry32(combinedSeed) * TOTAL_IMAGES);
}

function getCategoryForPage(pageNumber: number, userSeed: number): Category {
  const categories: Category[] = [
    'HIGH_FASHION', 'STREETWEAR', 'LUXURY', 'VINTAGE', 'TECHWEAR',
    'BUSINESS_CASUAL', 'SPORTS_CASUAL', 'AFRICAN_NATIVE', 'ASIAN_CULTURAL', 'AVANT_GARDE'
  ];
  const combinedSeed = userSeed ^ (Math.abs(pageNumber) * 1597334677);
  return categories[Math.floor(mulberry32(combinedSeed) * categories.length)];
}

// ═══════════════════════════════════════════════════════════════════════════════
// GET /api/images?page=220304&seed=123456
// Fetches the image data for a specific page
// ═══════════════════════════════════════════════════════════════════════════════

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const pageNumber = parseInt(searchParams.get('page') || '220304', 10);
    const userSeed = parseInt(searchParams.get('seed') || '0', 10);
    
    if (isNaN(pageNumber) || isNaN(userSeed)) {
      return NextResponse.json(
        { error: 'Invalid page or seed parameter' },
        { status: 400 }
      );
    }
    
    // Get deterministic image index and category
    const imageIndex = getImageIndexForPage(pageNumber, userSeed);
    const category = getCategoryForPage(pageNumber, userSeed);
    const keywords = CATEGORY_KEYWORDS[category];
    const keyword = keywords[imageIndex % keywords.length];
    
    // ─────────────────────────────────────────────────────────────────────────
    // PRODUCTION: Replace this with your actual database query
    // ─────────────────────────────────────────────────────────────────────────
    // const image = await prisma.image.findUnique({
    //   where: { id: imageIndex },
    //   include: { shoppingLinks: true }
    // });
    // ─────────────────────────────────────────────────────────────────────────
    
    // For demo: Generate a mock image response using Unsplash
    const image: FashionImage = {
      id: `img-${pageNumber}-${userSeed}`,
      url: `https://source.unsplash.com/800x1200/?${encodeURIComponent(keyword)}&sig=${pageNumber}-${userSeed}`,
      width: 800,
      height: 1200,
      source: 'UNSPLASH',
      sourceName: 'Unsplash',
      sourceUrl: `https://unsplash.com/s/photos/${encodeURIComponent(keyword)}`,
      category,
      tags: [category.toLowerCase().replace('_', '-'), keyword],
      styleLabels: [keyword],
    };
    
    return NextResponse.json({
      success: true,
      data: image,
    });
    
  } catch (error) {
    console.error('Error fetching image:', error);
    return NextResponse.json(
      { error: 'Failed to fetch image' },
      { status: 500 }
    );
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// POST /api/images/batch
// Fetches multiple images at once (for preloading)
// ═══════════════════════════════════════════════════════════════════════════════

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { pages, seed } = body as { pages: number[]; seed: number };
    
    if (!Array.isArray(pages) || typeof seed !== 'number') {
      return NextResponse.json(
        { error: 'Invalid request body' },
        { status: 400 }
      );
    }
    
    // Limit batch size
    const limitedPages = pages.slice(0, 10);
    
    const images = limitedPages.map(pageNumber => {
      const imageIndex = getImageIndexForPage(pageNumber, seed);
      const category = getCategoryForPage(pageNumber, seed);
      const keywords = CATEGORY_KEYWORDS[category];
      const keyword = keywords[imageIndex % keywords.length];
      
      return {
        pageNumber,
        image: {
          id: `img-${pageNumber}-${seed}`,
          url: `https://source.unsplash.com/800x1200/?${encodeURIComponent(keyword)}&sig=${pageNumber}-${seed}`,
          width: 800,
          height: 1200,
          source: 'UNSPLASH',
          category,
          tags: [keyword],
        } as FashionImage,
      };
    });
    
    return NextResponse.json({
      success: true,
      data: images,
    });
    
  } catch (error) {
    console.error('Error fetching batch images:', error);
    return NextResponse.json(
      { error: 'Failed to fetch images' },
      { status: 500 }
    );
  }
}
