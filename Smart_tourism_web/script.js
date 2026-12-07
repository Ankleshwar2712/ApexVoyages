/* ==========================================================================
   YatraPulse India — Interactive Smart Tourism Application (Pure JS)
   ========================================================================== */

(() => {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. Curated Indian Destinations Dataset
  // ------------------------------------------------------------------------
  const DESTINATIONS = [
    {
      id: "rishikesh",
      name: "Rishikesh",
      state: "Uttarakhand",
      category: "himalayas",
      categoryLabel: "Himalayas",
      summary: "Spiritual Ganga ghats, Himalayan foothills, certified eco-ashrams, and white-water river trails.",
      tags: ["Yoga & Wellness", "River Rafting", "Plastic-Free Ghats"],
      crowdPercent: 52,
      quietWindow: "06:00 – 09:00 AM",
      hourlyCrowd: [24, 48, 65, 58, 76, 38],
      ecoScore: 4.7,
      ecoHighlight: "Zero single-use plastic ghat zones & solar hostels",
      bestSeason: "Sep – Nov, Feb – Apr",
      palette: ["#0f4c5c", "#1b7f79", "#e39d5c"],
      motif: "mountains-river",
      tierRates: {
        backpacker: { stay: 700, food: 550, transit: 350, activity: 500 },
        comfort: { stay: 2600, food: 1200, transit: 900, activity: 1100 },
        luxury: { stay: 7800, food: 2600, transit: 2200, activity: 2400 }
      },
      ecoInsights: [
        "Walk or rent an e-bicycle between Tapovan, Laxman Jhula, and Ram Jhula.",
        "Carry a refillable steel bottle—filtered water ATMs operate near Triveni Ghat.",
        "Choose certified low-impact rafting operators who run riverbank cleanups."
      ],
      days: [
        {
          title: "Ghats, Ashram Trails & Evening Aarti",
          morning: "Sunrise riverside meditation near Swarg Ashram and heritage walk across Ram Jhula.",
          afternoon: "Organic sattvic lunch in Tapovan followed by the Beatles Ashram (Chaurasi Kutia) mural trail.",
          evening: "Attend Parmarth Niketan Ganga Aarti from the quieter eastern steps.",
          crowdTip: "Arrive at Triveni/Parmarth steps 35 mins early to avoid walkway bottlenecks."
        },
        {
          title: "Himalayan Rapids & Waterfall Trek",
          morning: "Guided 16 km Shivpuri-to-Nim Beach rafting stretch with certified river guides.",
          afternoon: "Hike the shaded forest trail to Neer Garh Waterfall and enjoy local garhwali thali.",
          evening: "Sunset herbal tea overlooking the emerald Ganga bend at Lakshman Jhula.",
          crowdTip: "Start Neer Garh trek before 8:30 AM for peaceful plunge pools."
        },
        {
          title: "Kunjapuri Sunrise & Craft Village",
          morning: "Pre-dawn EV drive to Kunjapuri Devi Temple for panoramic snow-peak sunrise views.",
          afternoon: "Visit local handloom & Ayurvedic herb workshops in Muniki Reti.",
          evening: "Sound-healing or restorative yoga session by the river.",
          crowdTip: "Weekday mornings at Kunjapuri see 60% fewer vehicles than weekends."
        },
        {
          title: "Rajaji Buffer Forest & Slow Farewell",
          morning: "Early bird-watching safari along the Chilla range buffer of Rajaji National Park.",
          afternoon: "Riverside cafe journaling and eco-souvenir shopping (copperware & beeswax balms).",
          evening: "Depart via Haridwar electric shuttle or Dehradun Airport.",
          crowdTip: "Book the 6:30 AM forest gate entry for peak wildlife sightings and cool air."
        }
      ]
    },
    {
      id: "jaipur",
      name: "Jaipur",
      state: "Rajasthan",
      category: "heritage",
      categoryLabel: "Heritage",
      summary: "Pink City palaces, astronomical observatories, stepwells, and artisan block-printing clusters.",
      tags: ["UNESCO Heritage", "Stepwells", "Craft Trails"],
      crowdPercent: 74,
      quietWindow: "07:30 – 09:30 AM",
      hourlyCrowd: [30, 68, 84, 79, 72, 42],
      ecoScore: 4.3,
      ecoHighlight: "Jaipur Metro & heritage walk loops cut old-city congestion",
      bestSeason: "Oct – Mar",
      palette: ["#7f2f2b", "#d45b27", "#f2b880"],
      motif: "palace-arches",
      tierRates: {
        backpacker: { stay: 800, food: 600, transit: 400, activity: 550 },
        comfort: { stay: 3200, food: 1400, transit: 1000, activity: 1200 },
        luxury: { stay: 11500, food: 3400, transit: 2600, activity: 2800 }
      },
      ecoInsights: [
        "Use Jaipur Metro from Sindhi Camp/Civil Lines to Badi Chaupar to skip walled-city traffic.",
        "Support authentic Bagru & Sanganer natural-dye block printers directly.",
        "Combine Amber Fort with nearby Panna Meena Ka Kund on foot to reduce cab idling."
      ],
      days: [
        {
          title: "Amber Fort, Stepwells & Jal Mahal",
          morning: "Enter Amber Fort right at opening (8:00 AM) and walk down to Panna Meena Ka Kund stepwell.",
          afternoon: "Rajasthani thali lunch and visit Anokhi Museum of Hand Printing in Amber village.",
          evening: "Golden-hour stroll along Man Sagar Lake overlooking Jal Mahal.",
          crowdTip: "Enter Amber via Suraj Pol early; tour coaches peak between 10:30 AM and 2:00 PM."
        },
        {
          title: "Walled City Palaces & Jantar Mantar",
          morning: "Photograph Hawa Mahal at soft 7:30 AM light before Johari Bazaar opens, then City Palace.",
          afternoon: "Explore Jantar Mantar sundials and sip kulhad lassi in Bapu Bazaar lanes.",
          evening: "Sunset climb up Nahargarh Fort ramparts for sweeping Pink City lights.",
          crowdTip: "Metro to Badi Chaupar saves 35 minutes over autos during midday bazaar hours."
        },
        {
          title: "Sanganer Craft Clusters & Albert Hall",
          morning: "Hands-on natural indigo block-printing and handmade paper workshop in Sanganer.",
          afternoon: "Visit Jawahar Kala Kendra cultural center and enjoy slow Rajasthani spice tasting.",
          evening: "Illuminated exterior walk around Albert Hall Museum & Central Park.",
          crowdTip: "Central Park walking track is calmest after 5:30 PM with zero vehicular noise."
        },
        {
          title: "Galtaji Ridge & Local Bazaars",
          morning: "Morning trek up to Galtaji Sun Temple ridge overlooking the Aravalli hills.",
          afternoon: "Browse Tripolia Bazaar for lac bangles and blue pottery from GI-tagged studios.",
          evening: "Farewell rooftop dinner with folk music in C-Scheme.",
          crowdTip: "Composite ASI ticket covers 5 monuments and eliminates repeated ticket queues."
        }
      ]
    },
    {
      id: "munnar",
      name: "Munnar",
      state: "Kerala",
      category: "hills",
      categoryLabel: "Hills & Tea",
      summary: "Rolling Western Ghats tea estates, cloud forests, spice gardens, and Nilgiri tahr habitats.",
      tags: ["Tea Trails", "Biodiversity", "Cool Mist"],
      crowdPercent: 31,
      quietWindow: "06:30 – 10:00 AM",
      hourlyCrowd: [18, 32, 45, 38, 34, 20],
      ecoScore: 4.9,
      ecoHighlight: "Community-managed biodiversity trails & organic tea estates",
      bestSeason: "Sep – May",
      palette: ["#134e3a", "#1f7a5c", "#95d5b2"],
      motif: "tea-hills",
      tierRates: {
        backpacker: { stay: 850, food: 550, transit: 450, activity: 450 },
        comfort: { stay: 3100, food: 1250, transit: 1100, activity: 1000 },
        luxury: { stay: 9200, food: 2700, transit: 2400, activity: 2200 }
      },
      ecoInsights: [
        "Hire local forest-department trained naturalists for Meesapulimala or Lakshmi Hills.",
        "Buy single-origin orthodox tea directly from estate outlets to cut packaging waste.",
        "Stick to marked trails inside Eravikulam to protect endemic Nilgiri tahr grasslands."
      ],
      days: [
        {
          title: "Lakshmi Hills Ridge & Tea Museum",
          morning: "Guided ridge walk through mist-drenched Lakshmi Hills tea slopes.",
          afternoon: "Kerala sadya lunch and tea-processing tour at Lockhart or Tata Tea Museum.",
          evening: "Spice-garden walk (cardamom, black pepper, vanilla) near Chithirapuram.",
          crowdTip: "Lakshmi Hills ridge stays under 20% capacity before 9:30 AM."
        },
        {
          title: "Eravikulam Shola & Mattupetty Valley",
          morning: "Early shuttle inside Eravikulam National Park to spot Nilgiri tahr on the plateau.",
          afternoon: "Scenic drive past Mattupetty Dam and Kundala Lake eucalyptus groves.",
          evening: "Traditional Kathakali or Kalaripayattu cultural showcase in town.",
          crowdTip: "Book Eravikulam online passes in advance to skip the 9:30 AM counter queue."
        },
        {
          title: "Top Station Clouds & Vattavada Farms",
          morning: "Sunrise viewpoint at Top Station looking out over the Tamil Nadu plains.",
          afternoon: "Visit terraced organic vegetable & strawberry farms in quiet Vattavada village.",
          evening: "Bonfire dinner with Malabar parotta and slow-roasted pepper curry.",
          crowdTip: "Vattavada sees under a quarter of Munnar town's tourist footfall."
        },
        {
          title: "Attukad Waterfalls & Blossom Walk",
          morning: "Morning birding along Attukad Waterfall valley road.",
          afternoon: "Pack single-estate cardamom & honey before heading down toward Kochi/Aluva.",
          evening: "Scenic descent through Cheeyappara waterfall viewpoint.",
          crowdTip: "Depart before noon to enjoy clear visibility prior to afternoon hill mist."
        }
      ]
    },
    {
      id: "leh",
      name: "Leh",
      state: "Ladakh",
      category: "himalayas",
      categoryLabel: "Himalayas",
      summary: "High-altitude monasteries, glacial lakes, solar-heated mud homestays, and stark trans-Himalayan passes.",
      tags: ["High Altitude", "Solar Stays", "Monasteries"],
      crowdPercent: 38,
      quietWindow: "07:00 – 10:30 AM",
      hourlyCrowd: [20, 38, 49, 44, 39, 22],
      ecoScore: 4.8,
      ecoHighlight: "Passive-solar ladakhi homestays & glacier-water conservation",
      bestSeason: "May – Sep",
      palette: ["#1d3557", "#457b9d", "#e9c46a"],
      motif: "ladakh-peaks",
      tierRates: {
        backpacker: { stay: 1000, food: 650, transit: 900, activity: 550 },
        comfort: { stay: 3600, food: 1450, transit: 2100, activity: 1100 },
        luxury: { stay: 10800, food: 3100, transit: 3800, activity: 2400 }
      },
      ecoInsights: [
        "Spend Day 1 resting at 3,500m to acclimatize—stay hydrated and avoid single-use plastic bottles.",
        "Refill at Dzomsa water stations in Leh Main Market instead of buying bottled water.",
        "Stay in family-run solar homestays in Sham Valley or Nubra to keep tourism revenue local."
      ],
      days: [
        {
          title: "Acclimatization & Old Leh Heritage",
          morning: "Slow arrival, warm butter tea or ginger-lemon-honey, and mandatory high-altitude rest.",
          afternoon: "Gentle stroll through Leh Old Town mud-brick alleys and Central Asian Museum.",
          evening: "Sunset from Shanti Stupa overlooking the Indus valley ring of peaks.",
          crowdTip: "Take taxis only up to Shanti Stupa base or climb slowly on Day 1 evening."
        },
        {
          title: "Indus Valley Monasteries",
          morning: "Attend early morning prayer chants at Thiksey Monastery (6:30 AM).",
          afternoon: "Visit Hemis Monastery museum and solar-powered Druk White Lotus School.",
          evening: "Local Ladakhi skyu & thukpa dinner at a women-run cooperative kitchen.",
          crowdTip: "Thiksey dawn prayers are serene and virtually tour-bus free."
        },
        {
          title: "Khardung La & Nubra Sand Dunes",
          morning: "Cross Khardung La pass into green-and-silver Nubra Valley via shared EV/carpool.",
          afternoon: "Explore Diskit Monastery's Maitreya statue and Hunder river dunes.",
          evening: "Stargazing under Bortle-1 dark skies from an apricot-orchard homestay.",
          crowdTip: "Leave Leh by 7:00 AM to cross Khardung La before convoy traffic."
        },
        {
          title: "Pangong Tso & Changthang Reflections",
          morning: "Drive the Shyok river route to sapphire Pangong Lake.",
          afternoon: "Shoreline walk at Spangmik away from the central photo stands.",
          evening: "Return via Chang La or overnight in eco-tents with zero-waste protocols.",
          crowdTip: "Walk 1 km past the main parking zone along Pangong for total solitude."
        }
      ]
    },
    {
      id: "hampi",
      name: "Hampi",
      state: "Karnataka",
      category: "heritage",
      categoryLabel: "Heritage",
      summary: "Surreal boulder landscapes, 14th-century Vijayanagara stone temples, and serene Tungabhadra coracles.",
      tags: ["UNESCO Ruins", "Cycling Trails", "Boulders"],
      crowdPercent: 26,
      quietWindow: "06:00 – 09:30 AM",
      hourlyCrowd: [14, 28, 38, 30, 36, 18],
      ecoScore: 4.8,
      ecoHighlight: "Zero-emission bicycle & e-rickshaw heritage circuit",
      bestSeason: "Oct – Feb",
      palette: ["#6b3e26", "#c46d3b", "#e8b86d"],
      motif: "stone-ruins",
      tierRates: {
        backpacker: { stay: 700, food: 500, transit: 300, activity: 400 },
        comfort: { stay: 2500, food: 1100, transit: 700, activity: 850 },
        luxury: { stay: 7400, food: 2300, transit: 1800, activity: 1900 }
      },
      ecoInsights: [
        "Rent a geared bicycle or e-bike—Hampi's temple circuit spans just 8 km of flat lanes.",
        "Use battery-operated shuttles inside the Vittala Temple zone.",
        "Carry sun hats and refillable flasks; shade is sparse among granite boulders."
      ],
      days: [
        {
          title: "Virupaksha Core & Hemakuta Sunset",
          morning: "Explore Virupaksha Temple gopuram and historic Hampi Bazaar colonnade.",
          afternoon: "Ride past Krishna Temple, Lakshmi Narasimha monolith, and Badavilinga.",
          evening: "Climb Hemakuta Hill granite slabs for golden-hour views over temple spires.",
          crowdTip: "Hemakuta Hill offers sunset views comparable to Matanga with far fewer steps."
        },
        {
          title: "Vittala Stone Chariot & Royal Enclosure",
          morning: "Cycle along the Tungabhadra river path to Vittala Temple's musical pillars.",
          afternoon: "Visit Lotus Mahal, Elephant Stables, and Queen's Bath in the Royal Enclosure.",
          evening: "Traditional North Karnataka jolada rotti meal in Kamalapura.",
          crowdTip: "Vittala Temple opens at 8:30 AM—early visitors hear the stone echoes in quiet."
        },
        {
          title: "Anegundi Heritage Village & Coracles",
          morning: "Cross to Anegundi across the river and wander banana-fibre craft collectives.",
          afternoon: "Coracle float near Sanapur reservoir and boulder-cave exploration.",
          evening: "Climb Anjanadri or Matanga Hill for panoramic 360-degree dusk light.",
          crowdTip: "Anegundi side remains peaceful even on long weekends."
        },
        {
          title: "Daroji Bear Sanctuary & Departure",
          morning: "Visit nearby Daroji Sloth Bear Sanctuary watchtower in the dry scrub forest.",
          afternoon: "Slow South Indian filter coffee & museum stop before Hospet train station.",
          evening: "Board overnight eco-friendly sleeper train back toward Bengaluru/Hyderabad.",
          crowdTip: "Overnight trains from Hosapete Junction minimize intercity carbon footprint."
        }
      ]
    },
    {
      id: "varkala",
      name: "Varkala",
      state: "Kerala",
      category: "coast",
      categoryLabel: "Coast & Wildlife",
      summary: "Dramatic red laterite cliffs above the Arabian Sea, mindful surf schools, and quiet backwater mangroves.",
      tags: ["Cliff Beaches", "Ayurveda", "Mangrove Kayaks"],
      crowdPercent: 44,
      quietWindow: "06:00 – 09:00 AM",
      hourlyCrowd: [22, 39, 48, 42, 61, 35],
      ecoScore: 4.5,
      ecoHighlight: "Blue-flag beach cleanups & low-rise cliffside eco-cottages",
      bestSeason: "Oct – Mar",
      palette: ["#0c4a6e", "#0284c7", "#f59e0b"],
      motif: "coastal-cliffs",
      tierRates: {
        backpacker: { stay: 800, food: 600, transit: 350, activity: 500 },
        comfort: { stay: 2900, food: 1300, transit: 800, activity: 1050 },
        luxury: { stay: 8400, food: 2600, transit: 1900, activity: 2200 }
      },
      ecoInsights: [
        "Walk the 2 km North Cliff pedestrian promenade instead of hiring autos.",
        "Use reef-safe mineral sunscreen before surfing at Papanasam or Black Beach.",
        "Support local fishermen cooperatives running dawn mangrove kayak tours at Paravur."
      ],
      days: [
        {
          title: "North Cliff Walk & Surf Session",
          morning: "Beginner surf lesson at Papanasam Beach when waves are clean and uncrowded.",
          afternoon: "Fresh coastal seafood or vegan thali on the cliff and Ayurvedic oil massage.",
          evening: "Watch the sun dip into the Arabian Sea from Edava/Odayam quiet beach.",
          crowdTip: "Odayam Beach (1.5 km north) has 70% less footfall than main Papanasam."
        },
        {
          title: "Paravur Backwaters & Mangrove Kayaking",
          morning: "Sunrise kayak through calm Munroe/Paravur mangrove tunnels.",
          afternoon: "Visit golden Kappil Beach spit where backwaters meet the ocean.",
          evening: "Acoustic cliffside dinner and local toddy-shop-style appam & stew.",
          crowdTip: "Dawn kayak tours (6:30 AM) catch kingfishers before midday heat."
        },
        {
          title: "Anjengo Fort & Lighthouse Heritage",
          morning: "Cycle south to 17th-century Anchuthengu (Anjengo) Fort and lighthouse.",
          afternoon: "Explore Sivagiri Mutt hilltop gardens and relax in cliffside hammocks.",
          evening: "Catch an eco-conscious sunset yoga flow on the laterite bluff.",
          crowdTip: "Anjengo Fort sees minimal crowds and rich colonial coastal history."
        },
        {
          title: "Black Beach Morning & Rail Departure",
          morning: "Quiet walk on mineral-rich Black Sand Beach and cliffside cold-brew coffee.",
          afternoon: "Visit local handwoven coir craft shops near Varkala Sivagiri station.",
          evening: "Board coastal express train directly from Varkala station.",
          crowdTip: "Varkala railway station is just 10 mins by e-auto from the cliff."
        }
      ]
    },
    {
      id: "coorg",
      name: "Coorg",
      state: "Karnataka",
      category: "hills",
      categoryLabel: "Hills & Tea",
      summary: "Shade-grown Arabica coffee estates, misty Kodagu peaks, sacred groves, and heritage farmstays.",
      tags: ["Coffee Estates", "Farmstays", "Waterfalls"],
      crowdPercent: 46,
      quietWindow: "06:30 – 09:30 AM",
      hourlyCrowd: [19, 41, 56, 51, 45, 24],
      ecoScore: 4.6,
      ecoHighlight: "Bird-friendly shade coffee estates & rainwater harvesting stays",
      bestSeason: "Oct – Apr",
      palette: ["#1b4332", "#2d6a4f", "#d8a47f"],
      motif: "tea-hills",
      tierRates: {
        backpacker: { stay: 850, food: 550, transit: 450, activity: 450 },
        comfort: { stay: 3100, food: 1250, transit: 1050, activity: 950 },
        luxury: { stay: 9500, food: 2800, transit: 2300, activity: 2100 }
      },
      ecoInsights: [
        "Pick working coffee estates with native canopy trees—they shelter 200+ bird species.",
        "Avoid feeding wildlife along forest roads near Nagarhole and Dubare.",
        "Taste hyper-local Kodava bamboo-shoot curry and wild honey."
      ],
      days: [
        {
          title: "Estate Walk & Madikeri Heritage",
          morning: "Guided bean-to-cup walk through a shade-grown Arabica & pepper plantation.",
          afternoon: "Authentic Kodava lunch followed by Madikeri Fort & Omkareshwara Temple.",
          evening: "Misty valley sunset from Raja's Seat garden.",
          crowdTip: "Visit Raja's Seat at sunrise for mist-filled valleys and near-zero crowds."
        },
        {
          title: "Tadiandamol Peak & Waterfall Trail",
          morning: "Guided trek up Tadiandamol, Coorg's highest peak, through shola grasslands.",
          afternoon: "Cool off near Chelavara Waterfall and rest at a heritage ainmane homestay.",
          evening: "Coffee roasting demo and star-lit estate dinner.",
          crowdTip: "Start Tadiandamol trailhead by 7:15 AM to finish before afternoon clouds."
        },
        {
          title: "Bylakuppe & Cauvery Riverfront",
          morning: "Peaceful morning visit to Namdroling Monastery (Golden Temple) in Bylakuppe.",
          afternoon: "Kaveri Nisargadhama bamboo island nature walk.",
          evening: "Explore Madikeri spice market for cardamom, kokum, and roast coffee.",
          crowdTip: "Bylakuppe prayer hall is serene during 9:00 AM chanting."
        },
        {
          title: "Mandalpatti Ridge & Slow Return",
          morning: "Early jeep climb to Mandalpatti emerald ridge above Pushpagiri reserve.",
          afternoon: "Final filter-kaapi stop overlooking Abbey Falls valley.",
          evening: "Head toward Mysuru via eco-bus or carpool.",
          crowdTip: "Mandalpatti entry at 6:30 AM avoids weekend jeep queues."
        }
      ]
    },
    {
      id: "kaziranga",
      name: "Kaziranga",
      state: "Assam",
      category: "coast",
      categoryLabel: "Coast & Wildlife",
      summary: "Floodplain grasslands home to the Indian one-horned rhinoceros, Brahmaputra islets, and Assamese eco-lodges.",
      tags: ["Wildlife Safari", "UNESCO Park", "Community Eco-Lodges"],
      crowdPercent: 29,
      quietWindow: "06:00 – 09:00 AM",
      hourlyCrowd: [15, 34, 42, 26, 39, 16],
      ecoScore: 4.9,
      ecoHighlight: "Anti-poaching conservation tourism & zero-plastic park gates",
      bestSeason: "Nov – Apr",
      palette: ["#264653", "#2a9d8f", "#e9c46a"],
      motif: "wildlife-grassland",
      tierRates: {
        backpacker: { stay: 900, food: 550, transit: 600, activity: 950 },
        comfort: { stay: 3300, food: 1200, transit: 1300, activity: 1700 },
        luxury: { stay: 9800, food: 2600, transit: 2500, activity: 3100 }
      },
      ecoInsights: [
        "Split jeep safaris across Central (Kohora) and Western (Bagori) ranges to disperse vehicle density.",
        "Support Kaziranga Orchid Park & local Mising handloom weavers.",
        "Observe strict silence and 20 km/h speed limits near wildlife corridors."
      ],
      days: [
        {
          title: "Kohora Central Range & Orchid Park",
          morning: "Dawn jeep safari across Mihimukh tall elephant-grass wetlands.",
          afternoon: "Assamese Khar & Masor Tenga lunch, then Kaziranga Orchid & Biodiversity Park.",
          evening: "Bihu folk dance and community dinner at a bamboo eco-lodge.",
          crowdTip: "First jeep slot (7:00 AM) offers misty light and active rhino grazing."
        },
        {
          title: "Bagori Western Range & Tea Gardens",
          morning: "Western Range wetland trail known for swamp deer, wild buffalo, and rhinos.",
          afternoon: "Walk through nearby Hathikhuli organic tea estate.",
          evening: "Sunset birding along Panbari reserve forest edge.",
          crowdTip: "Bagori afternoon safari has fewer jeeps than Kohora."
        },
        {
          title: "Burapahar Hills & Brahmaputra",
          morning: "Hike the rugged Burapahar range trails for Hoolock gibbon calls.",
          afternoon: "Drive to Silghat river ghat to watch the mighty Brahmaputra river dolphins.",
          evening: "Visit Karbi and Mising village craft cooperatives.",
          crowdTip: "Burapahar is the quietest of Kaziranga's four zones (<20% occupancy)."
        },
        {
          title: "Agoratoli Birding & Departure",
          morning: "Eastern Range (Agoratoli) dawn birding for pelicans, eagles, and migratory waterfowl.",
          afternoon: "Pick up organic black rice and Assam orthodox tea before Guwahati transfer.",
          evening: "Scenic highway drive along green hills back to Guwahati.",
          crowdTip: "Agoratoli is a paradise for photographers wanting peaceful wetland frames."
        }
      ]
    }
  ];

  // ------------------------------------------------------------------------
  // 1b. Destination Weather Profiles & Reference Currency Rates
  // ------------------------------------------------------------------------
  const WEATHER_BY_ID = {
    rishikesh: {
      humidity: "54%",
      terrain: "Foothills • 372m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 11, maxC: 24, cond: "Crisp & Sunny", note: "Clear Himalayan mornings, cool riverside nights; pack a light fleece." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 21, maxC: 35, cond: "Warm Valley Breeze", note: "Ideal for white-water rafting; carry breathable cottons & sun protection." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 23, maxC: 31, cond: "Lush & Rainy", note: "Rafting closes seasonally; focus on yoga ashrams and cafe retreats." }
      }
    },
    jaipur: {
      humidity: "38%",
      terrain: "Semi-Arid • 431m",
      seasons: {
        peak: { label: "Peak (Nov–Feb)", minC: 10, maxC: 25, cond: "Pleasant Sunshine", note: "Prime fort-walking weather with cool desert evenings." },
        shoulder: { label: "Shoulder (Mar, Oct)", minC: 19, maxC: 34, cond: "Dry & Warm", note: "Visit Amber & Nahargarh before 9:30 AM to beat midday sun." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 25, maxC: 34, cond: "Light Showers", note: "Aravalli hills turn green around Amber; great off-peak hotel rates." }
      }
    },
    munnar: {
      humidity: "74%",
      terrain: "Tea Hills • 1,532m",
      seasons: {
        peak: { label: "Peak (Dec–Feb)", minC: 9, maxC: 21, cond: "Misty & Crisp", note: "Frosty mornings on Top Station; bring a warm jacket." },
        shoulder: { label: "Shoulder (Mar–May, Sep–Nov)", minC: 14, maxC: 25, cond: "Clear Shola Skies", note: "Best visibility for Lakshmi Hills treks and Nilgiri tahr spotting." },
        monsoon: { label: "Monsoon (Jun–Aug)", minC: 15, maxC: 21, cond: "Heavy Mist & Rain", note: "Dramatic waterfalls and zero crowds; pack waterproof shoes." }
      }
    },
    leh: {
      humidity: "28%",
      terrain: "High Altitude • 3,524m",
      seasons: {
        peak: { label: "Peak (Jun–Aug)", minC: 8, maxC: 24, cond: "Bright Alpine Sun", note: "All mountain passes open; strong UV—use SPF 50+ and hydrate." },
        shoulder: { label: "Shoulder (May, Sep)", minC: 2, maxC: 17, cond: "Crisp & Quiet", note: "Golden poplar trees in September and far fewer vehicles at Pangong." },
        monsoon: { label: "Winter (Oct–Apr)", minC: -14, maxC: 4, cond: "Sub-Zero Snow", note: "High passes close; winter Chadar/frozen-river specialists only." }
      }
    },
    hampi: {
      humidity: "44%",
      terrain: "Boulder Plateau • 467m",
      seasons: {
        peak: { label: "Peak (Nov–Feb)", minC: 16, maxC: 29, cond: "Warm & Breezy", note: "Best season for all-day cycling across Vittala and Anegundi." },
        shoulder: { label: "Shoulder (Sep–Oct, Mar)", minC: 21, maxC: 35, cond: "Sunny Plateau", note: "Start temple climbs at 6:30 AM and rest indoors 1–3 PM." },
        monsoon: { label: "Monsoon (Jul–Aug)", minC: 22, maxC: 31, cond: "Passing Showers", note: "Tungabhadra flows full and granite boulders glow at sunset." }
      }
    },
    varkala: {
      humidity: "78%",
      terrain: "Coastal Cliff • 46m",
      seasons: {
        peak: { label: "Peak (Nov–Feb)", minC: 23, maxC: 31, cond: "Tropical Breeze", note: "Calm Arabian Sea swells ideal for beginner surfing & cliff walks." },
        shoulder: { label: "Shoulder (Mar–May, Oct)", minC: 25, maxC: 33, cond: "Warm & Humid", note: "Sunrise mangrove kayaking stays cool; stay hydrated." },
        monsoon: { label: "Monsoon (Jun–Sep)", minC: 24, maxC: 29, cond: "Coastal Showers", note: "Peak Ayurveda rejuvenation season with quiet cliffside cottages." }
      }
    },
    coorg: {
      humidity: "72%",
      terrain: "Coffee Highlands • 1,150m",
      seasons: {
        peak: { label: "Peak (Oct–Feb)", minC: 13, maxC: 25, cond: "Cool & Fragrant", note: "Coffee harvest season; clear sunrise views from Mandalpatti." },
        shoulder: { label: "Shoulder (Mar–May)", minC: 18, maxC: 29, cond: "Warm Mornings", note: "Shade-grown estates stay 4–5°C cooler than nearby plains." },
        monsoon: { label: "Monsoon (Jun–Sep)", minC: 17, maxC: 23, cond: "Rainforest Mist", note: "Roaring Abbey & Chelavara falls; ideal for slow estate stays." }
      }
    },
    kaziranga: {
      humidity: "76%",
      terrain: "Brahmaputra Plain • 78m",
      seasons: {
        peak: { label: "Peak (Nov–Feb)", minC: 10, maxC: 24, cond: "Morning Fog & Sun", note: "Misty dawn safaris and high migratory bird counts in Agoratoli." },
        shoulder: { label: "Shoulder (Mar–Apr)", minC: 17, maxC: 30, cond: "Warm Grasslands", note: "Short burnt grass makes rhino sightings effortless." },
        monsoon: { label: "Monsoon (May–Oct)", minC: 24, maxC: 32, cond: "Park Closed (Floods)", note: "Core safari ranges close seasonally for Brahmaputra flood cycle." }
      }
    }
  };

  const CURRENCY_RATES = {
    USD: { symbol: "$", rate: 0.0118, name: "US Dollar" },
    EUR: { symbol: "€", rate: 0.0109, name: "Euro" },
    GBP: { symbol: "£", rate: 0.0093, name: "British Pound" },
    JPY: { symbol: "¥", rate: 1.79, name: "Japanese Yen" },
    AUD: { symbol: "A$", rate: 0.0182, name: "Australian Dollar" }
  };

  const STORAGE_KEYS = {
    theme: "yatrapulse-theme",
    favorites: "yatrapulse-favorites",
    itineraries: "yatrapulse-itineraries"
  };

  // ------------------------------------------------------------------------
  // 2. State & DOM References
  // ------------------------------------------------------------------------
  const state = {
    searchQuery: "",
    category: "all",
    crowdFilter: "all",
    sortBy: "recommended",
    theme: "light",
    favorites: [],
    savedItineraries: [],
    drawerTab: "all",
    tempUnit: "C",
    modalCurrency: "USD"
  };

  const els = {
    html: document.documentElement,
    themeToggle: document.getElementById("theme-toggle"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    mobileDrawer: document.getElementById("mobile-drawer"),
    heroSearchForm: document.getElementById("hero-search-form"),
    heroSearchInput: document.getElementById("hero-search-input"),
    clearSearchBtn: document.getElementById("clear-search-btn"),
    quickChips: document.querySelectorAll("[data-quick-search]"),
    refreshCrowdBtn: document.getElementById("refresh-crowd-btn"),
    metricLowCrowd: document.getElementById("metric-low-crowd"),
    metricLastSync: document.getElementById("metric-last-sync"),
    telemetryTip: document.getElementById("telemetry-tip"),
    categoryPills: document.querySelectorAll(".filter-pill"),
    crowdFilter: document.getElementById("crowd-filter"),
    sortSelect: document.getElementById("sort-select"),
    resultsCount: document.getElementById("results-count"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    destinationsGrid: document.getElementById("destinations-grid"),
    emptyState: document.getElementById("empty-state"),

    // Calculator
    calcForm: document.getElementById("trip-calculator-form"),
    calcDest: document.getElementById("calc-destination"),
    calcDays: document.getElementById("calc-days"),
    daysDisplay: document.getElementById("days-display"),
    calcTravelers: document.getElementById("calc-travelers"),
    travelersDisplay: document.getElementById("travelers-display"),
    tierRadios: document.querySelectorAll('input[name="budgetTier"]'),
    prefEcoTransit: document.getElementById("pref-eco-transit"),
    prefOffpeak: document.getElementById("pref-offpeak"),
    summaryDestTag: document.getElementById("summary-dest-tag"),
    totalBudgetDisplay: document.getElementById("total-budget-display"),
    perPersonDisplay: document.getElementById("per-person-display"),
    ecoImpactText: document.getElementById("eco-impact-text"),
    costStackedBar: document.getElementById("cost-stacked-bar"),
    breakdownGrid: document.getElementById("breakdown-grid"),
    calcCrowdNote: document.getElementById("calc-crowd-note"),
    itineraryCountBadge: document.getElementById("itinerary-count-badge"),
    itineraryList: document.getElementById("itinerary-list"),
    copyItineraryBtn: document.getElementById("copy-itinerary-btn"),
    printItineraryBtn: document.getElementById("print-itinerary-btn"),
    saveItineraryBtn: document.getElementById("save-itinerary-btn"),

    // Saved Trips Drawer
    savedTripsBtn: document.getElementById("saved-trips-btn"),
    mobileSavedTripsBtn: document.getElementById("mobile-saved-trips-btn"),
    savedCountBadge: document.getElementById("saved-count-badge"),
    mobileSavedCount: document.getElementById("mobile-saved-count"),
    savedDrawerBackdrop: document.getElementById("saved-trips-drawer"),
    savedDrawerClose: document.getElementById("saved-drawer-close"),
    savedDrawerTabs: document.querySelectorAll("[data-drawer-tab]"),
    tabCountAll: document.getElementById("tab-count-all"),
    tabCountFavorites: document.getElementById("tab-count-favorites"),
    tabCountItineraries: document.getElementById("tab-count-itineraries"),
    savedDrawerBody: document.getElementById("saved-drawer-body"),
    clearSavedBtn: document.getElementById("clear-saved-btn"),

    // Modal & Toast
    modalBackdrop: document.getElementById("insight-modal"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalBody: document.getElementById("modal-body"),
    toast: document.getElementById("toast")
  };

  let lastGeneratedPlanText = "";
  let currentCalculatedPlan = null;
  let toastTimeout = null;

  // ------------------------------------------------------------------------
  // 3. Formatting & Utility Helpers
  // ------------------------------------------------------------------------
  const inrFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  });

  function formatINR(amount) {
    return inrFormatter.format(Math.round(amount));
  }

  function getCrowdMeta(percent) {
    if (percent <= 40) {
      return { level: "low", label: "Low Crowd", className: "badge-low", dotColor: "#34d399" };
    }
    if (percent <= 70) {
      return { level: "moderate", label: "Moderate", className: "badge-mod", dotColor: "#fbbf24" };
    }
    return { level: "high", label: "High Crowd", className: "badge-high", dotColor: "#f87171" };
  }

  const ECO_LEAF_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>`;
  const HEART_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;

  function getMinDailyCost(dest) {
    const b = dest.tierRates.backpacker;
    return b.stay + b.food + b.transit + b.activity;
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      els.toast.hidden = true;
    }, 2800);
  }

  // Bespoke vector illustration per destination (zero external broken-image risk)
  function buildScenicSvg(dest) {
    const [c1, c2, c3] = dest.palette;
    const gradId = `grad-${dest.id}`;
    let foreground = "";

    switch (dest.motif) {
      case "mountains-river":
        foreground = `
          <path d="M0 132 L68 62 L132 108 L215 44 L298 102 L360 66 L400 132 Z" fill="${c2}" opacity="0.72"/>
          <path d="M0 144 L95 82 L180 124 L268 72 L400 136 L400 170 L0 170 Z" fill="${c1}" opacity="0.88"/>
          <path d="M160 170 C182 146, 215 138, 250 128 C210 145, 222 158, 245 170 Z" fill="#e0fbfc" opacity="0.65"/>
        `;
        break;
      case "palace-arches":
        foreground = `
          <path d="M0 138 L400 138 L400 170 L0 170 Z" fill="${c1}" opacity="0.9"/>
          <path d="M55 138 L55 88 L85 68 L115 88 L115 138 Z" fill="${c2}"/>
          <path d="M135 138 L135 66 Q200 28 265 66 L265 138 Z" fill="${c2}" opacity="0.92"/>
          <path d="M285 138 L285 88 L315 68 L345 88 L345 138 Z" fill="${c2}"/>
          <path d="M168 138 L168 106 Q200 84 232 106 L232 138 Z" fill="${c3}" opacity="0.72"/>
          <circle cx="200" cy="50" r="6" fill="${c3}"/>
        `;
        break;
      case "tea-hills":
        foreground = `
          <path d="M0 112 Q95 72 195 108 T400 94 L400 170 L0 170 Z" fill="${c2}" opacity="0.78"/>
          <path d="M0 132 Q125 95 245 128 T400 118 L400 170 L0 170 Z" fill="${c1}" opacity="0.92"/>
          <path d="M0 152 Q110 130 220 152 T400 146" stroke="${c3}" stroke-width="2" fill="none" opacity="0.55"/>
        `;
        break;
      case "ladakh-peaks":
        foreground = `
          <path d="M0 128 L75 56 L152 104 L238 38 L322 98 L400 58 L400 170 L0 170 Z" fill="${c2}" opacity="0.8"/>
          <path d="M196 58 L238 38 L272 64 L245 59 L232 72 Z" fill="#ffffff" opacity="0.78"/>
          <path d="M0 138 L400 138 L400 170 L0 170 Z" fill="${c1}" opacity="0.88"/>
          <rect x="82" y="102" width="46" height="36" rx="2" fill="#f8f9fa" opacity="0.9"/>
          <rect x="92" y="92" width="26" height="12" fill="#c1121f" opacity="0.85"/>
        `;
        break;
      case "stone-ruins":
        foreground = `
          <ellipse cx="78" cy="128" rx="44" ry="26" fill="${c2}" opacity="0.82"/>
          <ellipse cx="320" cy="122" rx="52" ry="30" fill="${c2}" opacity="0.75"/>
          <path d="M150 144 L165 88 L235 88 L250 144 Z" fill="${c1}"/>
          <path d="M174 88 L184 62 L216 62 L226 88 Z" fill="${c3}" opacity="0.9"/>
          <rect x="0" y="142" width="400" height="28" fill="${c1}" opacity="0.94"/>
        `;
        break;
      case "coastal-cliffs":
        foreground = `
          <path d="M0 132 L400 132 L400 170 L0 170 Z" fill="${c2}" opacity="0.86"/>
          <path d="M0 84 L138 96 L186 136 L0 136 Z" fill="#a84324" opacity="0.92"/>
          <path d="M0 148 Q70 140 140 148 T280 148 T400 148" stroke="#e0f2fe" stroke-width="2.5" fill="none" opacity="0.7"/>
        `;
        break;
      default:
        foreground = `
          <path d="M0 126 Q105 90 210 120 T400 112 L400 170 L0 170 Z" fill="${c2}" opacity="0.8"/>
          <path d="M0 142 L400 142 L400 170 L0 170 Z" fill="${c1}" opacity="0.92"/>
          <circle cx="110" cy="124" r="14" fill="${c1}"/>
          <circle cx="132" cy="120" r="18" fill="${c1}"/>
          <circle cx="156" cy="126" r="12" fill="${c1}"/>
        `;
    }

    return `
      <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${c1}" />
            <stop offset="55%" stop-color="${c2}" />
            <stop offset="100%" stop-color="${c3}" />
          </linearGradient>
        </defs>
        <rect width="400" height="170" fill="url(#${gradId})" />
        <circle cx="322" cy="46" r="24" fill="${c3}" opacity="0.75" />
        ${foreground}
      </svg>
    `;
  }

  // ------------------------------------------------------------------------
  // 4. Theme Toggle & Mobile Navigation
  // ------------------------------------------------------------------------
  function initTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(savedTheme || (prefersDark ? "dark" : "light"));
  }

  function applyTheme(theme) {
    state.theme = theme;
    els.html.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    els.themeToggle.setAttribute("aria-pressed", String(isDark));
    els.themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }

  // ------------------------------------------------------------------------
  // 4b. Saved Favorites & Itineraries (localStorage + Drawer)
  // ------------------------------------------------------------------------
  function safeReadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function loadSavedData() {
    const validIds = new Set(DESTINATIONS.map((d) => d.id));
    state.favorites = safeReadStorage(STORAGE_KEYS.favorites, []).filter((id) => validIds.has(id));
    state.savedItineraries = safeReadStorage(STORAGE_KEYS.itineraries, []).filter(
      (item) => item && typeof item.id === "string" && validIds.has(item.destId)
    );
    updateSavedCountBadges();
  }

  function persistFavorites() {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(state.favorites));
    updateSavedCountBadges();
  }

  function persistItineraries() {
    localStorage.setItem(STORAGE_KEYS.itineraries, JSON.stringify(state.savedItineraries));
    updateSavedCountBadges();
  }

  function updateSavedCountBadges() {
    const favCount = state.favorites.length;
    const tripCount = state.savedItineraries.length;
    const total = favCount + tripCount;

    els.savedCountBadge.textContent = String(total);
    els.mobileSavedCount.textContent = String(total);
    els.tabCountAll.textContent = String(total);
    els.tabCountFavorites.textContent = String(favCount);
    els.tabCountItineraries.textContent = String(tripCount);
    els.clearSavedBtn.hidden = total === 0;
  }

  function isFavorite(destId) {
    return state.favorites.includes(destId);
  }

  function toggleFavorite(destId) {
    const dest = DESTINATIONS.find((d) => d.id === destId);
    if (!dest) return;

    if (isFavorite(destId)) {
      state.favorites = state.favorites.filter((id) => id !== destId);
      showToast(`Removed ${dest.name} from My Saved Trips.`);
    } else {
      state.favorites = [destId, ...state.favorites];
      showToast(`Saved ${dest.name} to favorites!`);
    }

    persistFavorites();
    renderDestinations();
    if (!els.savedDrawerBackdrop.hidden) {
      renderSavedDrawer();
    }
  }

  function saveCurrentItinerary() {
    if (!currentCalculatedPlan) return;

    const duplicate = state.savedItineraries.find(
      (t) =>
        t.destId === currentCalculatedPlan.destId &&
        t.days === currentCalculatedPlan.days &&
        t.travelers === currentCalculatedPlan.travelers &&
        t.tier === currentCalculatedPlan.tier &&
        t.useEcoTransit === currentCalculatedPlan.useEcoTransit &&
        t.useOffpeak === currentCalculatedPlan.useOffpeak
    );

    if (duplicate) {
      showToast(`${currentCalculatedPlan.destName} (${currentCalculatedPlan.days}d) is already in My Saved Trips.`);
      openSavedDrawer("itineraries");
      return;
    }

    const entry = {
      ...currentCalculatedPlan,
      id: `trip-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      savedAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short" })
    };

    state.savedItineraries = [entry, ...state.savedItineraries];
    persistItineraries();
    if (!els.savedDrawerBackdrop.hidden) {
      renderSavedDrawer();
    }
    showToast(`Saved ${entry.destName} (${entry.days} Days) to My Saved Trips!`);
  }

  function loadSavedItinerary(tripId) {
    const trip = state.savedItineraries.find((t) => t.id === tripId);
    if (!trip) return;

    els.calcDest.value = trip.destId;
    els.calcDays.value = String(trip.days);
    els.calcTravelers.value = String(trip.travelers);
    const tierRadio = document.querySelector(`input[name="budgetTier"][value="${trip.tier}"]`);
    if (tierRadio) tierRadio.checked = true;
    els.prefEcoTransit.checked = Boolean(trip.useEcoTransit);
    els.prefOffpeak.checked = Boolean(trip.useOffpeak);

    updateCalculatorOutput();
    closeSavedDrawer();
    document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
    showToast(`Loaded ${trip.destName} (${trip.days} Days) into planner.`);
  }

  function deleteSavedItinerary(tripId) {
    state.savedItineraries = state.savedItineraries.filter((t) => t.id !== tripId);
    persistItineraries();
    renderSavedDrawer();
    showToast("Removed saved itinerary.");
  }

  function clearAllSaved() {
    state.favorites = [];
    state.savedItineraries = [];
    persistFavorites();
    persistItineraries();
    renderDestinations();
    renderSavedDrawer();
    showToast("Cleared all saved destinations and itineraries.");
  }

  function renderSavedDrawer() {
    const showFavorites = state.drawerTab === "all" || state.drawerTab === "favorites";
    const showItineraries = state.drawerTab === "all" || state.drawerTab === "itineraries";
    const favDestinations = state.favorites
      .map((id) => DESTINATIONS.find((d) => d.id === id))
      .filter(Boolean);

    const blocks = [];

    if (showFavorites) {
      const favMarkup = favDestinations.length
        ? `<div class="saved-list">
            ${favDestinations
              .map((dest) => {
                const crowd = getCrowdMeta(dest.crowdPercent);
                return `
                  <article class="saved-item-card">
                    <div class="saved-item-top">
                      <div>
                        <strong>${dest.name}, ${dest.state}</strong>
                        <p class="saved-item-meta">${crowd.label} (${dest.crowdPercent}%) &bull; Eco ${dest.ecoScore.toFixed(1)}/5</p>
                      </div>
                      <span class="saved-item-price">From ${formatINR(getMinDailyCost(dest))}/d</span>
                    </div>
                    <div class="saved-item-actions">
                      <button type="button" class="btn btn-primary btn-sm" data-drawer-plan="${dest.id}">Plan Trip</button>
                      <button type="button" class="btn btn-secondary btn-sm" data-drawer-insight="${dest.id}">Insights</button>
                      <button type="button" class="btn btn-secondary btn-sm" data-drawer-unfav="${dest.id}">Remove</button>
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>`
        : `<div class="saved-empty">No favorite destinations yet. Tap the heart icon on any destination card to save it here.</div>`;

      blocks.push(`<section><h3 class="saved-section-title">Favorite Destinations (${favDestinations.length})</h3>${favMarkup}</section>`);
    }

    if (showItineraries) {
      const tripMarkup = state.savedItineraries.length
        ? `<div class="saved-list">
            ${state.savedItineraries
              .map(
                (trip) => `
                  <article class="saved-item-card">
                    <div class="saved-item-top">
                      <div>
                        <strong>${trip.destName} &bull; ${trip.days} Days</strong>
                        <p class="saved-item-meta">${trip.travelers} ${trip.travelers === 1 ? "Guest" : "Guests"} &bull; ${trip.tierLabel} &bull; Saved ${trip.savedAt}</p>
                      </div>
                      <span class="saved-item-price">${formatINR(trip.grandTotal)}</span>
                    </div>
                    <div class="saved-item-actions">
                      <button type="button" class="btn btn-primary btn-sm" data-load-trip="${trip.id}">Load in Calculator</button>
                      <button type="button" class="btn btn-secondary btn-sm" data-delete-trip="${trip.id}">Delete</button>
                    </div>
                  </article>
                `
              )
              .join("")}
          </div>`
        : `<div class="saved-empty">No saved itineraries yet. Configure a trip in the INR Calculator and click <strong>Save Trip</strong>.</div>`;

      blocks.push(`<section><h3 class="saved-section-title">Saved Itineraries (${state.savedItineraries.length})</h3>${tripMarkup}</section>`);
    }

    els.savedDrawerBody.innerHTML = blocks.join("");
  }

  function openSavedDrawer(tab) {
    if (tab) {
      state.drawerTab = tab;
      els.savedDrawerTabs.forEach((btn) => {
        const isMatch = btn.dataset.drawerTab === tab;
        btn.classList.toggle("active", isMatch);
        btn.setAttribute("aria-selected", String(isMatch));
      });
    }
    renderSavedDrawer();
    els.savedDrawerBackdrop.hidden = false;
    els.savedTripsBtn.setAttribute("aria-expanded", "true");
    els.savedDrawerClose.focus();
  }

  function closeSavedDrawer() {
    els.savedDrawerBackdrop.hidden = true;
    els.savedTripsBtn.setAttribute("aria-expanded", "false");
  }

  function setMobileMenu(open) {
    els.mobileDrawer.hidden = !open;
    els.mobileMenuBtn.setAttribute("aria-expanded", String(open));
    els.mobileMenuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }

  // ------------------------------------------------------------------------
  // 5. Destination Filtering, Telemetry & Rendering
  // ------------------------------------------------------------------------
  function getFilteredDestinations() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = DESTINATIONS.filter((dest) => {
      if (state.category !== "all" && dest.category !== state.category) {
        return false;
      }

      const crowdMeta = getCrowdMeta(dest.crowdPercent);
      if (state.crowdFilter !== "all" && crowdMeta.level !== state.crowdFilter) {
        return false;
      }

      if (query) {
        const haystack = [
          dest.name,
          dest.state,
          dest.categoryLabel,
          dest.summary,
          dest.ecoHighlight,
          ...dest.tags
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }

      return true;
    });

    const sorted = [...filtered];
    switch (state.sortBy) {
      case "eco-desc":
        sorted.sort((a, b) => b.ecoScore - a.ecoScore);
        break;
      case "crowd-asc":
        sorted.sort((a, b) => a.crowdPercent - b.crowdPercent);
        break;
      case "budget-asc":
        sorted.sort((a, b) => getMinDailyCost(a) - getMinDailyCost(b));
        break;
      default:
        // Smart Pick: rewards high ecoScore + lower crowd
        sorted.sort((a, b) => (b.ecoScore * 20 - b.crowdPercent) - (a.ecoScore * 20 - a.crowdPercent));
    }

    return sorted;
  }

  function updateTelemetrySummary() {
    const lowCrowdPlaces = DESTINATIONS.filter((d) => d.crowdPercent <= 40);
    els.metricLowCrowd.textContent = String(lowCrowdPlaces.length);

    if (lowCrowdPlaces.length > 0) {
      const topQuiet = [...lowCrowdPlaces].sort((a, b) => a.crowdPercent - b.crowdPercent).slice(0, 2);
      els.telemetryTip.textContent = `${topQuiet.map((d) => d.name).join(" & ")} currently report ≤${Math.max(...topQuiet.map((d) => d.crowdPercent))}% occupancy — ideal for peaceful travel.`;
    } else {
      els.telemetryTip.textContent = "All tracked hubs are moderately busy—try early morning windows before 9:00 AM.";
    }
  }

  function renderDestinations() {
    const items = getFilteredDestinations();
    const hasActiveFilters =
      state.searchQuery.trim() !== "" ||
      state.category !== "all" ||
      state.crowdFilter !== "all" ||
      state.sortBy !== "recommended";

    els.resetFiltersBtn.hidden = !hasActiveFilters;
    els.resultsCount.textContent = `Showing ${items.length} of ${DESTINATIONS.length} smart destinations`;

    if (items.length === 0) {
      els.destinationsGrid.innerHTML = "";
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.destinationsGrid.innerHTML = items
      .map((dest) => {
        const crowd = getCrowdMeta(dest.crowdPercent);
        const minDaily = getMinDailyCost(dest);
        const favorited = isFavorite(dest.id);

        return `
          <article class="dest-card" data-id="${dest.id}">
            <div class="dest-visual">
              ${buildScenicSvg(dest)}
              <div class="dest-badges-top">
                <span class="badge badge-live" title="Simulated real-time crowd occupancy">
                  <span class="badge-dot" style="background:${crowd.dotColor}"></span>
                  ${crowd.label} &bull; ${dest.crowdPercent}%
                </span>
                <span class="badge badge-eco" title="Sustainability score out of 5">
                  ${ECO_LEAF_SVG} Eco ${dest.ecoScore.toFixed(1)}/5
                </span>
              </div>
              <span class="dest-state-chip">${dest.state} &bull; ${dest.categoryLabel}</span>
              <button
                type="button"
                class="fav-toggle-btn"
                data-fav-dest="${dest.id}"
                aria-pressed="${favorited}"
                aria-label="${favorited ? `Remove ${dest.name} from favorites` : `Save ${dest.name} to favorites`}"
                title="${favorited ? "Saved in My Saved Trips" : "Save to My Saved Trips"}"
              >
                ${HEART_SVG}
              </button>
            </div>

            <div class="dest-body">
              <div class="dest-title-row">
                <h3>${dest.name}</h3>
                <span class="dest-price">From ${formatINR(minDaily)}/day</span>
              </div>

              <p class="dest-summary">${dest.summary}</p>

              <div class="dest-crowd-row">
                <span>Quiet window: <strong>${dest.quietWindow}</strong></span>
                <span class="badge ${crowd.className}">${dest.bestSeason}</span>
              </div>

              <p class="dest-eco-note">${dest.ecoHighlight}</p>

              <div class="dest-tags">
                ${dest.tags.map((tag) => `<span class="dest-tag">${tag}</span>`).join("")}
              </div>

              <div class="dest-actions">
                <button type="button" class="btn btn-primary btn-sm" data-plan-dest="${dest.id}">Plan Trip (&#8377;)</button>
                <button type="button" class="btn btn-secondary btn-sm" data-insight-dest="${dest.id}">View Smart Insights</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function simulateLiveCrowdFeed() {
    els.refreshCrowdBtn.classList.add("spinning");
    setTimeout(() => els.refreshCrowdBtn.classList.remove("spinning"), 600);

    DESTINATIONS.forEach((dest) => {
      const delta = Math.floor(Math.random() * 11) - 5; // -5% to +5%
      dest.crowdPercent = Math.min(92, Math.max(15, dest.crowdPercent + delta));
    });

    const now = new Date();
    const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    els.metricLastSync.textContent = timeStr;

    updateTelemetrySummary();
    renderDestinations();
    updateCalculatorOutput();
    showToast("Live crowd telemetry synced across all 8 destinations.");
  }

  function resetAllFilters() {
    state.searchQuery = "";
    state.category = "all";
    state.crowdFilter = "all";
    state.sortBy = "recommended";

    els.heroSearchInput.value = "";
    els.clearSearchBtn.hidden = true;
    els.crowdFilter.value = "all";
    els.sortSelect.value = "recommended";
    els.categoryPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.category === "all");
    });

    renderDestinations();
  }

  // ------------------------------------------------------------------------
  // 6. Interactive INR Trip & Budget Calculator + Itinerary Generator
  // ------------------------------------------------------------------------
  function populateCalculatorDestinations() {
    els.calcDest.innerHTML = DESTINATIONS.map(
      (dest) => `<option value="${dest.id}">${dest.name}, ${dest.state} (Eco ${dest.ecoScore}/5)</option>`
    ).join("");
    els.calcDest.value = "jaipur";
  }

  function getSelectedTier() {
    const checked = document.querySelector('input[name="budgetTier"]:checked');
    return checked ? checked.value : "comfort";
  }

  function buildDayPlan(dest, dayIndex, totalDays, tier, useEcoTransit, useOffpeak) {
    const isExtended = dayIndex >= dest.days.length;
    const extendedPool = [
      {
        title: `Offbeat ${dest.name} Villages & Artisan Trail`,
        morning: `Morning cycle or electric shuttle to quiet neighboring hamlets outside ${dest.name}'s main hub.`,
        afternoon: `Interactive local craft & culinary studio visit supporting community-run cooperatives.`,
        evening: `Unwind at a low-footfall sunset ridge away from commercial viewpoints.`,
        crowdTip: `Surrounding rural circuits typically see under 25% of central town footfall.`
      },
      {
        title: `Slow Nature Reserve & Wellness Loop`,
        morning: `Guided dawn biodiversity walk with a local naturalist along lesser-known buffer trails.`,
        afternoon: `Farm-to-table regional lunch and unhurried afternoon reading/rest at your stay.`,
        evening: `Stargazing or cultural storytelling evening hosted by local residents.`,
        crowdTip: `Dawn nature trails between 6:15–8:30 AM offer maximum wildlife and stillness.`
      },
      {
        title: `Hidden Heritage & Scenic Backroads`,
        morning: `Explore lesser-visited heritage shrines, stepwells, or valley lookouts around ${dest.state}.`,
        afternoon: `Slow lunch tasting regional seasonal produce and zero-waste eco-cafe treats.`,
        evening: `Evening bazaar stroll to pick up GI-tagged local crafts before packing.`,
        crowdTip: `Backroad circuits stay fluid even during peak holiday afternoons.`
      }
    ];

    const template = isExtended
      ? extendedPool[(dayIndex - dest.days.length) % extendedPool.length]
      : dest.days[dayIndex];

    let title = template.title;
    if (dayIndex === 0) {
      title = `Arrival & ${template.title}`;
    } else if (dayIndex === totalDays - 1) {
      title = `${template.title} & Departure`;
    }

    const tierFoodNote =
      tier === "backpacker"
        ? "local street eateries & community dhabas"
        : tier === "luxury"
          ? "curated heritage courtyard dining"
          : "regional boutique cafes & slow-food kitchens";

    const transitNote = useEcoTransit
      ? "Use shared EVs, metro, or cycles where available."
      : "Point-to-point cab/auto transfers included.";

    const afternoon = isExtended
      ? `${template.afternoon} Dining highlight: ${tierFoodNote}.`
      : template.afternoon;

    const tip = useOffpeak
      ? `Beat-the-Crowd Tip: ${template.crowdTip} ${transitNote}`
      : `Smart Tip: ${transitNote}`;

    return {
      dayNumber: dayIndex + 1,
      title,
      morning: template.morning,
      afternoon,
      evening: template.evening,
      tip
    };
  }

  function updateCalculatorOutput() {
    const destId = els.calcDest.value;
    const dest = DESTINATIONS.find((d) => d.id === destId) || DESTINATIONS[0];
    const days = Number(els.calcDays.value);
    const travelers = Number(els.calcTravelers.value);
    const tier = getSelectedTier();
    const useEcoTransit = els.prefEcoTransit.checked;
    const useOffpeak = els.prefOffpeak.checked;

    els.daysDisplay.textContent = `${days} ${days === 1 ? "Day" : "Days"}`;
    els.travelersDisplay.textContent = `${travelers} ${travelers === 1 ? "Guest" : "Guests"}`;

    const rates = dest.tierRates[tier];

    // Realistic Indian sharing dynamics:
    // Room stays typically scale by rooms needed (ceil(travelers/2)) in comfort/luxury, per-bed in backpacker
    const stayFactor = tier === "backpacker" ? travelers : Math.ceil(travelers / 2) * 1.15;
    const transitSharingFactor = useEcoTransit ? Math.max(1, travelers * 0.65) : Math.ceil(travelers / 3) * 1.1;

    const stayTotal = rates.stay * days * stayFactor;
    const foodTotal = rates.food * days * travelers;
    const transitTotal = rates.transit * days * transitSharingFactor * (useEcoTransit ? 0.85 : 1);
    const activityTotal = rates.activity * days * travelers;

    const grandTotal = stayTotal + foodTotal + transitTotal + activityTotal;
    const perPerson = grandTotal / travelers;
    const dailyTotal = grandTotal / days;

    const tierNames = {
      backpacker: "Backpacker",
      comfort: "Smart Comfort",
      luxury: "Heritage Luxury"
    };

    els.summaryDestTag.textContent = `${dest.name} • ${days} Days • ${travelers} ${travelers === 1 ? "Guest" : "Guests"}`;
    els.totalBudgetDisplay.textContent = formatINR(grandTotal);
    els.perPersonDisplay.textContent = `${formatINR(perPerson)} per person • ${tierNames[tier]} tier`;

    const effectiveEco = Math.min(5.0, dest.ecoScore + (useEcoTransit ? 0.2 : 0)).toFixed(1);
    els.ecoImpactText.textContent = useEcoTransit
      ? `Eco Score ${effectiveEco}/5 • ~28% less CO₂`
      : `Eco Score ${effectiveEco}/5`;

    const categories = [
      { key: "Stay & Lodging", amount: stayTotal, color: "var(--chart-stay)" },
      { key: "Food & Local Dining", amount: foodTotal, color: "var(--chart-food)" },
      { key: "Local Transport", amount: transitTotal, color: "var(--chart-transit)" },
      { key: "Experiences & Entry", amount: activityTotal, color: "var(--chart-activity)" }
    ];

    els.costStackedBar.innerHTML = categories
      .map((c) => {
        const pct = ((c.amount / grandTotal) * 100).toFixed(1);
        return `<div class="bar-segment" style="width:${pct}%;background:${c.color}" title="${c.key}: ${formatINR(c.amount)} (${pct}%)"></div>`;
      })
      .join("");

    els.breakdownGrid.innerHTML = categories
      .map(
        (c) => `
          <div class="breakdown-item">
            <span class="breakdown-label">
              <span class="swatch" style="background:${c.color}"></span>
              ${c.key}
            </span>
            <span class="breakdown-amount">${formatINR(c.amount)}</span>
          </div>
        `
      )
      .join("");

    const crowd = getCrowdMeta(dest.crowdPercent);
    els.calcCrowdNote.textContent = `Live Crowd in ${dest.name}: ${crowd.label} (${dest.crowdPercent}%) • Best window ${dest.quietWindow}`;
    els.itineraryCountBadge.textContent = `${days} Days Planned`;

    const dayPlans = [];
    for (let i = 0; i < days; i++) {
      dayPlans.push(buildDayPlan(dest, i, days, tier, useEcoTransit, useOffpeak));
    }

    els.itineraryList.innerHTML = dayPlans
      .map(
        (day) => `
          <article class="day-card">
            <div class="day-card-head">
              <div class="day-title">
                <span class="day-num">Day ${day.dayNumber}</span>
                <span>${day.title}</span>
              </div>
              <span class="day-cost">~${formatINR(dailyTotal)} / day</span>
            </div>
            <div class="day-slots">
              <div class="day-slot"><strong>Morning:</strong> ${day.morning}</div>
              <div class="day-slot"><strong>Afternoon:</strong> ${day.afternoon}</div>
              <div class="day-slot"><strong>Evening:</strong> ${day.evening}</div>
            </div>
            <p class="day-tip">${day.tip}</p>
          </article>
        `
      )
      .join("");

    // Prepare snapshot for Save Trip (localStorage) and plain-text export
    currentCalculatedPlan = {
      destId: dest.id,
      destName: dest.name,
      state: dest.state,
      days,
      travelers,
      tier,
      tierLabel: tierNames[tier],
      useEcoTransit,
      useOffpeak,
      grandTotal: Math.round(grandTotal),
      perPerson: Math.round(perPerson)
    };

    lastGeneratedPlanText = [
      `YatraPulse India — Smart Itinerary`,
      `Destination: ${dest.name}, ${dest.state}`,
      `Duration: ${days} Days | Travelers: ${travelers} | Tier: ${tierNames[tier]}`,
      `Estimated Total: ${formatINR(grandTotal)} (${formatINR(perPerson)} per person)`,
      `Breakdown: Stay ${formatINR(stayTotal)}, Food ${formatINR(foodTotal)}, Transport ${formatINR(transitTotal)}, Activities ${formatINR(activityTotal)}`,
      ``,
      ...dayPlans.map(
        (d) =>
          `Day ${d.dayNumber}: ${d.title}\n  - Morning: ${d.morning}\n  - Afternoon: ${d.afternoon}\n  - Evening: ${d.evening}\n  - ${d.tip}`
      )
    ].join("\n");
  }

  // ------------------------------------------------------------------------
  // 7. Destination Insights Modal (Weather, Currency Converter & Crowd)
  // ------------------------------------------------------------------------
  function cToF(celsius) {
    return Math.round((celsius * 9) / 5 + 32);
  }

  function formatTempRange(minC, maxC, unit) {
    if (unit === "F") {
      return `${cToF(minC)}°–${cToF(maxC)}°F`;
    }
    return `${minC}°–${maxC}°C`;
  }

  function formatConvertedCurrency(inrAmount, code) {
    const meta = CURRENCY_RATES[code] || CURRENCY_RATES.USD;
    const converted = (Number(inrAmount) || 0) * meta.rate;
    const digits = code === "JPY" ? 0 : 2;
    return `${meta.symbol}${converted.toLocaleString("en-US", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    })}`;
  }

  function openInsightsModal(destId) {
    const dest = DESTINATIONS.find((d) => d.id === destId);
    if (!dest) return;

    const crowd = getCrowdMeta(dest.crowdPercent);
    const hours = ["6 AM", "9 AM", "12 PM", "3 PM", "6 PM", "9 PM"];
    const weather = WEATHER_BY_ID[dest.id];
    let selectedSeasonKey = "peak";
    const comfortDaily =
      dest.tierRates.comfort.stay +
      dest.tierRates.comfort.food +
      dest.tierRates.comfort.transit +
      dest.tierRates.comfort.activity;
    const backpackerDaily = getMinDailyCost(dest);
    const luxuryDaily =
      dest.tierRates.luxury.stay +
      dest.tierRates.luxury.food +
      dest.tierRates.luxury.transit +
      dest.tierRates.luxury.activity;

    const favorited = isFavorite(dest.id);

    els.modalBody.innerHTML = `
      <span class="eyebrow">${dest.state} &bull; ${dest.categoryLabel}</span>
      <div class="modal-header-actions">
        <h2 id="modal-title">${dest.name} Smart Insights</h2>
        <button
          type="button"
          class="modal-fav-btn"
          id="modal-fav-btn"
          aria-pressed="${favorited}"
        >
          ${HEART_SVG}
          <span>${favorited ? "Saved" : "Save Destination"}</span>
        </button>
      </div>

      <div class="modal-meta-row">
        <span class="badge ${crowd.className}">${crowd.label} (${dest.crowdPercent}%)</span>
        <span class="badge badge-eco">${ECO_LEAF_SVG} Eco Rating ${dest.ecoScore.toFixed(1)}/5</span>
        <span class="badge badge-live">Best Season: ${dest.bestSeason}</span>
      </div>

      <p style="color:var(--text-secondary);margin-bottom:8px;">${dest.summary}</p>

      <!-- Interactive Weather & Currency Widgets -->
      <div class="insight-widgets-grid">
        <section class="insight-widget" aria-label="Interactive weather outlook">
          <div class="widget-head">
            <h3>Weather Outlook</h3>
            <div class="unit-toggle-group" role="group" aria-label="Temperature unit">
              <button type="button" class="unit-btn ${state.tempUnit === "C" ? "active" : ""}" data-temp-unit="C">&deg;C</button>
              <button type="button" class="unit-btn ${state.tempUnit === "F" ? "active" : ""}" data-temp-unit="F">&deg;F</button>
            </div>
          </div>

          <div class="weather-main-row">
            <span class="weather-temp" id="modal-weather-temp"></span>
            <span class="weather-cond" id="modal-weather-cond"></span>
          </div>

          <div class="season-pills" role="group" aria-label="Select season">
            ${Object.entries(weather.seasons)
              .map(
                ([key, s]) =>
                  `<button type="button" class="season-pill ${key === selectedSeasonKey ? "active" : ""}" data-season-key="${key}">${s.label.split(" ")[0]}</button>`
              )
              .join("")}
          </div>

          <p class="weather-meta-note" id="modal-weather-note"></p>
        </section>

        <section class="insight-widget" aria-label="Interactive INR currency converter">
          <div class="widget-head">
            <h3>INR (&#8377;) Currency Converter</h3>
            <span class="currency-rate-note">${weather.terrain}</span>
          </div>

          <div class="currency-controls">
            <input
              id="modal-inr-input"
              type="number"
              min="0"
              step="100"
              value="${comfortDaily}"
              aria-label="Amount in Indian Rupees"
            />
            <select id="modal-currency-select" aria-label="Target currency">
              ${Object.entries(CURRENCY_RATES)
                .map(
                  ([code, meta]) =>
                    `<option value="${code}" ${code === state.modalCurrency ? "selected" : ""}>${code} (${meta.symbol})</option>`
                )
                .join("")}
            </select>
          </div>

          <div class="currency-result-box">
            <span class="currency-converted-val" id="modal-converted-val"></span>
            <span class="currency-rate-note" id="modal-rate-note"></span>
          </div>

          <div class="currency-presets" aria-label="Daily tier INR presets">
            <button type="button" class="preset-btn" data-inr-preset="${backpackerDaily}">Backpacker ${formatINR(backpackerDaily)}</button>
            <button type="button" class="preset-btn" data-inr-preset="${comfortDaily}">Comfort ${formatINR(comfortDaily)}</button>
            <button type="button" class="preset-btn" data-inr-preset="${luxuryDaily}">Luxury ${formatINR(luxuryDaily)}</button>
          </div>
        </section>
      </div>

      <h3 style="font-size:1rem;">Typical Hourly Crowd Pattern</h3>
      <div class="hourly-chart" aria-label="Hourly crowd occupancy bar chart">
        ${dest.hourlyCrowd
          .map(
            (val, idx) => `
              <div class="hour-col">
                <div class="hour-bar" style="height:${Math.max(12, val)}%;" title="${hours[idx]}: ~${val}% occupancy"></div>
                <span class="hour-label">${hours[idx]}</span>
              </div>
            `
          )
          .join("")}
      </div>

      <h3 style="font-size:1rem;margin-top:12px;">Responsible &amp; Low-Crowd Tips</h3>
      <ul class="modal-list">
        ${dest.ecoInsights.map((tip) => `<li>${tip}</li>`).join("")}
      </ul>

      <button type="button" class="btn btn-primary btn-full" id="modal-plan-btn">
        Build INR (&#8377;) Itinerary for ${dest.name}
      </button>
    `;

    const weatherTempEl = document.getElementById("modal-weather-temp");
    const weatherCondEl = document.getElementById("modal-weather-cond");
    const weatherNoteEl = document.getElementById("modal-weather-note");
    const inrInputEl = document.getElementById("modal-inr-input");
    const currencySelectEl = document.getElementById("modal-currency-select");
    const convertedValEl = document.getElementById("modal-converted-val");
    const rateNoteEl = document.getElementById("modal-rate-note");
    const modalFavBtn = document.getElementById("modal-fav-btn");

    function updateWeatherWidget() {
      const season = weather.seasons[selectedSeasonKey];
      weatherTempEl.textContent = formatTempRange(season.minC, season.maxC, state.tempUnit);
      weatherCondEl.textContent = `${season.cond} • RH ${weather.humidity}`;
      weatherNoteEl.textContent = `${season.label}: ${season.note}`;
    }

    function updateCurrencyWidget() {
      const code = currencySelectEl.value;
      state.modalCurrency = code;
      const inrVal = Math.max(0, Number(inrInputEl.value) || 0);
      const rateMeta = CURRENCY_RATES[code];
      convertedValEl.textContent = formatConvertedCurrency(inrVal, code);
      rateNoteEl.textContent = `${formatINR(inrVal)} ≈ ${convertedValEl.textContent} (1 INR ≈ ${rateMeta.rate} ${code}, ref. rate)`;
    }

    updateWeatherWidget();
    updateCurrencyWidget();

    els.modalBody.querySelectorAll("[data-temp-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tempUnit = btn.dataset.tempUnit;
        els.modalBody.querySelectorAll("[data-temp-unit]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        updateWeatherWidget();
      });
    });

    els.modalBody.querySelectorAll("[data-season-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedSeasonKey = btn.dataset.seasonKey;
        els.modalBody.querySelectorAll("[data-season-key]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        updateWeatherWidget();
      });
    });

    inrInputEl.addEventListener("input", updateCurrencyWidget);
    currencySelectEl.addEventListener("change", updateCurrencyWidget);

    els.modalBody.querySelectorAll("[data-inr-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        inrInputEl.value = btn.dataset.inrPreset;
        updateCurrencyWidget();
      });
    });

    modalFavBtn.addEventListener("click", () => {
      toggleFavorite(dest.id);
      const nowFav = isFavorite(dest.id);
      modalFavBtn.setAttribute("aria-pressed", String(nowFav));
      modalFavBtn.querySelector("span").textContent = nowFav ? "Saved" : "Save Destination";
    });

    els.modalBackdrop.hidden = false;
    els.modalCloseBtn.focus();

    document.getElementById("modal-plan-btn").addEventListener("click", () => {
      closeInsightsModal();
      selectDestinationInCalculator(dest.id);
    });
  }

  function closeInsightsModal() {
    els.modalBackdrop.hidden = true;
  }

  function selectDestinationInCalculator(destId) {
    els.calcDest.value = destId;
    updateCalculatorOutput();
    document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
    showToast(`Loaded ${els.calcDest.options[els.calcDest.selectedIndex].text.split(",")[0]} into the INR planner.`);
  }

  // ------------------------------------------------------------------------
  // 8. Event Wiring & Initialization
  // ------------------------------------------------------------------------
  function bindEvents() {
    // Theme toggle
    els.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    // Mobile drawer
    els.mobileMenuBtn.addEventListener("click", () => {
      const isOpen = els.mobileMenuBtn.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    els.mobileDrawer.addEventListener("click", (e) => {
      if (e.target.matches("a")) {
        setMobileMenu(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 880) {
        setMobileMenu(false);
      }
    });

    // Hero Search
    els.heroSearchInput.addEventListener("input", () => {
      state.searchQuery = els.heroSearchInput.value;
      els.clearSearchBtn.hidden = state.searchQuery.length === 0;
      renderDestinations();
    });

    els.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      els.heroSearchInput.value = "";
      els.clearSearchBtn.hidden = true;
      renderDestinations();
      els.heroSearchInput.focus();
    });

    els.heroSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.searchQuery = els.heroSearchInput.value;
      renderDestinations();
      document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
    });

    els.quickChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const term = chip.dataset.quickSearch || "";
        els.heroSearchInput.value = term;
        state.searchQuery = term;
        els.clearSearchBtn.hidden = false;
        state.category = "all";
        els.categoryPills.forEach((p) => p.classList.toggle("active", p.dataset.category === "all"));
        renderDestinations();
        document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
      });
    });

    // Telemetry refresh
    els.refreshCrowdBtn.addEventListener("click", simulateLiveCrowdFeed);

    // Filter controls
    els.categoryPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        state.category = pill.dataset.category;
        els.categoryPills.forEach((p) => p.classList.toggle("active", p === pill));
        renderDestinations();
      });
    });

    els.crowdFilter.addEventListener("change", () => {
      state.crowdFilter = els.crowdFilter.value;
      renderDestinations();
    });

    els.sortSelect.addEventListener("change", () => {
      state.sortBy = els.sortSelect.value;
      renderDestinations();
    });

    els.resetFiltersBtn.addEventListener("click", resetAllFilters);
    els.emptyResetBtn.addEventListener("click", resetAllFilters);

    // Destination card actions (event delegation)
    els.destinationsGrid.addEventListener("click", (e) => {
      const favBtn = e.target.closest("[data-fav-dest]");
      if (favBtn) {
        toggleFavorite(favBtn.dataset.favDest);
        return;
      }
      const planBtn = e.target.closest("[data-plan-dest]");
      if (planBtn) {
        selectDestinationInCalculator(planBtn.dataset.planDest);
        return;
      }
      const insightBtn = e.target.closest("[data-insight-dest]");
      if (insightBtn) {
        openInsightsModal(insightBtn.dataset.insightDest);
      }
    });

    // Calculator live updates
    [els.calcDest, els.calcDays, els.calcTravelers, els.prefEcoTransit, els.prefOffpeak].forEach((input) => {
      input.addEventListener("input", updateCalculatorOutput);
      input.addEventListener("change", updateCalculatorOutput);
    });

    els.tierRadios.forEach((radio) => {
      radio.addEventListener("change", updateCalculatorOutput);
    });

    els.calcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      updateCalculatorOutput();
      document.getElementById("itinerary-list").scrollIntoView({ behavior: "smooth", block: "nearest" });
      showToast("Custom INR itinerary updated.");
    });

    // Save, Copy & Print itinerary
    els.saveItineraryBtn.addEventListener("click", saveCurrentItinerary);

    els.copyItineraryBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(lastGeneratedPlanText);
        showToast("Itinerary copied to clipboard!");
      } catch {
        showToast("Copy unavailable in this context—use Print / PDF.");
      }
    });

    els.printItineraryBtn.addEventListener("click", () => {
      window.print();
    });

    // Saved Trips Drawer
    els.savedTripsBtn.addEventListener("click", () => openSavedDrawer());
    els.mobileSavedTripsBtn.addEventListener("click", () => {
      setMobileMenu(false);
      openSavedDrawer();
    });
    els.savedDrawerClose.addEventListener("click", closeSavedDrawer);
    els.savedDrawerBackdrop.addEventListener("click", (e) => {
      if (e.target === els.savedDrawerBackdrop) {
        closeSavedDrawer();
      }
    });
    els.savedDrawerTabs.forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        openSavedDrawer(tabBtn.dataset.drawerTab);
      });
    });
    els.clearSavedBtn.addEventListener("click", clearAllSaved);

    els.savedDrawerBody.addEventListener("click", (e) => {
      const planBtn = e.target.closest("[data-drawer-plan]");
      if (planBtn) {
        closeSavedDrawer();
        selectDestinationInCalculator(planBtn.dataset.drawerPlan);
        return;
      }
      const insightBtn = e.target.closest("[data-drawer-insight]");
      if (insightBtn) {
        closeSavedDrawer();
        openInsightsModal(insightBtn.dataset.drawerInsight);
        return;
      }
      const unfavBtn = e.target.closest("[data-drawer-unfav]");
      if (unfavBtn) {
        toggleFavorite(unfavBtn.dataset.drawerUnfav);
        return;
      }
      const loadTripBtn = e.target.closest("[data-load-trip]");
      if (loadTripBtn) {
        loadSavedItinerary(loadTripBtn.dataset.loadTrip);
        return;
      }
      const deleteTripBtn = e.target.closest("[data-delete-trip]");
      if (deleteTripBtn) {
        deleteSavedItinerary(deleteTripBtn.dataset.deleteTrip);
      }
    });

    // Modal closing
    els.modalCloseBtn.addEventListener("click", closeInsightsModal);
    els.modalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.modalBackdrop) {
        closeInsightsModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!els.savedDrawerBackdrop.hidden) {
          closeSavedDrawer();
        }
        if (!els.modalBackdrop.hidden) {
          closeInsightsModal();
        }
        if (!els.mobileDrawer.hidden) {
          setMobileMenu(false);
        }
      }
    });
  }

  function init() {
    initTheme();
    loadSavedData();
    populateCalculatorDestinations();
    updateTelemetrySummary();
    renderDestinations();
    updateCalculatorOutput();
    bindEvents();
  }

  init();
})();
