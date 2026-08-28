import trekkData from './trekkdata';
import trekAbout from './trekAbout';
import trekFacts from './trekFacts';
import trekKnowBefore from './trekKnowBefore';
import trekReviews from './trekReviews';
import trekGallery from './trekGallery';

// Map of additional parameters to enrich the raw data
const enrichmentMap = {
  'Kedarkantha Trek': {
    location: 'Uttarakhand, India',
    duration: '6 Days',
    difficulty: 'Easy - Moderate',
    photo: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=1000'
  },
  'Hampta Pass Trek': {
    location: 'Himachal Pradesh, India',
    duration: '5 Days',
    difficulty: 'Moderate',
    photo: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000'
  },
  'Valley of Flowers Trek': {
    location: 'Uttarakhand, India',
    duration: '6 Days',
    difficulty: 'Easy - Moderate',
    photo: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&q=80&w=1000'
  },
  'Brahmatal Trek': {
    location: 'Uttarakhand, India',
    duration: '6 Days',
    difficulty: 'Easy - Moderate',
    photo: 'https://images.unsplash.com/photo-1486915309851-b0cc1f8a0084?auto=format&fit=crop&q=80&w=1000'
  },
  'Dayara Bugyal Trek': {
    location: 'Uttarakhand, India',
    duration: '4 Days',
    difficulty: 'Easy',
    photo: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=1000'
  },
  'Triund Trek': {
    location: 'Himachal Pradesh, India',
    duration: '2 Days',
    difficulty: 'Easy',
    photo: 'https://images.unsplash.com/photo-1596701062351-df1f8d368903?auto=format&fit=crop&q=80&w=1000'
  },
  'Nag Tibba Trek': {
    location: 'Uttarakhand, India',
    duration: '2 Days',
    difficulty: 'Easy',
    photo: 'https://images.unsplash.com/photo-1533240332313-0db49b439ad3?auto=format&fit=crop&q=80&w=1000'
  },
  'Chopta Chandrashila Trek': {
    location: 'Uttarakhand, India',
    duration: '5 Days',
    difficulty: 'Easy - Moderate',
    photo: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&q=80&w=1000'
  },
  'Markha Valley Trek': {
    location: 'Ladakh, India',
    duration: '8 Days',
    difficulty: 'Challenging',
    photo: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000'
  },
  'Goechala Trek': {
    location: 'Sikkim, India',
    duration: '10 Days',
    difficulty: 'Challenging',
    photo: 'https://images.unsplash.com/photo-1585464231875-d9ef1f5ad396?auto=format&fit=crop&q=80&w=1000'
  },
  'Rupin Pass Trek': {
    location: 'Uttarakhand, India',
    duration: '8 Days',
    difficulty: 'Challenging',
    photo: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=1000'
  },
  'Kashmir Great Lakes Trek': {
    location: 'Kashmir, India',
    duration: '8 Days',
    difficulty: 'Challenging',
    photo: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000'
  },
  'Tarsar Marsar Trek': {
    location: 'Kashmir, India',
    duration: '7 Days',
    difficulty: 'Moderate',
    photo: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=1000'
  },
  'Sandakphu Trek': {
    location: 'West Bengal, India',
    duration: '6 Days',
    difficulty: 'Moderate',
    photo: 'https://images.unsplash.com/photo-1455218873509-8097305ee378?auto=format&fit=crop&q=80&w=1000'
  },
  'Bhrigu Lake Trek': {
    location: 'Himachal Pradesh, India',
    duration: '4 Days',
    difficulty: 'Moderate',
    photo: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=80&w=1000'
  },
  'Beas Kund Trek': {
    location: 'Himachal Pradesh, India',
    duration: '3 Days',
    difficulty: 'Easy - Moderate',
    photo: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1000'
  },
  'Tadiandamol Trek': {
    location: 'Karnataka, India',
    duration: '2 Days',
    difficulty: 'Easy',
    photo: 'https://images.unsplash.com/photo-1542401886-65d6c61de115?auto=format&fit=crop&q=80&w=1000'
  },
  'Kudremukh Trek': {
    location: 'Karnataka, India',
    duration: '2 Days',
    difficulty: 'Easy - Moderate',
    photo: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=1000'
  },
  'Harishchandragad Trek': {
    location: 'Maharashtra, India',
    duration: '2 Days',
    difficulty: 'Moderate',
    photo: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000'
  },
  'Kodachadri Trek': {
    location: 'Karnataka, India',
    duration: '2 Days',
    difficulty: 'Moderate',
    photo: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=80&w=1000'
  }
};

