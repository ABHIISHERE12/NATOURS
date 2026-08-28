const avatar = (id) => `https://i.pravatar.cc/96?u=${id}`;

const trekReviews = {
  'Kedarkantha Trek': {
    breakdown: { 5: 92, 4: 22, 3: 7, 2: 2, 1: 1 },
    items: [
      {
        name: 'Rahul',
        rating: 5,
        date: 'August 2026',
        text: "One of the best trekking experiences I've ever had. The summit sunrise was incredible.",
        avatar: avatar('kedarkantha-rahul'),
      },
      {
        name: 'Meera Joshi',
        rating: 5,
        date: 'January 2026',
        text: 'Juda Ka Talab in deep snow felt like another planet. Guides managed the cold brilliantly for first-timers.',
        avatar: avatar('kedarkantha-meera'),
      },
      {
        name: 'Arjun Patel',
        rating: 4,
        date: 'December 2025',
        text: 'Perfect winter introduction. Summit day was tough in the wind, but the 360° views were worth every step.',
        avatar: avatar('kedarkantha-arjun'),
      },
    ],
  },
  'Hampta Pass Trek': {
    breakdown: { 5: 68, 4: 20, 3: 7, 2: 2, 1: 1 },
    items: [
      {
        name: 'Sneha Iyer',
        rating: 5,
        date: 'July 2026',
        text: 'Crossing into Lahaul felt like changing countries. Chandratal on the last day was unforgettable.',
        avatar: avatar('hampta-sneha'),
      },
      {
        name: 'Vikram Shah',
        rating: 5,
        date: 'September 2025',
        text: 'Pass day is real work. The landscape shift from green Kullu to barren Spiti is why you do this trek.',
        avatar: avatar('hampta-vikram'),
      },
      {
        name: 'Nina Kapoor',
        rating: 4,
        date: 'June 2026',
        text: 'River crossings were spicy in early season. Team pacing on the scree descent was excellent.',
        avatar: avatar('hampta-nina'),
      },
    ],
  },
  'Valley of Flowers Trek': {
    breakdown: { 5: 118, 4: 26, 3: 8, 2: 3, 1: 1 },
    items: [
      {
        name: 'Ananya Rao',
        rating: 5,
        date: 'August 2026',
        text: 'The meadow in late July was a carpet of colour. Hemkund the next day was steep but deeply moving.',
        avatar: avatar('vof-ananya'),
      },
      {
        name: 'David Chen',
        rating: 4,
        date: 'August 2025',
        text: 'Come ready for rain. Flowers were still spectacular between showers. Ghangaria lodges were basic and fine.',
        avatar: avatar('vof-david'),
      },
    ],
  },
  'Brahmatal Trek': {
    breakdown: { 5: 78, 4: 22, 3: 7, 2: 2, 1: 1 },
    items: [
      {
        name: 'Kavya Nair',
        rating: 5,
        date: 'February 2026',
        text: 'Trishul at sunrise from the ridge beat every photo I had seen. Colder than Kedarkantha—pack extra gloves.',
        avatar: avatar('brahmatal-kavya'),
      },
      {
        name: 'Rohit Malhotra',
        rating: 4,
        date: 'January 2026',
        text: 'Frozen lake and open snowfields. A great second winter trek if you already liked Kedarkantha.',
        avatar: avatar('brahmatal-rohit'),
      },
    ],
  },
  'Dayara Bugyal Trek': {
    breakdown: { 5: 48, 4: 16, 3: 5, 2: 2, 1: 1 },
    items: [
      {
        name: 'Priya Desai',
        rating: 5,
        date: 'April 2026',
        text: 'The bugyal feels endless. Gentle walking with huge views—exactly what we wanted with our parents.',
        avatar: avatar('dayara-priya'),
      },
      {
        name: 'Imran Khan',
        rating: 4,
        date: 'December 2025',
        text: 'Winter snow on the meadow was magical. Wind at camp was stronger than expected.',
        avatar: avatar('dayara-imran'),
      },
    ],
  },
  'Triund Trek': {
    breakdown: { 5: 140, 4: 48, 3: 14, 2: 5, 1: 3 },
    items: [
      {
        name: 'Sophie Laurent',
        rating: 5,
        date: 'October 2025',
        text: 'Sunset on the Dhauladhar from the ridge is the reason to stay overnight, not just day-hike.',
        avatar: avatar('triund-sophie'),
      },
      {
        name: 'Kabir Singh',
        rating: 4,
        date: 'March 2026',
        text: 'Busy on Saturday but still worth it. Carry water—the last stretch is steeper than people say.',
        avatar: avatar('triund-kabir'),
      },
    ],
  },
  'Nag Tibba Trek': {
    breakdown: { 5: 52, 4: 24, 3: 8, 2: 3, 1: 1 },
    items: [
      {
        name: 'Neha Gupta',
        rating: 5,
        date: 'November 2025',
        text: 'Ideal Delhi weekend. Forest camp, real summit, back before Monday. We will repeat in winter.',
        avatar: avatar('nagtibba-neha'),
      },
      {
        name: 'Thomas Wright',
        rating: 4,
        date: 'February 2026',
        text: 'Steep climb to camp with a light snow dusting on top. Great first Himalayan night out.',
        avatar: avatar('nagtibba-thomas'),
      },
    ],
  },
  'Chopta Chandrashila Trek': {
    breakdown: { 5: 102, 4: 28, 3: 9, 2: 3, 1: 1 },
    items: [
      {
        name: 'Aditi Sharma',
        rating: 5,
        date: 'May 2026',
        text: 'Tungnath at dawn and then Chandrashila—Nanda Devi on the horizon. Short trail, enormous payoff.',
        avatar: avatar('chopta-aditi'),
      },
      {
        name: 'Farhan Qureshi',
        rating: 4,
        date: 'November 2025',
        text: 'Steps are relentless. Clear autumn views made the burn worthwhile.',
        avatar: avatar('chopta-farhan'),
      },
    ],
  },
  'Markha Valley Trek': {
    breakdown: { 5: 49, 4: 12, 3: 4, 2: 1, 1: 1 },
    items: [
      {
        name: 'Elena Rossi',
        rating: 5,
        date: 'August 2025',
        text: 'Villages, gorges, and Kongmaru La in one line. Acclimatise properly in Leh or the pass will humble you.',
        avatar: avatar('markha-elena'),
      },
      {
        name: 'Siddharth Menon',
        rating: 5,
        date: 'July 2026',
        text: 'Homestays in Markha were a highlight. Kang Yatse from Nimaling is the postcard of Ladakh trekking.',
        avatar: avatar('markha-sid'),
      },
    ],
  },
  'Goechala Trek': {
    breakdown: { 5: 70, 4: 14, 3: 5, 2: 1, 1: 1 },
    items: [
      {
        name: 'Pema Bhutia',
        rating: 5,
        date: 'April 2026',
        text: 'Kanchenjunga catching first light from the viewpoint—worth every muddy step from Yuksom.',
        avatar: avatar('goechala-pema'),
      },
      {
        name: 'James Okonkwo',
        rating: 4,
        date: 'October 2025',
        text: 'Cloud sat on the mountain for two days, then opened. Build a buffer day if you can.',
        avatar: avatar('goechala-james'),
      },
    ],
  },
  'Rupin Pass Trek': {
    breakdown: { 5: 40, 4: 9, 3: 3, 2: 1, 1: 1 },
    items: [
      {
        name: 'Leela Krishnan',
        rating: 5,
        date: 'June 2026',
        text: 'The waterfall camp and the gully to the pass are in a different league from easier Uttarakhand treks.',
        avatar: avatar('rupin-leela'),
      },
      {
        name: 'Mateo Alvarez',
        rating: 4,
        date: 'September 2025',
        text: 'Hard, beautiful, and well guided. Sangla on the other side felt like a reward.',
        avatar: avatar('rupin-mateo'),
      },
    ],
  },
  'Kashmir Great Lakes Trek': {
    breakdown: { 5: 78, 4: 16, 3: 5, 2: 2, 1: 1 },
    items: [
      {
        name: 'Zara Ahmed',
        rating: 5,
        date: 'August 2026',
        text: 'A new lake almost every day. Gangabal under Harmukh was the quietest water I have seen.',
        avatar: avatar('kgl-zara'),
      },
      {
        name: 'Nikhil Bose',
        rating: 5,
        date: 'July 2025',
        text: 'Gadsar Pass was the test; the meadows after it were the prize. Best scenery-to-effort trek I have done.',
        avatar: avatar('kgl-nikhil'),
      },
    ],
  },
  'Tarsar Marsar Trek': {
    breakdown: { 5: 44, 4: 11, 3: 4, 2: 1, 1: 1 },
    items: [
      {
        name: 'Riya Sen',
        rating: 5,
        date: 'August 2025',
        text: 'Camping at Tarsar is the dream people post about. Smaller than Great Lakes, still very much Kashmir.',
        avatar: avatar('tarsar-riya'),
      },
      {
        name: 'Omar Farooq',
        rating: 4,
        date: 'July 2026',
        text: 'Marsar in the mist was moody rather than blue. Still a superb Aru Valley walk.',
        avatar: avatar('tarsar-omar'),
      },
    ],
  },
  'Sandakphu Trek': {
    breakdown: { 5: 51, 4: 18, 3: 7, 2: 2, 1: 1 },
    items: [
      {
        name: 'Bipasha Roy',
        rating: 5,
        date: 'November 2025',
        text: 'Sleeping Buddha at sunrise—Kanchenjunga, Everest, the lot. Lodge nights made it comfortable.',
        avatar: avatar('sandakphu-bipasha'),
      },
      {
        name: 'Chris Nolan',
        rating: 4,
        date: 'April 2026',
        text: 'Ridge walking is addictive. We had one socked-in morning and one crystal morning. Go in autumn if you can.',
        avatar: avatar('sandakphu-chris'),
      },
    ],
  },
  'Bhrigu Lake Trek': {
    breakdown: { 5: 54, 4: 18, 3: 7, 2: 3, 1: 1 },
    items: [
      {
        name: 'Ishaan Verma',
        rating: 4,
        date: 'June 2026',
        text: 'Lake still half frozen in June. Short itinerary, big altitude—spend a night in Manali first.',
        avatar: avatar('bhrigu-ishaan'),
      },
      {
        name: 'Hannah Park',
        rating: 5,
        date: 'September 2025',
        text: 'Meadows above Gulaba and that crater lake. Best quick hit from Manali besides Beas Kund.',
        avatar: avatar('bhrigu-hannah'),
      },
    ],
  },
  'Beas Kund Trek': {
    breakdown: { 5: 42, 4: 18, 3: 7, 2: 2, 1: 1 },
    items: [
      {
        name: 'Ankit Rawat',
        rating: 5,
        date: 'May 2026',
        text: 'Hanuman Tibba hanging over the kund. Perfect add-on to a Manali trip without a full pass trek.',
        avatar: avatar('beas-ankit'),
      },
      {
        name: 'Laura Schmidt',
        rating: 4,
        date: 'August 2025',
        text: 'Moraine near the lake is clumsy. Poles helped. Views still outstanding.',
        avatar: avatar('beas-laura'),
      },
    ],
  },
  'Tadiandamol Trek': {
    breakdown: { 5: 28, 4: 11, 3: 4, 2: 1, 1: 1 },
    items: [
      {
        name: 'Divya Coorg',
        rating: 5,
        date: 'December 2025',
        text: 'Highest in Kodagu, mist in the sholas, no Himalayan drama—and that is the point. Beautiful Ghats day.',
        avatar: avatar('tadi-divya'),
      },
      {
        name: 'Ryan D’Souza',
        rating: 4,
        date: 'January 2026',
        text: 'Start at dawn. The grassland ridge in clear weather looks over all of Coorg.',
        avatar: avatar('tadi-ryan'),
      },
    ],
  },
  'Kudremukh Trek': {
    breakdown: { 5: 38, 4: 14, 3: 4, 2: 1, 1: 1 },
    items: [
      {
        name: 'Aisha Rahman',
        rating: 5,
        date: 'November 2025',
        text: 'Those rolling green hills after monsoon are the best in Karnataka. Permits kept the trail sane.',
        avatar: avatar('kudre-aisha'),
      },
      {
        name: 'Ben Carter',
        rating: 4,
        date: 'January 2026',
        text: 'Long day. Carry more water than you think. The horse-face profile from the trail is iconic.',
        avatar: avatar('kudre-ben'),
      },
    ],
  },
  'Harishchandragad Trek': {
    breakdown: { 5: 62, 4: 22, 3: 8, 2: 3, 1: 1 },
    items: [
      {
        name: 'Onkar Patil',
        rating: 5,
        date: 'August 2026',
        text: 'Konkan Kada in the monsoon cloud-sea is why Mumbai trekkers keep coming back. Respect the edge.',
        avatar: avatar('hari-onkar'),
      },
      {
        name: 'Shreya Kulkarni',
        rating: 4,
        date: 'December 2025',
        text: 'Winter was clearer for the cliff. Caves and the temple add a lot beyond just a viewpoint.',
        avatar: avatar('hari-shreya'),
      },
    ],
  },
  'Kodachadri Trek': {
    breakdown: { 5: 32, 4: 14, 3: 4, 2: 1, 1: 1 },
    items: [
      {
        name: 'Manjunath Hegde',
        rating: 5,
        date: 'December 2025',
        text: 'Forest, falls, and a summit that hints at the sea. Harder than the jeep photos suggest if you walk it.',
        avatar: avatar('koda-manju'),
      },
      {
        name: 'Emily Brooks',
        rating: 4,
        date: 'February 2026',
        text: 'Leeches in the shade even in February near streams. Summit sunrise was worth the 3 a.m. start.',
        avatar: avatar('koda-emily'),
      },
    ],
  },
};

export default trekReviews;
