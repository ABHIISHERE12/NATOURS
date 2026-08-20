import trekkData from './trekkdata';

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

export const treksData = trekkData.map(trek => {
  const enrichDetails = enrichmentMap[trek.name] || {};
  return {
    ...trek,
    location: enrichDetails.location || 'India',
    duration: enrichDetails.duration || '5 Days',
    difficulty: enrichDetails.difficulty || 'Moderate',
    photo: enrichDetails.photo || 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000'
  };
});