const heroStats = {
  'Kedarkantha Trek': { rating: 4.8, reviews: 124, distance: '20 km' },
  'Hampta Pass Trek': { rating: 4.7, reviews: 98, distance: '26 km' },
  'Valley of Flowers Trek': { rating: 4.9, reviews: 156, distance: '16 km' },
  'Brahmatal Trek': { rating: 4.8, reviews: 110, distance: '24 km' },
  'Dayara Bugyal Trek': { rating: 4.6, reviews: 72, distance: '20 km' },
  'Triund Trek': { rating: 4.5, reviews: 210, distance: '9 km' },
  'Nag Tibba Trek': { rating: 4.4, reviews: 88, distance: '12 km' },
  'Chopta Chandrashila Trek': { rating: 4.7, reviews: 143, distance: '16 km' },
  'Markha Valley Trek': { rating: 4.8, reviews: 67, distance: '65 km' },
  'Goechala Trek': { rating: 4.9, reviews: 91, distance: '90 km' },
  'Rupin Pass Trek': { rating: 4.7, reviews: 54, distance: '52 km' },
  'Kashmir Great Lakes Trek': { rating: 4.9, reviews: 102, distance: '72 km' },
  'Tarsar Marsar Trek': { rating: 4.8, reviews: 61, distance: '48 km' },
  'Sandakphu Trek': { rating: 4.6, reviews: 79, distance: '45 km' },
  'Bhrigu Lake Trek': { rating: 4.5, reviews: 83, distance: '25 km' },
  'Beas Kund Trek': { rating: 4.4, reviews: 70, distance: '16 km' },
  'Tadiandamol Trek': { rating: 4.5, reviews: 45, distance: '14 km' },
  'Kudremukh Trek': { rating: 4.6, reviews: 58, distance: '18 km' },
  'Harishchandragad Trek': { rating: 4.5, reviews: 96, distance: '15 km' },
  'Kodachadri Trek': { rating: 4.4, reviews: 52, distance: '14 km' }
};

const slugifyTrekName = (name) =>
  name
    .toLowerCase()
    .trim()
    .replace(/\s+trek$/, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

const priceIncludes = [
  'Accommodation',
  'Meals',
  'Trek guide',
  'Camping equipment',
  'Permits / entry fees (where applicable)',
];

const priceExcludes = [
  'Travel to and from the base camp',
  'Personal expenses',
  'Insurance',
  'Any optional activities',
];

export const treksData = trekkData.map(trek => {
  const enrichDetails = enrichmentMap[trek.name] || {};
  const stats = heroStats[trek.name] || {};
  const tagline = `${trek.description.split('.')[0]}.`;
  return {
    ...trek,
    slug: slugifyTrekName(trek.name),
    location: enrichDetails.location || 'India',
    duration: enrichDetails.duration || '5 Days',
    difficulty: enrichDetails.difficulty || 'Moderate',
    photo: enrichDetails.photo || 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000',
    rating: stats.rating ?? 4.6,
    reviews: stats.reviews ?? 80,
    distance: stats.distance || '16 km',
    tagline,
    about: trekAbout[trek.name] || null,
    facts: trekFacts[trek.name] || null,
    knowBefore: trekKnowBefore[trek.name] || null,
    reviewData: trekReviews[trek.name] || null,
    gallery: trekGallery[trek.name] || [],
    priceIncludes,
    priceExcludes
  };
});

export const getTrekBySlug = (slug) =>
  treksData.find((trek) => trek.slug === slug);
