/* ==========================================================================
   ApexVoyages — Comprehensive 51-Destination Smart Tourism Database
   Covers: North, South, East, West, Central & Northeast India
   ========================================================================== */

window.INDIA_DESTINATIONS = [
  // ========================================================================
  // NORTH & HIMALAYAS (22)
  // ========================================================================
  {
    id: "taj-mahal-agra",
    name: "Taj Mahal (Agra)",
    state: "Uttar Pradesh",
    region: "North",
    category: "heritage",
    categoryLabel: "Heritage",
    summary: "Iconic ivory-white Mughal mausoleum beside the Yamuna, paired with Agra Fort and Fatehpur Sikri.",
    tags: ["UNESCO Wonder", "Mughal Architecture", "E-Rickshaw Zone"],
    crowdPercent: 78,
    quietWindow: "06:00 – 08:00 AM",
    hourlyCrowd: [36, 78, 92, 85, 74, 30],
    ecoScore: 4.4,
    ecoHighlight: "500m Taj Trapezium zero-emission EV & battery shuttle zone",
    bestSeason: "Oct – Mar",
    palette: ["#1e3a5f", "#c97b63", "#f4d5b0"],
    motif: "taj-dome",
    tierRates: {
      backpacker: { stay: 750, food: 550, transit: 350, activity: 600 },
      comfort: { stay: 3100, food: 1300, transit: 900, activity: 1300 },
      luxury: { stay: 12500, food: 3500, transit: 2400, activity: 2800 }
    },
    weather: {
      humidity: "46%",
      terrain: "Yamuna Plain • 171m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 9, maxC: 24, cond: "Crisp & Clear", note: "Cool sunrise mist over the Yamuna; ideal for walking Taj precincts." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 24, maxC: 42, cond: "Hot & Dry", note: "Enter strictly at 6:00 AM gate opening; carry hydration." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 25, maxC: 34, cond: "Warm Showers", note: "Lush Mehtab Bagh gardens and lighter weekday queues." }
      }
    },
    ecoInsights: [
      "Board the electric shuttle from Shilpgram—petrol vehicles are barred within 500m.",
      "Visit Mehtab Bagh across the Yamuna at sunset for zero-queue Taj reflections.",
      "Book Taj Mahal tickets online beforehand to bypass counter lines."
    ],
    days: [
      {
        title: "Taj Sunrise & Agra Fort",
        morning: "Enter East Gate at 6:00 AM for soft pink light on the Taj Mahal marble dome.",
        afternoon: "Tour red-sandstone Agra Fort's Diwan-i-Khas and taste Agra petha from heritage kitchens.",
        evening: "Cross the Yamuna to Mehtab Bagh moonlit garden for sunset silhouettes.",
        crowdTip: "Friday closed for tourists; Tuesdays and Wednesdays have the lowest queues."
      },
      {
        title: "Itmad-ud-Daulah & Fatehpur Sikri",
        morning: "Visit delicate Baby Taj (Itmad-ud-Daulah) and Chini Ka Rauza.",
        afternoon: "Excursion to UNESCO Fatehpur Sikri's Buland Darwaza and Panch Mahal.",
        evening: "Heritage walk in Kinari Bazaar for marble inlay artisan demonstrations.",
        crowdTip: "Arrive at Fatehpur Sikri before 10:30 AM before tour coaches arrive."
      },
      {
        title: "Kachhpura Village & Soor Sarovar",
        morning: "Community-led Mughal Heritage Walk in Kachhpura village.",
        afternoon: "Birding and sloth-bear rescue education stop near Soor Sarovar wetland.",
        evening: "Slow Yamuna-view dining before Gatimaan Express rail return.",
        crowdTip: "Kachhpura walk runs with <15% crowd density and directly funds village sanitation."
      },
      {
        title: "Sikandra & Craft Studios",
        morning: "Explore Akbar's peaceful sandstone-and-marble tomb gardens at Sikandra.",
        afternoon: "Local zardozi and sandstone craft studio visit.",
        evening: "Board evening superfast train out of Agra Cantt.",
        crowdTip: "Sikandra deer gardens stay serene throughout the morning."
      }
    ]
  },
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    region: "North",
    category: "heritage",
    categoryLabel: "Heritage",
    summary: "Pink City palaces, astronomical observatories, stepwells, and artisan block-printing clusters.",
    tags: ["UNESCO Heritage", "Stepwells", "Craft Trails"],
    crowdPercent: 72,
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
    weather: {
      humidity: "38%",
      terrain: "Semi-Arid • 431m",
      seasons: {
        peak: { label: "Peak (Nov–Feb)", minC: 10, maxC: 25, cond: "Pleasant Sunshine", note: "Prime fort-walking weather with cool desert evenings." },
        shoulder: { label: "Shoulder (Mar, Oct)", minC: 19, maxC: 34, cond: "Dry & Warm", note: "Visit Amber & Nahargarh before 9:30 AM to beat midday sun." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 25, maxC: 34, cond: "Light Showers", note: "Aravalli hills turn green around Amber; great off-peak rates." }
      }
    },
    ecoInsights: [
      "Use Jaipur Metro from Sindhi Camp to Badi Chaupar to skip walled-city traffic.",
      "Support authentic Bagru & Sanganer natural-dye block printers directly.",
      "Walk between Amber Fort and Panna Meena Ka Kund stepwell to reduce cab idling."
    ],
    days: [
      {
        title: "Amber Fort, Stepwells & Jal Mahal",
        morning: "Enter Amber Fort at 8:00 AM and walk down to Panna Meena Ka Kund stepwell.",
        afternoon: "Rajasthani thali lunch and Anokhi Museum of Hand Printing.",
        evening: "Golden-hour stroll along Man Sagar Lake overlooking Jal Mahal.",
        crowdTip: "Enter Amber via Suraj Pol early; tour coaches peak 10:30 AM–2:00 PM."
      },
      {
        title: "Walled City Palaces & Jantar Mantar",
        morning: "Photograph Hawa Mahal at 7:30 AM before Johari Bazaar opens, then City Palace.",
        afternoon: "Explore Jantar Mantar sundials and kulhad lassi in Bapu Bazaar.",
        evening: "Sunset climb up Nahargarh Fort ramparts overlooking the Pink City.",
        crowdTip: "Metro to Badi Chaupar saves 35 mins over autos during midday bazaar hours."
      },
      {
        title: "Sanganer Craft Clusters & Albert Hall",
        morning: "Hands-on natural indigo block-printing workshop in Sanganer.",
        afternoon: "Visit Jawahar Kala Kendra and enjoy slow Rajasthani spice tasting.",
        evening: "Illuminated exterior walk around Albert Hall Museum & Central Park.",
        crowdTip: "Central Park walking track is calmest after 5:30 PM."
      },
      {
        title: "Galtaji Ridge & Local Bazaars",
        morning: "Morning trek up to Galtaji Sun Temple ridge overlooking the Aravallis.",
        afternoon: "Browse Tripolia Bazaar for lac bangles and GI-tagged blue pottery.",
        evening: "Farewell rooftop dinner with folk music in C-Scheme.",
        crowdTip: "Composite ASI ticket covers 5 monuments and skips ticket queues."
      }
    ]
  },
  {
    id: "udaipur",
    name: "Udaipur",
    state: "Rajasthan",
    region: "North",
    category: "heritage",
    categoryLabel: "Heritage",
    summary: "City of Lakes framed by Aravalli ridges, marble palaces, solar boat cruises, and miniature art.",
    tags: ["Lake Pichola", "Palaces", "Solar Boats"],
    crowdPercent: 58,
    quietWindow: "07:00 – 09:30 AM",
    hourlyCrowd: [24, 52, 68, 60, 74, 36],
    ecoScore: 4.5,
    ecoHighlight: "Zero-fuel solar boats on Fateh Sagar & pedestrian old-city ghats",
    bestSeason: "Oct – Mar",
    palette: ["#1e4e68", "#d98245", "#f6d8ae"],
    motif: "palace-arches",
    tierRates: {
      backpacker: { stay: 800, food: 550, transit: 350, activity: 500 },
      comfort: { stay: 3400, food: 1350, transit: 900, activity: 1150 },
      luxury: { stay: 13000, food: 3600, transit: 2400, activity: 2600 }
    },
    weather: {
      humidity: "42%",
      terrain: "Aravalli Lakes • 598m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 11, maxC: 26, cond: "Mild & Breezy", note: "Ideal lakefront walks and rooftop dining weather." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 23, maxC: 38, cond: "Warm Sunshine", note: "Lakeside mornings stay pleasant; plan indoor museums midday." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 24, maxC: 31, cond: "Emerald Hills", note: "Sajjangarh Monsoon Palace lives up to its name with misty lakes." }
      }
    },
    ecoInsights: [
      "Walk across Gangaur Ghat, Bagore Ki Haveli, and Jagdish Temple—lanes are compact.",
      "Choose electric/solar ferries on Lake Pichola and Fateh Sagar.",
      "Visit Shilpgram crafts village to support rural western Indian artisans."
    ],
    days: [
      {
        title: "City Palace & Lake Pichola Ghats",
        morning: "Enter City Palace at 9:30 AM opening and explore crystal galleries and courtyards.",
        afternoon: "Lunch overlooking Gangaur Ghat followed by Jagdish Temple carvings.",
        evening: "Sunset boat ride past Jag Mandir Island and Ambrai Ghat reflections.",
        crowdTip: "Ambrai Ghat is serene at 7:00 AM for morning photography."
      },
      {
        title: "Sajjangarh & Fateh Sagar Loop",
        morning: "Morning cycle loop around Fateh Sagar Lake and Saheliyon Ki Bari gardens.",
        afternoon: "Visit Shilpgram rural arts complex at the base of Sajjangarh.",
        evening: "Sunset ascent to Sajjangarh Monsoon Palace above the Aravallis.",
        crowdTip: "Take the forest EV shuttle up Sajjangarh 90 mins before sunset."
      },
      {
        title: "Badi Lake & Bahubali Hills",
        morning: "Short hike up Bahubali Hills overlooking tranquil Badi Lake.",
        afternoon: "Miniature painting workshop with traditional natural-stone pigments.",
        evening: "Dharohar folk dance showcase at Bagore Ki Haveli.",
        crowdTip: "Badi Lake stays under 20% occupancy compared to Lake Pichola."
      },
      {
        title: "Eklingji & Nagda Ruins",
        morning: "Half-day trip to 8th-century Eklingji & Sahastra Bahu lakeside temples.",
        afternoon: "Farewell Mewari thali and spice shopping in Hathi Pol.",
        evening: "Evening train or flight departure from Udaipur.",
        crowdTip: "Weekday mornings at Nagda ruins are virtually empty."
      }
    ]
  },
  {
    id: "jodhpur",
    name: "Jodhpur",
    state: "Rajasthan",
    region: "North",
    category: "heritage",
    categoryLabel: "Heritage",
    summary: "The Blue City crowned by Mehrangarh Fort, stepwells, spice markets, and Bishnoi eco-villages.",
    tags: ["Blue City", "Mehrangarh", "Bishnoi Eco-Tour"],
    crowdPercent: 49,
    quietWindow: "07:30 – 10:00 AM",
    hourlyCrowd: [20, 46, 62, 55, 58, 28],
    ecoScore: 4.5,
    ecoHighlight: "Restored Toorji Ka Jhalra stepwell & Bishnoi wildlife conservation",
    bestSeason: "Oct – Mar",
    palette: ["#1d4ed8", "#d4763c", "#f3c68f"],
    motif: "palace-arches",
    tierRates: {
      backpacker: { stay: 700, food: 500, transit: 350, activity: 500 },
      comfort: { stay: 2800, food: 1200, transit: 850, activity: 1050 },
      luxury: { stay: 10500, food: 3100, transit: 2200, activity: 2400 }
    },
    weather: {
      humidity: "32%",
      terrain: "Thar Edge • 231m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 10, maxC: 27, cond: "Sunny & Dry", note: "Bright blue alleys and clear Mehrangarh battlements." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 25, maxC: 41, cond: "Desert Heat", note: "Explore stepwells and Rao Jodha park at dawn." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 25, maxC: 35, cond: "Brief Showers", note: "Dramatic clouds above Mehrangarh and cool evenings." }
      }
    },
    ecoInsights: [
      "Walk the restored Rao Jodha Desert Rock Park to learn native Thar flora.",
      "Visit community-led Bishnoi villages without feeding wildlife.",
      "Sip spiced mirchi bada & makhaniya lassi in reusable earthen kulhads."
    ],
    days: [
      {
        title: "Mehrangarh Fort & Blue Alleys",
        morning: "Climb into Mehrangarh Fort at 9:00 AM opening with audio heritage tour.",
        afternoon: "Descend through indigo-washed Navchokiya lanes to Toorji Ka Jhalra stepwell.",
        evening: "Jaswant Thada marble cenotaph and Clock Tower spice bazaar.",
        crowdTip: "Take the fort elevator up and walk down through the blue old town."
      },
      {
        title: "Rao Jodha Park & Umaid Bhawan",
        morning: "Sunrise nature trail through Rao Jodha Desert Rock Park.",
        afternoon: "Tour Umaid Bhawan Palace Museum & vintage car courtyard.",
        evening: "Rooftop dinner beneath illuminated Mehrangarh walls.",
        crowdTip: "Rao Jodha Park is quiet and rich with desert birdlife at 7:00 AM."
      },
      {
        title: "Bishnoi Eco-Villages & Guda Lake",
        morning: "Guided Bishnoi village visit—pottery, dhurrie weaving, and blackbuck conservation.",
        afternoon: "Organic bajra roti lunch hosted by a local farming family.",
        evening: "Mandore Gardens cenotaphs at dusk.",
        crowdTip: "Mandore Gardens stay peaceful on weekdays."
      },
      {
        title: "Osian Desert Temples & Departure",
        morning: "Excursion to ancient Osian sandstone temples on the Thar fringe.",
        afternoon: "Buy whole Mathania chillies and hand-woven dhurries before departure.",
        evening: "Board night train or evening flight from Jodhpur.",
        crowdTip: "Osian dunes see a fraction of Jaisalmer's tourist traffic."
      }
    ]
  },
  {
    id: "jaisalmer",
    name: "Jaisalmer",
    state: "Rajasthan",
    region: "North",
    category: "heritage",
    categoryLabel: "Heritage",
    summary: "Living golden-sandstone Sonar Quila fort, carved havelis, and dark-sky Thar Desert camps.",
    tags: ["Living Fort", "Desert Stargazing", "Havelis"],
    crowdPercent: 45,
    quietWindow: "07:00 – 09:30 AM",
    hourlyCrowd: [18, 42, 54, 48, 63, 30],
    ecoScore: 4.4,
    ecoHighlight: "Zero-noise non-motorized desert camps & rainwater tanks",
    bestSeason: "Nov – Feb",
    palette: ["#8c5a2b", "#d99b43", "#f6e0b5"],
    motif: "palace-arches",
    tierRates: {
      backpacker: { stay: 750, food: 550, transit: 450, activity: 600 },
      comfort: { stay: 2900, food: 1200, transit: 1000, activity: 1300 },
      luxury: { stay: 9800, food: 2800, transit: 2400, activity: 2700 }
    },
    weather: {
      humidity: "26%",
      terrain: "Thar Desert • 225m",
      seasons: {
        peak: { label: "Peak (Nov–Feb)", minC: 7, maxC: 24, cond: "Crisp Desert Sun", note: "Chilly starry desert nights; pack thermal layers." },
        shoulder: { label: "Shoulder (Oct, Mar)", minC: 17, maxC: 34, cond: "Warm Golden Light", note: "Quiet havelis and warm sunset dunes." },
        monsoon: { label: "Summer/Monsoon (Apr–Sep)", minC: 26, maxC: 43, cond: "Intense Heat", note: "Avoid midday dunes; stick to indoor fort museums." }
      }
    },
    ecoInsights: [
      "Skip noisy quad-bikes on Sam Dunes—choose non-motorized Khuri or remote eco-dunes.",
      "Support water conservation inside Sonar Quila by limiting shower use.",
      "Say no to plastic bottles in desert camps; carry a 2L insulated flask."
    ],
    days: [
      {
        title: "Golden Fort & Carved Havelis",
        morning: "Walk inside living Sonar Quila fort, Jain temples, and Raja Ka Mahal.",
        afternoon: "Marvel at Patwon Ki Haveli & Salim Singh Ki Haveli latticework.",
        evening: "Sunset boat view at Gadisar Lake's sandstone pavilions.",
        crowdTip: "Explore Gadisar Lake at 6:45 AM for golden reflections with zero crowds."
      },
      {
        title: "Kuldhara & Quiet Khuri Dunes",
        morning: "Visit abandoned Kuldhara heritage village and Fossil Wood Park.",
        afternoon: "Check into an eco-certified desert camp near quiet Khuri Dunes.",
        evening: "Acoustic Manganiyar folk music and Milky Way stargazing.",
        crowdTip: "Khuri Dunes have 75% fewer jeeps and loudspeakers than Sam."
      },
      {
        title: "Bada Bagh & Desert Culture",
        morning: "Sunrise amongst carved sandstone chhatris at Bada Bagh.",
        afternoon: "Visit Desert Cultural Centre & Museum and local wool weavers.",
        evening: "Slow ker sangri & bajra dinner in the old city.",
        crowdTip: "Bada Bagh is magical right at 7:00 AM sunrise."
      },
      {
        title: "Lodurva & Departure",
        morning: "Short morning drive to Lodurva's ancient Kalpavriksha Jain temple.",
        afternoon: "Pick up hand-embroidered mirrorwork crafts.",
        evening: "Board overnight rail journey from Jaisalmer Junction.",
        crowdTip: "Daytime trains/overnight trains offer scenic desert twilight."
      }
    ]
  },
  {
    id: "pushkar",
    name: "Pushkar",
    state: "Rajasthan",
    region: "North",
    category: "spiritual",
    categoryLabel: "Spiritual",
    summary: "Sacred Pushkar Lake surrounded by 52 ghats, rose farms, Brahma Temple, and Aravalli hills.",
    tags: ["52 Ghats", "Rose Farms", "Slow Living"],
    crowdPercent: 41,
    quietWindow: "06:00 – 09:00 AM",
    hourlyCrowd: [18, 38, 49, 44, 56, 26],
    ecoScore: 4.6,
    ecoHighlight: "Walkable lakeside ghats & organic Damask rose cooperatives",
    bestSeason: "Oct – Mar",
    palette: ["#6d3b47", "#d97757", "#f4c095"],
    motif: "spiritual-ghats",
    tierRates: {
      backpacker: { stay: 600, food: 450, transit: 250, activity: 350 },
      comfort: { stay: 2200, food: 1000, transit: 650, activity: 750 },
      luxury: { stay: 7200, food: 2200, transit: 1700, activity: 1600 }
    },
    weather: {
      humidity: "34%",
      terrain: "Aravalli Basin • 510m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 10, maxC: 26, cond: "Calm & Sunny", note: "Pleasant ghat walks; Nov Kartik Purnima is busiest." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 23, maxC: 39, cond: "Warm Breeze", note: "Dawn hikes to Savitri Mata keep you cool." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 24, maxC: 33, cond: "Green Hills", note: "Pushkar Lake fills up and surrounding hills turn lush." }
      }
    },
    ecoInsights: [
      "Everything in Pushkar town is walkable—skip autos inside the lake ring.",
      "Do not drop plastic or soap wrappers near the sacred ghats.",
      "Buy pure rosewater and gulkand directly from local rose farmers."
    ],
    days: [
      {
        title: "Sacred Ghats & Brahma Temple",
        morning: "Peaceful dawn parikrama along Varaha and Gau Ghats.",
        afternoon: "Visit the historic Brahma Temple and enjoy vegetarian malpua & thali.",
        evening: "Evening Maha Aarti bells echoing across Pushkar Lake.",
        crowdTip: "Ghats are calmest between 6:00 AM and 8:30 AM."
      },
      {
        title: "Savitri Hill & Rose Farms",
        morning: "Sunrise trek up Ratnagiri Hill to Savitri Mata Temple.",
        afternoon: "Walk through fragrant Damask rose gardens and organic farms.",
        evening: "Sunset chai at a quiet desert-edge cafe.",
        crowdTip: "Hike Savitri steps at dawn instead of taking the midday ropeway."
      },
      {
        title: "Ajmer Heritage & Departure",
        morning: "Short hop across Nag Pahar to Adhai Din Ka Jhonpra & Ana Sagar Lake.",
        afternoon: "Browse Pushkar bazaar for silver jewelry and handbound journals.",
        evening: "Board train from Ajmer Junction.",
        crowdTip: "Midweek stays avoid weekend Jaipur day-trippers."
      },
      {
        title: "Budha Pushkar & Slow Morning",
        morning: "Cycle out to serene Budha Pushkar wetland for birdwatching.",
        afternoon: "Sound-meditation session and Ayurvedic lunch.",
        evening: "Evening departure via Ajmer.",
        crowdTip: "Budha Pushkar sees almost zero commercial tourism."
      }
    ]
  },
  {
    id: "delhi",
    name: "Delhi (Red Fort & Qutub Minar)",
    state: "Delhi",
    region: "North",
    category: "heritage",
    categoryLabel: "Heritage",
    summary: "Millennia of capital heritage from Red Fort and Humayun's Tomb to Mehrauli parks and Delhi Metro.",
    tags: ["3 UNESCO Sites", "Delhi Metro", "Food Walks"],
    crowdPercent: 76,
    quietWindow: "07:00 – 09:30 AM",
    hourlyCrowd: [34, 72, 86, 82, 78, 45],
    ecoScore: 4.2,
    ecoHighlight: "390+ km electric Delhi Metro network & Sunder Nursery eco-park",
    bestSeason: "Oct – Mar",
    palette: ["#7c2d12", "#c2410c", "#fbbf24"],
    motif: "palace-arches",
    tierRates: {
      backpacker: { stay: 850, food: 650, transit: 350, activity: 500 },
      comfort: { stay: 3500, food: 1500, transit: 800, activity: 1100 },
      luxury: { stay: 12000, food: 3800, transit: 2400, activity: 2500 }
    },
    weather: {
      humidity: "48%",
      terrain: "Yamuna Ridge • 216m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 8, maxC: 25, cond: "Pleasant Winter", note: "Feb–Mar brings blooming Sunder Nursery gardens; pack layers Dec–Jan." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 25, maxC: 42, cond: "Hot Summer", note: "Use air-conditioned Metro and visit monuments at 7:00 AM." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 26, maxC: 34, cond: "Humid Showers", note: "Lush Lodhi Gardens and quiet museum afternoons." }
      }
    },
    ecoInsights: [
      "Get a Delhi Metro Tourist Smart Card to zip past traffic with zero tailpipe emissions.",
      "Spend a morning at Sunder Nursery—India's model urban biodiversity park.",
      "Explore Old Delhi by heritage cycle-rickshaw instead of private cabs."
    ],
    days: [
      {
        title: "Old Delhi: Red Fort & Chandni Chowk",
        morning: "Enter UNESCO Red Fort at 9:30 AM opening and explore Moti Masjid & museums.",
        afternoon: "Heritage spice walk in Khari Baoli and Chandni Chowk chaat tasting.",
        evening: "Quiet reflection at Raj Ghat gardens and India Gate promenade.",
        crowdTip: "Take Violet Line Metro to Lal Quila station to skip Old Delhi traffic."
      },
      {
        title: "Humayun's Tomb, Sunder Nursery & Lodhi",
        morning: "Sunrise walk through Sunder Nursery's botanical trails and Humayun's Tomb.",
        afternoon: "Art-mural stroll across Lodhi Art District and Khan Market cafes.",
        evening: "Attend Dilli Haat crafts & regional Indian food showcase.",
        crowdTip: "Sunder Nursery at 7:30 AM is lush, bird-rich, and peaceful."
      },
      {
        title: "Qutub Minar & Mehrauli Archaeological Park",
        morning: "Beat queues at Qutub Minar complex at 7:00 AM opening.",
        afternoon: "Walk adjacent Mehrauli Archaeological Park's hidden stepwells and Jamali Kamali.",
        evening: "Hauz Khas medieval reservoir sunset and indie cafes.",
        crowdTip: "Mehrauli Park next door is far quieter than the main Qutub courtyard."
      },
      {
        title: "National Museum & Akshardham",
        morning: "Explore National Museum or Crafts Museum at Pragati Maidan.",
        afternoon: "Stroll Connaught Place colonnades and Agrasen Ki Baoli stepwell.",
        evening: "Evening rail or Airport Express departure.",
        crowdTip: "Use Airport Express Metro for a 19-minute traffic-free transfer."
      }
    ]
  },
  {
    id: "amritsar",
    name: "Amritsar (Golden Temple)",
    state: "Punjab",
    region: "North",
    category: "spiritual",
    categoryLabel: "Spiritual",
    summary: "Luminous Harmandir Sahib (Golden Temple), world's largest community langar, and Partition history.",
    tags: ["Golden Temple", "Community Langar", "Heritage"],
    crowdPercent: 68,
    quietWindow: "04:30 – 07:30 AM",
    hourlyCrowd: [32, 60, 74, 70, 82, 58],
    ecoScore: 4.6,
    ecoHighlight: "Solar-powered langar kitchen & plastic-free Heritage Street",
    bestSeason: "Oct – Mar",
    palette: ["#1e3a8a", "#d97706", "#fde047"],
    motif: "spiritual-ghats",
    tierRates: {
      backpacker: { stay: 700, food: 450, transit: 300, activity: 350 },
      comfort: { stay: 2700, food: 1100, transit: 750, activity: 750 },
      luxury: { stay: 8800, food: 2400, transit: 1900, activity: 1600 }
    },
    weather: {
      humidity: "49%",
      terrain: "Punjab Plain • 234m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 6, maxC: 24, cond: "Crisp & Clear", note: "Misty winter dawns around the Amrit Sarovar; bring a warm shawl." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 22, maxC: 40, cond: "Warm Sunshine", note: "Marble walkways heat up midday—visit Harmandir Sahib at dawn/night." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 25, maxC: 34, cond: "Humid Showers", note: "Refreshing evening rain and lighter tourist crowds." }
      }
    },
    ecoInsights: [
      "Experience Guru Ka Langar—zero-waste stainless-steel community dining serving 100,000+ daily.",
      "Walk the pedestrianized Heritage Street connecting Town Hall to the Golden Temple.",
      "Take shared EV shuttles to Gobindgarh Fort and Ram Bagh gardens."
    ],
    days: [
      {
        title: "Harmandir Sahib Dawn & Partition Museum",
        morning: "Witness the 5:00 AM Palki Sahib ceremony and peaceful Amrit Sarovar parikrama.",
        afternoon: "Tour the moving Partition Museum at Town Hall & Jallianwala Bagh.",
        evening: "Volunteer at Guru Ka Langar and see the temple lit in gold after dusk.",
        crowdTip: "Pre-dawn (4:30–6:30 AM) offers deep serenity on the marble causeway."
      },
      {
        title: "Gobindgarh Fort & Attari Border",
        morning: "Explore 18th-century Gobindgarh Fort's Sikh martial heritage galleries.",
        afternoon: "Taste iconic Amritsari kulcha and visit Ram Bagh Summer Palace.",
        evening: "Shared shuttle to Attari-Wagah sunset retreat ceremony.",
        crowdTip: "Reach Attari by 3:45 PM for shaded gallery seating."
      },
      {
        title: "Pul Kanjari & Village Farmstay",
        morning: "Visit rural Punjab organic farms and historic Pul Kanjari sarovar.",
        afternoon: "Lassi & phulkari embroidery cooperative visit in old city.",
        evening: "Quiet evening kirtan listening at Harmandir Sahib.",
        crowdTip: "Phulkari women's collectives offer authentic hand-stitched textiles."
      },
      {
        title: "Durgiana Temple & Departure",
        morning: "Stroll to Durgiana Temple and Company Bagh morning walk.",
        afternoon: "Pack Amritsari papad-wadiyan from Hall Bazaar.",
        evening: "Board Shatabdi Express or evening flight.",
        crowdTip: "Amritsar Junction is just 10 mins from Heritage Street."
      }
    ]
  },
  {
    id: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    region: "North",
    category: "spiritual",
    categoryLabel: "Spiritual",
    summary: "Ancient crescent Ganga ghats, dawn wooden boat rides, Banarasi handlooms, and Sarnath stupas.",
    tags: ["Ancient Ghats", "Sarnath", "Handloom Silk"],
    crowdPercent: 71,
    quietWindow: "05:30 – 08:00 AM",
    hourlyCrowd: [34, 62, 74, 68, 86, 48],
    ecoScore: 4.3,
    ecoHighlight: "CNG-converted riverboats & solar-lit heritage ghat promenade",
    bestSeason: "Oct – Mar",
    palette: ["#78350f", "#d97706", "#fde68a"],
    motif: "spiritual-ghats",
    tierRates: {
      backpacker: { stay: 700, food: 450, transit: 300, activity: 400 },
      comfort: { stay: 2800, food: 1100, transit: 800, activity: 950 },
      luxury: { stay: 10200, food: 2600, transit: 2100, activity: 2200 }
    },
    weather: {
      humidity: "55%",
      terrain: "Ganga Crescent • 81m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 9, maxC: 25, cond: "Misty & Sacred", note: "Winter morning fog over the Ganga is atmospheric; bring woolens." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 24, maxC: 41, cond: "Hot & Dry", note: "Explore ghats strictly at dawn and sunset." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 26, maxC: 33, cond: "High River", note: "Ganga rises high up the ghats; boat rides pause during peak floods." }
      }
    },
    ecoInsights: [
      "Hire rowboats or CNG-retrofitted boats instead of noisy diesel motorboats.",
      "Walk the continuous pedestrian path connecting Assi Ghat to Manikarnika.",
      "Visit Madanpura weavers directly to support authentic handloom Banarasi silk."
    ],
    days: [
      {
        title: "Subah-e-Banaras & Ghat Walk",
        morning: "5:30 AM Subah-e-Banaras classical music at Assi Ghat & wooden rowboat ride.",
        afternoon: "Walk the old galis for malaiyo/kachori lunch and Banaras Hindu University Bharat Kala Bhavan.",
        evening: "Watch Dashashwamedh Ganga Aarti from a quiet boat or upper balcony.",
        crowdTip: "Assi Ghat morning aarti has half the crowd of Dashashwamedh evening."
      },
      {
        title: "Sarnath Buddhist Heritage",
        morning: "Early e-auto to Sarnath—Dhamek Stupa, Ashoka Pillar museum, and Mulagandha Kuti Vihar.",
        afternoon: "Lunch and handloom studio tour in Sarai Mohana weaver village.",
        evening: "Peaceful dusk stroll along Chet Singh & Tulsi Ghats.",
        crowdTip: "Sarnath archaeological grounds open at sunrise and feel deeply tranquil."
      },
      {
        title: "Ramnagar Fort & Classical Music",
        morning: "Cross to Ramnagar Fort museum across the river.",
        afternoon: "Visit Kashi Vishwanath corridor and blue-lassi heritage lanes.",
        evening: "Attend a classical sitar/tabla baithak near Kabir Chaura.",
        crowdTip: "Book Kashi Vishwanath sugam darshan slots online to save 90 mins."
      },
      {
        title: "Tulsi Ghat & Rail Departure",
        morning: "Final sunrise chai on Tulsi Ghat steps watching akhara wrestlers.",
        afternoon: "Collect wooden toys from Khojwa craft cluster.",
        evening: "Vande Bharat or evening flight departure.",
        crowdTip: "Allow extra buffer time around Godowlia pedestrian intersections."
      }
    ]
  },
  {
    id: "vrindavan",
    name: "Vrindavan",
    state: "Uttar Pradesh",
    region: "North",
    category: "spiritual",
    categoryLabel: "Spiritual",
    summary: "Braj Bhoomi temple town along the Yamuna with Yamuna ghats, Nidhivan groves, and evening kirtan.",
    tags: ["Braj Heritage", "Sacred Groves", "Kirtan"],
    crowdPercent: 66,
    quietWindow: "06:00 – 08:30 AM",
    hourlyCrowd: [28, 58, 72, 60, 81, 44],
    ecoScore: 4.2,
    ecoHighlight: "E-rickshaw temple circuit & sacred grove preservation",
    bestSeason: "Oct – Mar",
    palette: ["#5b21b6", "#db2777", "#fcd34d"],
    motif: "spiritual-ghats",
    tierRates: {
      backpacker: { stay: 650, food: 400, transit: 250, activity: 250 },
      comfort: { stay: 2300, food: 950, transit: 600, activity: 500 },
      luxury: { stay: 7000, food: 2000, transit: 1500, activity: 1200 }
    },
    weather: {
      humidity: "47%",
      terrain: "Yamuna Plain • 170m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 9, maxC: 25, cond: "Pleasant & Crisp", note: "Ideal parikrama temperatures; Holi week sees peak crowds." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 24, maxC: 42, cond: "Hot & Sunny", note: "Temples open early morning and late evening." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 25, maxC: 34, cond: "Jhulan Season", note: "Temples decorated with floral swings; moderate rain." }
      }
    },
    ecoInsights: [
      "Use shared battery e-rickshaws—narrow Braj lanes cannot handle private cars.",
      "Do not feed monkeys along temple alleys; secure eyeglasses inside bags.",
      "Choose reusable leaf plates (pattal) at local bhandaras and prasad stalls."
    ],
    days: [
      {
        title: "Banke Bihari, Nidhivan & Keshi Ghat",
        morning: "Early mangala/shringar darshan near Radha Vallabh and Nidhivan sacred grove.",
        afternoon: "Sattvic Braj thali lunch and visit Seva Kunj gardens.",
        evening: "Yamuna Aarti at 17th-century sandstone Keshi Ghat.",
        crowdTip: "Visit weekdays—Sundays and Ekadashi see 2x crowd surges."
      },
      {
        title: "Prem Mandir, ISKCON & Parikrama",
        morning: "Dawn 11 km Vrindavan Parikrama walk along shaded Yamuna perimeter.",
        afternoon: "Explore Shri Rangji Temple Dravidian gopuram & Krishna Balaram Mandir.",
        evening: "Illuminated marble carvings and musical fountain at Prem Mandir.",
        crowdTip: "Prem Mandir gardens are best visited right after dusk lighting."
      },
      {
        title: "Govardhan & Barsana Excursion",
        morning: "Half-day trip to Kusum Sarovar sandstone tank and Govardhan.",
        afternoon: "Visit Radha Rani hilltop temple in peaceful Barsana.",
        evening: "Return for quiet evening kirtan in Raman Reti.",
        crowdTip: "Kusum Sarovar is serene and photogenic in morning light."
      },
      {
        title: "Mathura Museum & Departure",
        morning: "Explore Mathura Government Museum's Kushana sculptures & Vishram Ghat.",
        afternoon: "Pack traditional Mathura peda in recyclable boxes.",
        evening: "Depart from Mathura Junction rail hub.",
        crowdTip: "Mathura Junction connects directly to Delhi and Agra in under 2 hours."
      }
    ]
  },
  {
    id: "rishikesh",
    name: "Rishikesh",
    state: "Uttarakhand",
    region: "North",
    category: "spiritual",
    categoryLabel: "Spiritual",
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
    weather: {
      humidity: "54%",
      terrain: "Foothills • 372m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 11, maxC: 24, cond: "Crisp & Sunny", note: "Clear Himalayan mornings, cool riverside nights; pack a light fleece." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 21, maxC: 35, cond: "Warm Valley Breeze", note: "Ideal for white-water rafting; carry breathable cottons." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 23, maxC: 31, cond: "Lush & Rainy", note: "Rafting closes seasonally; focus on yoga ashrams and cafe retreats." }
      }
    },
    ecoInsights: [
      "Walk or rent an e-bicycle between Tapovan, Laxman Jhula, and Ram Jhula.",
      "Carry a refillable steel bottle—filtered water ATMs operate near Triveni Ghat.",
      "Choose certified low-impact rafting operators who run riverbank cleanups."
    ],
    days: [
      {
        title: "Ghats, Ashram Trails & Evening Aarti",
        morning: "Sunrise riverside meditation near Swarg Ashram and walk across Ram Jhula.",
        afternoon: "Sattvic lunch in Tapovan followed by the Beatles Ashram mural trail.",
        evening: "Attend Parmarth Niketan Ganga Aarti from the quieter eastern steps.",
        crowdTip: "Arrive at Parmarth steps 35 mins early to avoid walkway bottlenecks."
      },
      {
        title: "Himalayan Rapids & Waterfall Trek",
        morning: "Guided 16 km Shivpuri-to-Nim Beach rafting stretch with certified guides.",
        afternoon: "Forest hike to Neer Garh Waterfall and local Garhwali thali.",
        evening: "Sunset herbal tea overlooking the emerald Ganga bend.",
        crowdTip: "Start Neer Garh trek before 8:30 AM for peaceful plunge pools."
      },
      {
        title: "Kunjapuri Sunrise & Craft Village",
        morning: "Pre-dawn EV drive to Kunjapuri Devi Temple for panoramic snow-peak sunrise.",
        afternoon: "Visit local handloom & Ayurvedic herb workshops in Muniki Reti.",
        evening: "Sound-healing or restorative yoga session by the river.",
        crowdTip: "Weekday mornings at Kunjapuri see 60% fewer vehicles than weekends."
      },
      {
        title: "Rajaji Buffer Forest & Slow Farewell",
        morning: "Early bird-watching safari along the Chilla range buffer of Rajaji Park.",
        afternoon: "Riverside cafe journaling and eco-souvenir shopping.",
        evening: "Depart via Haridwar electric shuttle or Dehradun Airport.",
        crowdTip: "Book the 6:30 AM forest gate entry for peak wildlife sightings."
      }
    ]
  },
  {
    id: "haridwar",
    name: "Haridwar",
    state: "Uttarakhand",
    region: "North",
    category: "spiritual",
    categoryLabel: "Spiritual",
    summary: "Gateway to the Garhwal Himalayas where the Ganga meets the plains at Har Ki Pauri.",
    tags: ["Har Ki Pauri", "Ganga Aarti", "Hilltop Temples"],
    crowdPercent: 69,
    quietWindow: "05:30 – 08:00 AM",
    hourlyCrowd: [30, 62, 72, 66, 88, 52],
    ecoScore: 4.3,
    ecoHighlight: "Biodegradable leaf-diya offerings & electric city buses",
    bestSeason: "Oct – Apr",
    palette: ["#155e75", "#ea580c", "#fde047"],
    motif: "spiritual-ghats",
    tierRates: {
      backpacker: { stay: 650, food: 450, transit: 250, activity: 350 },
      comfort: { stay: 2400, food: 1000, transit: 650, activity: 700 },
      luxury: { stay: 7200, food: 2200, transit: 1700, activity: 1500 }
    },
    weather: {
      humidity: "52%",
      terrain: "Ganga Foothill • 314m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 9, maxC: 24, cond: "Cool & Sacred", note: "Brisk Himalayan river breeze at dusk; pack a light sweater." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 22, maxC: 37, cond: "Warm Plains", note: "Evening dips at the ghats offer relief from afternoon heat." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 24, maxC: 32, cond: "Monsoon Showers", note: "Fast-flowing Ganga; watch evening aarti from raised platforms." }
      }
    },
    ecoInsights: [
      "Float zero-plastic leaf diyas without polythene or foil cups.",
      "Hike the shaded Shivalik trails to Mansa Devi instead of waiting in cable-car queues.",
      "Take shared electric tempos along the Haridwar–Rishikesh corridor."
    ],
    days: [
      {
        title: "Har Ki Pauri & Mansa Devi",
        morning: "Early morning dip and stroll at Har Ki Pauri before midday pilgrims arrive.",
        afternoon: "Hike up to Mansa Devi hilltop shrine & sample hot aloo-puri in Bara Bazaar.",
        evening: "Watch thousands of diyas float during Har Ki Pauri Ganga Aarti.",
        crowdTip: "Cross to Malviya Island side for clearer Aarti views and breathing room."
      },
      {
        title: "Chandi Devi & Shantikunj",
        morning: "Walk the serene forest trail up Neel Parvat to Chandi Devi Temple.",
        afternoon: "Tour Shantikunj ashram herbal gardens and Daksha Mahadev Temple in Kankhal.",
        evening: "Quiet river meditation along Neel Dhara Pakshi Vihar.",
        crowdTip: "Kankhal ghats are 70% quieter than Har Ki Pauri."
      },
      {
        title: "Rajaji National Park Safari",
        morning: "Dawn elephant-corridor safari in Rajaji's Chilla Range.",
        afternoon: "Riverside lunch and Ayurvedic clinic visit.",
        evening: "Evening Shatabdi rail departure.",
        crowdTip: "Chilla range closes mid-June to mid-November during monsoon."
      },
      {
        title: "Sapt Rishi Ashram & Departure",
        morning: "Visit tranquil Sapt Rishi Ashram where the Ganga splits into seven streams.",
        afternoon: "Pick up local Ayurvedic teas and Rudraksha crafts.",
        evening: "Depart via Haridwar Junction.",
        crowdTip: "Sapt Rishi ghats stay serene all morning."
      }
    ]
  },
  {
    id: "mussoorie",
    name: "Mussoorie",
    state: "Uttarakhand",
    region: "North",
    category: "hills",
    categoryLabel: "Hill Stations",
    summary: "Queen of the Hills overlooking the Doon Valley with cedar walks, Landour bakeries, and ridge trails.",
    tags: ["Landour Walks", "Doon Views", "Heritage Hill"],
    crowdPercent: 57,
    quietWindow: "06:30 – 09:30 AM",
    hourlyCrowd: [22, 48, 66, 62, 70, 34],
    ecoScore: 4.4,
    ecoHighlight: "Pedestrian-only Landour Chakkar & Camel's Back heritage path",
    bestSeason: "Mar – Jun, Sep – Nov",
    palette: ["#1e4620", "#3a7d44", "#c9e4ca"],
    motif: "tea-hills",
    tierRates: {
      backpacker: { stay: 850, food: 600, transit: 400, activity: 400 },
      comfort: { stay: 3300, food: 1350, transit: 950, activity: 850 },
      luxury: { stay: 10500, food: 2900, transit: 2200, activity: 1800 }
    },
    weather: {
      humidity: "63%",
      terrain: "Garhwal Ridge • 2,005m",
      seasons: {
        peak: { label: "Peak (Mar–Jun)", minC: 11, maxC: 25, cond: "Crisp Mountain Air", note: "Pleasant escape from plains heat; light jacket needed at night." },
        shoulder: { label: "Shoulder (Sep–Nov)", minC: 6, maxC: 19, cond: "Crystal Snow Peaks", note: "Best post-monsoon visibility of Gangotri & Kedarnath ranges." },
        monsoon: { label: "Winter/Monsoon (Dec–Feb, Jul–Aug)", minC: 1, maxC: 15, cond: "Mist or Snow", note: "Occasional Jan snowfall on Lal Tibba; misty monsoon trails." }
      }
    },
    ecoInsights: [
      "Stay in walkable Landour or Sister's Bazaar to avoid Mall Road weekend jams.",
      "Explore Jabarkhet Wildlife Reserve—a private conservation forest with guided eco-trails.",
      "Take shared EVs or walk the 3 km Camel's Back Road."
    ],
    days: [
      {
        title: "Camel's Back Road & Lal Tibba",
        morning: "Sunrise walk along pine-scented Camel's Back Road.",
        afternoon: "Hike up to Landour's Lal Tibba viewpoint and enjoy wood-fired bakery treats.",
        evening: "Watch the winterline sunset glow above the Doon Valley.",
        crowdTip: "Landour Chakkar loop stays peaceful and shaded before 10:30 AM."
      },
      {
        title: "Jabarkhet Nature Reserve & Cloud's End",
        morning: "Guided biodiversity hike in Jabarkhet Wildlife Reserve.",
        afternoon: "Picnic lunch and forest walk out to Cloud's End heritage bungalow.",
        evening: "Stroll quiet Library Bazaar bookshops.",
        crowdTip: "Cloud's End receives far fewer crowds than Kempty Falls."
      },
      {
        title: "George Everest Peak & Benog Sanctuary",
        morning: "Trek up to Sir George Everest's Observatory & Benog Wildlife Sanctuary.",
        afternoon: "Visit Kempty or quieter Mossy Falls woodland trail.",
        evening: "Cozy Garhwali dinner overlooking valley lights.",
        crowdTip: "Start George Everest ridge climb at 7:00 AM for clear Himalayan views."
      },
      {
        title: "Company Garden & Dehradun Descent",
        morning: "Morning stroll through Soham Heritage & Art Centre.",
        afternoon: "Pick up locally made jam and cheddar from Landour.",
        evening: "Descend to Dehradun railway station or airport.",
        crowdTip: "Mid-afternoon descent avoids Dehradun–Mussoorie evening bottlenecks."
      }
    ]
  },
  {
    id: "nainital",
    name: "Nainital",
    state: "Uttarakhand",
    region: "North",
    category: "hills",
    categoryLabel: "Hill Stations",
    summary: "Emerald Kumaon lake town framed by oak forests, paddle boats, and quiet Bhimtal-Sattal circuits.",
    tags: ["Naini Lake", "Kumaon Oaks", "Birding"],
    crowdPercent: 59,
    quietWindow: "06:30 – 09:30 AM",
    hourlyCrowd: [24, 52, 68, 63, 72, 36],
    ecoScore: 4.4,
    ecoHighlight: "Non-motorized rowboats on Naini Lake & Sattal birding trails",
    bestSeason: "Mar – Jun, Oct – Dec",
    palette: ["#0f5132", "#198754", "#a3cfbb"],
    motif: "mountains-river",
    tierRates: {
      backpacker: { stay: 800, food: 550, transit: 400, activity: 400 },
      comfort: { stay: 3000, food: 1200, transit: 900, activity: 850 },
      luxury: { stay: 9400, food: 2600, transit: 2100, activity: 1800 }
    },
    weather: {
      humidity: "65%",
      terrain: "Kumaon Hills • 2,084m",
      seasons: {
        peak: { label: "Peak (Mar–Jun)", minC: 11, maxC: 26, cond: "Breezy Lake Air", note: "Ideal boating weather; cool evenings around Thandi Sadak." },
        shoulder: { label: "Shoulder (Oct–Dec)", minC: 4, maxC: 18, cond: "Golden Autumn", note: "Sharp Nanda Devi views from Snow View & Naina Peak." },
        monsoon: { label: "Winter/Monsoon (Jan–Feb, Jul–Sep)", minC: 1, maxC: 16, cond: "Snow or Mist", note: "Occasional snowfall in Jan; dense monsoon clouds in Jul–Aug." }
      }
    },
    ecoInsights: [
      "Walk vehicle-free Thandi Sadak along the northern lake shore.",
      "Visit Pangot and Sattal for world-class Kumaon Himalayan birding.",
      "Choose non-motorized wooden paddle/row boats on Naini & Naukuchiatal."
    ],
    days: [
      {
        title: "Naini Lake & Naina Peak",
        morning: "Morning rowboat glide on calm Naini Lake & walk along Thandi Sadak.",
        afternoon: "Hike through rhododendrons up to Naina Peak (China Peak) summit.",
        evening: "Bhotia market stroll & steaming momos by the flats.",
        crowdTip: "Naini Peak trail stays under 20% occupancy before 10:00 AM."
      },
      {
        title: "Pangot Birding Sanctuary",
        morning: "Dawn drive to Pangot oak forests—spot Himalayan griffons & koklass pheasants.",
        afternoon: "Kumaoni bhatt-ki-churkani lunch at a village homestay.",
        evening: "Sunset from Kilbury Road quiet lookout.",
        crowdTip: "Pangot offers pure wilderness just 15 km from town."
      },
      {
        title: "Sattal, Bhimtal & Naukuchiatal",
        morning: "Explore interconnected forest lakes of Sattal by kayak or foot.",
        afternoon: "Visit Bhimtal's island aquarium & Butterfly Research Centre.",
        evening: "Quiet lakeside tea at Naukuchiatal.",
        crowdTip: "Sattal's forest lakes are blissfully uncrowded on weekdays."
      },
      {
        title: "Tiffin Top & Kathgodam Return",
        morning: "Early pony-free walk up to Dorothy's Seat (Tiffin Top).",
        afternoon: "Pick up locally woven Kumaoni woolens and buransh squash.",
        evening: "Board Shatabdi from Kathgodam.",
        crowdTip: "Tiffin Top at 7:30 AM rewards walkers with tranquil forest silence."
      }
    ]
  },
  {
    id: "kedarnath",
    name: "Kedarnath",
    state: "Uttarakhand",
    region: "North",
    category: "spiritual",
    categoryLabel: "Spiritual",
    summary: "High-altitude stone Jyotirlinga shrine at 3,583m beneath snow-clad Kedarnath Dome peaks.",
    tags: ["Char Dham", "16km Trek", "High Himalayas"],
    crowdPercent: 64,
    quietWindow: "04:30 – 07:00 AM",
    hourlyCrowd: [38, 68, 76, 62, 70, 40],
    ecoScore: 4.5,
    ecoHighlight: "Mandakini valley waste-free trek & solar trail shelters",
    bestSeason: "May – Jun, Sep – Oct",
    palette: ["#1e293b", "#475569", "#f8fafc"],
    motif: "ladakh-peaks",
    tierRates: {
      backpacker: { stay: 1100, food: 600, transit: 700, activity: 300 },
      comfort: { stay: 3200, food: 1150, transit: 1400, activity: 600 },
      luxury: { stay: 9500, food: 2200, transit: 3500, activity: 1200 }
    },
    weather: {
      humidity: "61%",
      terrain: "Glacial Valley • 3,583m",
      seasons: {
        peak: { label: "Peak (May–Jun)", minC: 2, maxC: 15, cond: "Cold Alpine Sun", note: "Temple opens late April/May; pack down jacket & rain poncho." },
        shoulder: { label: "Shoulder (Sep–Oct)", minC: -2, maxC: 12, cond: "Crystal Skies", note: "Post-monsoon clarity with dramatic snow peaks and calmer queues." },
        monsoon: { label: "Monsoon/Winter (Jul–Aug, Nov–Apr)", minC: -10, maxC: 8, cond: "Rain / Snow Closure", note: "Shrine closes Nov–Apr for heavy snow; July–Aug has landslide risks." }
      }
    },
    ecoInsights: [
      "Walk the 16 km Gaurikund–Kedarnath trail at a steady pace; carry out all wrappers.",
      "Register online for Uttarakhand Char Dham Yatra biometric slot beforehand.",
      "Pack reusable rain ponchos and water flasks—trail water ATMs are available."
    ],
    days: [
      {
        title: "Sonprayag & Gaurikund Base",
        morning: "Arrive via Rudraprayag confluence along the turquoise Mandakini river.",
        afternoon: "Complete biometric check at Sonprayag & stay near Gaurikund.",
        evening: "Early rest and gear check for the dawn Himalayan ascent.",
        crowdTip: "Stay in Gaurikund/Sonprayag to start the trek before 5:30 AM."
      },
      {
        title: "16 km Ascent to Kedarnath",
        morning: "Begin Gaurikund trek via Jungle Chatti and Bheembali waterfalls.",
        afternoon: "Cross Lincholi alpine meadows into Kedarnath shrine valley.",
        evening: "Attend evening Rudrabhishek & Aarti facing snow-lit peaks.",
        crowdTip: "Mid-September weekdays offer crisp views with 40% fewer pilgrims."
      },
      {
        title: "Dawn Darshan & Bhairavnath Ridge",
        morning: "4:30 AM temple darshan followed by climb to Bhairavnath Temple ridge.",
        afternoon: "Begin gentle descent back through glacial valleys to Gaurikund.",
        evening: "Rest in Guptkashi or Sonprayag eco-stays.",
        crowdTip: "Bhairavnath ridge overlooks the entire valley with minimal crowd."
      },
      {
        title: "Triyuginarayan & Rudraprayag",
        morning: "Visit serene Triyuginarayan stone temple before heading downstream.",
        afternoon: "Lunch overlooking Alaknanda–Mandakini sangam.",
        evening: "Return toward Rishikesh/Haridwar.",
        crowdTip: "Triyuginarayan village stays quiet throughout the season."
      }
    ]
  },
  {
    id: "valley-of-flowers",
    name: "Valley of Flowers",
    state: "Uttarakhand",
    region: "North",
    category: "wildlife",
    categoryLabel: "Wildlife",
    summary: "UNESCO alpine meadow blooming with 600+ rare Himalayan wildflowers, blue poppies, and snow peaks.",
    tags: ["UNESCO Park", "Alpine Blooms", "Zero-Plastic Trek"],
    crowdPercent: 32,
    quietWindow: "07:00 – 10:00 AM",
    hourlyCrowd: [18, 36, 44, 30, 22, 10],
    ecoScore: 4.9,
    ecoHighlight: "Strict no-overnight-stay conservation zone & trail plastic deposit",
    bestSeason: "Jul – Sep",
    palette: ["#1b4332", "#74c69d", "#f472b6"],
    motif: "tea-hills",
    tierRates: {
      backpacker: { stay: 900, food: 550, transit: 650, activity: 450 },
      comfort: { stay: 2800, food: 1100, transit: 1350, activity: 850 },
      luxury: { stay: 7600, food: 2100, transit: 2600, activity: 1600 }
    },
    weather: {
      humidity: "79%",
      terrain: "Alpine Meadow • 3,658m",
      seasons: {
        peak: { label: "Peak Bloom (Mid-Jul–Aug)", minC: 7, maxC: 17, cond: "Misty & Blooming", note: "Peak brahma kamal & blue poppy blooms; expect afternoon drizzle." },
        shoulder: { label: "Shoulder (Jun, Sep)", minC: 4, maxC: 16, cond: "Crisp & Clear", note: "Early June shows melting glaciers; September brings golden autumn hues." },
        monsoon: { label: "Closed (Oct–May)", minC: -8, maxC: 6, cond: "Snowbound", note: "National Park remains closed under deep winter snow." }
      }
    },
    ecoInsights: [
      "Park rules forbid overnight camping inside the valley—stay in eco-lodges at Ghangaria.",
      "Pay the refundable plastic-bottle deposit at Govindghat checkpost.",
      "Stay strictly on the paved stone path so delicate orchids aren't trampled."
    ],
    days: [
      {
        title: "Govindghat to Ghangaria Trek",
        morning: "Start from Pulna near Govindghat along the roaring Pushpawati river.",
        afternoon: "Complete the 10 km forested climb to Ghangaria base village.",
        evening: "Rest early and get your National Park entry permit ready.",
        crowdTip: "Start from Pulna by 7:00 AM to beat midday rain showers."
      },
      {
        title: "Valley of Flowers Exploration",
        morning: "Enter the park gate at 7:00 AM sharp across glacial streams into the meadow.",
        afternoon: "Walk past Tipra Kharak & Joan Legge's memorial surrounded by blooms.",
        evening: "Exit valley by 4:30 PM back to Ghangaria for hot Garhwali dinner.",
        crowdTip: "Walking 2 km deeper past the main signboard yields untouched flower carpets."
      },
      {
        title: "Hemkund Sahib Glacial Lake",
        morning: "Ascend 6 km to high-altitude Hemkund Sahib & Lokpal Lake (4,329m).",
        afternoon: "Spot rare Brahma Kamal flowers along rocky alpine slopes.",
        evening: "Descend to Ghangaria for warm ginger tea.",
        crowdTip: "Acclimatized legs from Day 2 make Hemkund much easier."
      },
      {
        title: "Return to Joshimath / Badrinath",
        morning: "Gentle descent back down to Pulna and Govindghat.",
        afternoon: "Optional visit to Mana—India's border village near Badrinath.",
        evening: "Overnight rest in Joshimath or Pipalkoti.",
        crowdTip: "Return trail before noon is cool and shaded."
      }
    ]
  },
  {
    id: "shimla",
    name: "Shimla",
    state: "Himachal Pradesh",
    region: "North",
    category: "hills",
    categoryLabel: "Hill Stations",
    summary: "Heritage Kalka–Shimla toy-train town of pine ridges, Viceregal architecture, and Mashobra walks.",
    tags: ["UNESCO Toy Train", "Heritage Ridge", "Pine Trails"],
    crowdPercent: 61,
    quietWindow: "06:30 – 09:30 AM",
    hourlyCrowd: [24, 52, 68, 64, 76, 38],
    ecoScore: 4.4,
    ecoHighlight: "Vehicle-free Mall & Ridge pedestrian core + UNESCO mountain rail",
    bestSeason: "Mar – Jun, Oct – Jan",
    palette: ["#1e3a5f", "#2d6a4f", "#d8f3dc"],
    motif: "tea-hills",
    tierRates: {
      backpacker: { stay: 850, food: 550, transit: 400, activity: 400 },
      comfort: { stay: 3200, food: 1300, transit: 900, activity: 850 },
      luxury: { stay: 10800, food: 2900, transit: 2200, activity: 1900 }
    },
    weather: {
      humidity: "60%",
      terrain: "Deodar Ridge • 2,276m",
      seasons: {
        peak: { label: "Peak (Mar–Jun)", minC: 12, maxC: 26, cond: "Pleasant & Piney", note: "Warm sunny afternoons, cool cedar-scented evenings." },
        shoulder: { label: "Shoulder (Oct–Dec)", minC: 3, maxC: 18, cond: "Crisp Winter Sun", note: "Clear skies and occasional Dec/Jan snowfall." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 14, maxC: 22, cond: "Cloudy & Misty", note: "Clouds drift right across The Ridge; peaceful off-season." }
      }
    },
    ecoInsights: [
      "Arrive via the UNESCO Kalka–Shimla narrow-gauge toy train through 102 tunnels.",
      "Walk the pedestrian Heritage Zone from Viceregal Lodge to Jakhoo.",
      "Explore Mashobra and Craignano forest reserves instead of crowded Kufri."
    ],
    days: [
      {
        title: "Toy Train Arrival & Heritage Ridge",
        morning: "Ride the Kalka–Shimla mountain railway through pine viaducts.",
        afternoon: "Stroll vehicle-free Mall Road, Gaiety Theatre, and Christ Church.",
        evening: "Watch sunset illuminate the Himalayan skyline from Scandal Point.",
        crowdTip: "Morning Ridge walk at 7:00 AM is crisp and serene."
      },
      {
        title: "Viceregal Lodge & Jakhoo Cedar Trail",
        morning: "Tour Indian Institute of Advanced Study (Viceregal Lodge) lawns.",
        afternoon: "Walk Summer Hill forest path and ascend Jakhoo Hill trail.",
        evening: "Warm Pahadi siddu dinner at a heritage cafe.",
        crowdTip: "Use the forest footpath up Jakhoo instead of waiting for taxis."
      },
      {
        title: "Mashobra & Craignano Reserve",
        morning: "Short ride to quiet Mashobra Reserve Forest Sanctuary.",
        afternoon: "Picnic amidst Himalayan oaks and apple orchards.",
        evening: "Sunset ridge walk at Naldehra golf glade.",
        crowdTip: "Mashobra has <20% of Kufri's weekend vehicle load."
      },
      {
        title: "Chadwick Falls & Departure",
        morning: "Morning nature walk down to Chadwick Falls in Glen Forest.",
        afternoon: "Browse Lakkar Bazaar for traditional wooden crafts.",
        evening: "Depart via Shimla rail or Chandigarh highway.",
        crowdTip: "Glen Forest stays quiet and cool even in May."
      }
    ]
  },
  {
    id: "manali",
    name: "Manali",
    state: "Himachal Pradesh",
    region: "North",
    category: "hills",
    categoryLabel: "Hill Stations",
    summary: "Kullu Valley cedar woods, Old Manali trails, Solang alpine slopes, and gateway to Lahaul.",
    tags: ["Deodar Forests", "Old Manali", "Alpine Trails"],
    crowdPercent: 62,
    quietWindow: "06:30 – 09:30 AM",
    hourlyCrowd: [24, 54, 70, 64, 72, 34],
    ecoScore: 4.5,
    ecoHighlight: "Community trail cleanups & electric Volvo corridor from Delhi",
    bestSeason: "Mar – Jun, Oct – Jan",
    palette: ["#1b4332", "#40916c", "#e0fbfc"],
    motif: "mountains-river",
    tierRates: {
      backpacker: { stay: 800, food: 550, transit: 450, activity: 500 },
      comfort: { stay: 3100, food: 1300, transit: 1050, activity: 1100 },
      luxury: { stay: 9800, food: 2700, transit: 2300, activity: 2200 }
    },
    weather: {
      humidity: "61%",
      terrain: "Beas Valley • 2,050m",
      seasons: {
        peak: { label: "Peak (Apr–Jun)", minC: 10, maxC: 25, cond: "Sunny Alpine", note: "Apple blossoms and open high passes; cool river breezes." },
        shoulder: { label: "Shoulder (Oct–Nov)", minC: 3, maxC: 18, cond: "Golden Orchards", note: "Autumn apple harvest and crystal-clear Hanuman Tibba peaks." },
        monsoon: { label: "Winter/Monsoon (Dec–Feb, Jul–Aug)", minC: -4, maxC: 14, cond: "Snow or Rain", note: "Heavy snow in Solang/Atal Tunnel Jan–Feb; monsoon landslide caution Jul–Aug." }
      }
    },
    ecoInsights: [
      "Stay in Old Manali, Vashisht, or Sethan village for walkable forest access.",
      "Travel overnight on state Volvo/electric buses to cut individual car emissions.",
      "Pack reusable insulated bottles; refill stations run in Old Manali cafes."
    ],
    days: [
      {
        title: "Old Manali & Hadimba Cedar Forest",
        morning: "Morning walk under towering deodars at Hadimba Devi pagoda temple.",
        afternoon: "Cross Manalsu river to Old Manali cafes & Manu Temple ridge.",
        evening: "Soak in natural Vashisht thermal springs or riverfront stroll.",
        crowdTip: "Hadimba forest paths are serene before 9:00 AM."
      },
      {
        title: "Jogini Falls & Naggar Castle",
        morning: "Trek the ridge trail from Vashisht to cascading Jogini Waterfall.",
        afternoon: "Drive down to Naggar Castle and Roerich Art Gallery overlooking Kullu.",
        evening: "Taste local trout & Kullu siddu in quiet Naggar.",
        crowdTip: "Naggar receives far fewer crowds than Solang Valley."
      },
      {
        title: "Solang Valley & Atal Tunnel Lahaul",
        morning: "Early crossing through Atal Tunnel into dramatic Sissu waterfall valley.",
        afternoon: "Easy meadow walk near Solang ropeway or Sethan igloo village.",
        evening: "Return to Old Manali before dusk traffic.",
        crowdTip: "Enter Atal Tunnel before 8:30 AM to avoid weekend lane queues."
      },
      {
        title: "Van Vihar & Slow Departure",
        morning: "Quiet walk inside Van Vihar cedar reserve beside the Beas.",
        afternoon: "Pick up authentic Kullu handloom shawls from Bhuttico cooperative.",
        evening: "Overnight Volvo back to Delhi/Chandigarh.",
        crowdTip: "Bhuttico cooperative guarantees genuine local wool craft."
      }
    ]
  },
  {
    id: "spiti-valley",
    name: "Spiti Valley",
    state: "Himachal Pradesh",
    region: "North",
    category: "adventure",
    categoryLabel: "Adventure",
    summary: "High-altitude cold desert of 1,000-year-old Key Monastery, fossil villages, and starlit passes.",
    tags: ["Cold Desert", "Key Monastery", "Zero-Waste Stays"],
    crowdPercent: 25,
    quietWindow: "06:30 – 10:30 AM",
    hourlyCrowd: [14, 28, 34, 28, 22, 12],
    ecoScore: 4.9,
    ecoHighlight: "Ecosphere mud homestays & community plastic-ban conservation",
    bestSeason: "May – Oct",
    palette: ["#3d2c2e", "#8b5e3c", "#d6ccc2"],
    motif: "ladakh-peaks",
    tierRates: {
      backpacker: { stay: 950, food: 600, transit: 950, activity: 500 },
      comfort: { stay: 2900, food: 1200, transit: 2200, activity: 950 },
      luxury: { stay: 7800, food: 2200, transit: 3800, activity: 1800 }
    },
    weather: {
      humidity: "24%",
      terrain: "Trans-Himalaya • 3,800m",
      seasons: {
        peak: { label: "Peak (Jun–Sep)", minC: 5, maxC: 21, cond: "Clear High Desert", note: "Both Shimla & Manali routes open; strong UV and chilly nights." },
        shoulder: { label: "Shoulder (May, Oct)", minC: -4, maxC: 14, cond: "Crisp & Dramatic", note: "Kunzum Pass may be snow-bound; Kinnaur–Kaza route stays open." },
        monsoon: { label: "Winter (Nov–Apr)", minC: -20, maxC: 2, cond: "Deep Freeze", note: "Snow-leopard expedition season via Kinnaur only; sub-zero homestays." }
      }
    },
    ecoInsights: [
      "Carry a SteriPEN or refill boiled water at Kaza solar stations—never buy PET bottles in Spiti.",
      "Stay in traditional mud-brick family homestays in Langza, Komic, or Kibber.",
      "Respect dry-composting toilets built to conserve scarce glacial water."
    ],
    days: [
      {
        title: "Kaza Acclimatization & Key Monastery",
        morning: "Arrive via Kinnaur/Kunzum and hydrate well at 3,800m in Kaza.",
        afternoon: "Visit iconic hilltop Key Monastery & Chicham suspension bridge.",
        evening: "Warm sea-buckthorn tea and early rest.",
        crowdTip: "Key Monastery chanting at 6:30 AM is uncrowded and unforgettable."
      },
      {
        title: "Langza, Hikkim & Komic Loop",
        morning: "Drive/trek to fossil-rich Langza Buddha statue overlooking Chau Chau Kang Nilda.",
        afternoon: "Post postcards from Hikkim (highest post office) and lunch at Komic (4,587m).",
        evening: "Home-cooked thukpa in a solar-heated Langza homestay.",
        crowdTip: "Move slowly at 4,500m+ to avoid altitude fatigue."
      },
      {
        title: "Pin Valley & Mudh Village",
        morning: "Enter Pin Valley National Park—home to Himalayan ibex and snow leopards.",
        afternoon: "Walk past emerald barley terraces in tranquil Mudh village.",
        evening: "Milky Way astrophotography above Spiti river.",
        crowdTip: "Pin Valley receives <15% occupancy even in June."
      },
      {
        title: "Tabo Mud Monastery & Dhankar",
        morning: "Climb to cliff-perched Dhankar Monastery & hidden Dhankar Lake.",
        afternoon: "Tour 1,000-year-old adobe frescoes at Tabo Monastery.",
        evening: "Continue down into Kinnaur or Chandratal camp.",
        crowdTip: "Dhankar Lake morning hike offers mirror reflections of the valley."
      }
    ]
  },
  {
    id: "srinagar",
    name: "Srinagar (Dal Lake)",
    state: "Jammu & Kashmir",
    region: "North",
    category: "hills",
    categoryLabel: "Hill Stations",
    summary: "Mirror-still Dal & Nigeen lakes, terraced Mughal gardens, walnut woodcraft, and saffron fields.",
    tags: ["Dal Lake", "Mughal Gardens", "Shikara"],
    crowdPercent: 54,
    quietWindow: "06:00 – 08:30 AM",
    hourlyCrowd: [22, 48, 62, 58, 68, 30],
    ecoScore: 4.5,
    ecoHighlight: "Dal Lake weed-clearing eco-drives & quiet Nigeen houseboats",
    bestSeason: "Apr – Oct",
    palette: ["#0f4c5c", "#2b9348", "#f9c74f"],
    motif: "mountains-river",
    tierRates: {
      backpacker: { stay: 900, food: 600, transit: 450, activity: 500 },
      comfort: { stay: 3400, food: 1350, transit: 1000, activity: 1100 },
      luxury: { stay: 11200, food: 3000, transit: 2400, activity: 2200 }
    },
    weather: {
      humidity: "58%",
      terrain: "Kashmir Valley • 1,585m",
      seasons: {
        peak: { label: "Peak (Apr–Jun)", minC: 11, maxC: 26, cond: "Blooming Spring", note: "Tulip Garden in April and lush Mughal chinar terraces." },
        shoulder: { label: "Autumn (Sep–Nov)", minC: 4, maxC: 21, cond: "Golden Chinars", note: "Crimson chinar leaves & Pampore purple saffron harvest in Oct–Nov." },
        monsoon: { label: "Winter (Dec–Feb)", minC: -2, maxC: 9, cond: "Snow & Kahwa", note: "Snowy houseboats heated with traditional kangris and hot kahwa." }
      }
    },
    ecoInsights: [
      "Choose houseboats on peaceful Nigeen Lake or certified eco-sewage Dal clusters.",
      "Paddle a quiet hand-oared shikara at 6:00 AM to see the floating vegetable market.",
      "Respect Chashme Shahi natural spring sources and carry zero plastic."
    ],
    days: [
      {
        title: "Floating Market & Mughal Gardens",
        morning: "5:45 AM shikara glide through the Dal Lake floating flower & vegetable market.",
        afternoon: "Tour terraced Nishat Bagh, Shalimar Bagh, and Chashme Shahi springs.",
        evening: "Hot saffron kahwa on your cedar houseboat verandah.",
        crowdTip: "Nigeen Lake offers half the boat traffic of central Dal."
      },
      {
        title: "Old City & Pari Mahal",
        morning: "Explore Jamia Masjid's 370 deodar pillars and Shah Hamdan heritage woodwork.",
        afternoon: "Authentic Kashmiri wazwan or home-style haak lunch.",
        evening: "Sunset panorama from Pari Mahal overlooking Dal Lake.",
        crowdTip: "Pari Mahal gardens are calmest 1 hour before dusk."
      },
      {
        title: "Dachigam Buffer & Pampore Saffron",
        morning: "Nature walk near Dachigam National Park gateway.",
        afternoon: "Visit Pampore saffron karewas & local Pashmina spinning artisans.",
        evening: "Stroll Boulevard Road under glowing chinar trees.",
        crowdTip: "Look for GI-tagged Kashmiri Pashmina seals when shopping."
      },
      {
        title: "Shankaracharya Hill & Departure",
        morning: "Early morning climb to Shankaracharya Hill shrine for 360° valley views.",
        afternoon: "Pick up dried morels (guchhi), walnuts, and saffron.",
        evening: "Depart via Srinagar Airport.",
        crowdTip: "Allow 60 mins extra buffer for airport security screening."
      }
    ]
  },
  {
    id: "gulmarg",
    name: "Gulmarg",
    state: "Jammu & Kashmir",
    region: "North",
    category: "adventure",
    categoryLabel: "Adventure",
    summary: "Meadow of Flowers & India's premier powder-skiing bowl linked by the Apharwat Gondola.",
    tags: ["Apharwat Gondola", "Alpine Meadows", "Skiing"],
    crowdPercent: 48,
    quietWindow: "08:00 – 10:00 AM",
    hourlyCrowd: [20, 44, 62, 56, 40, 18],
    ecoScore: 4.5,
    ecoHighlight: "Zero-fuel cable-car ascent & fragile alpine meadow protection",
    bestSeason: "Dec – Mar (Snow), May – Sep (Meadows)",
    palette: ["#1e3a8a", "#60a5fa", "#f8fafc"],
    motif: "ladakh-peaks",
    tierRates: {
      backpacker: { stay: 1100, food: 650, transit: 600, activity: 950 },
      comfort: { stay: 4200, food: 1500, transit: 1300, activity: 1800 },
      luxury: { stay: 13500, food: 3200, transit: 2600, activity: 3000 }
    },
    weather: {
      humidity: "64%",
      terrain: "Pir Panjal • 2,650m",
      seasons: {
        peak: { label: "Snow Peak (Dec–Mar)", minC: -8, maxC: 4, cond: "Deep Powder", note: "World-class skiing/snowboarding; rent waterproof boots & thermals." },
        shoulder: { label: "Meadows (May–Sep)", minC: 9, maxC: 22, cond: "Wildflower Green", note: "Lush golf course walks, wild daisies, and clear Nanga Parbat views." },
        monsoon: { label: "Autumn (Oct–Nov)", minC: 0, maxC: 13, cond: "Crisp & Quiet", note: "Golden larches and pre-snow tranquility with low hotel rates." }
      }
    },
    ecoInsights: [
      "Pre-book official Gulmarg Gondola Phase 1 & 2 passes online—no middlemen needed.",
      "Walk the Outer Circle Pine Path instead of hiring motorized snowmobiles in meadows.",
      "Carry reusable water bottles to Apharwat ridge (4,200m)."
    ],
    days: [
      {
        title: "Outer Circle Walk & Kongdoori",
        morning: "Arrive from Srinagar/Tangmarg and stroll the pine-rimmed Outer Circle path.",
        afternoon: "Ride Gondola Phase 1 to Kongdoori bowl for views or beginner ski lessons.",
        evening: "Hot Kashmiri harissa or kahwa beside a bukhari wood stove.",
        crowdTip: "Board the very first 9:00 AM gondola cabin to skip queues."
      },
      {
        title: "Apharwat Peak (4,200m)",
        morning: "Ascend Phase 2 Gondola to Apharwat Ridge overlooking Pir Panjal glaciers.",
        afternoon: "Snowshoeing or summer wildflower ridge hike above Kongdoori.",
        evening: "Visit historic stone St. Mary's Church in the meadow.",
        crowdTip: "Check wind advisories before 8:30 AM—Phase 2 pauses during high gusts."
      },
      {
        title: "Alpather Lake & Strawberry Valley",
        morning: "Summer trek to frozen/emerald Alpather Lake or quiet Strawberry Valley.",
        afternoon: "Picnic lunch amid Himalayan blue pines.",
        evening: "Sunset walk overlooking Drung Waterfall valley.",
        crowdTip: "Strawberry Valley stays peaceful even when Gondola queues build."
      },
      {
        title: "Drung Cascades & Return",
        morning: "Stop at frozen/cascading Drung Waterfall near Tangmarg.",
        afternoon: "Artisan walnut-carving stop en route back to Srinagar.",
        evening: "Evening departure.",
        crowdTip: "Winter snow chains on 4x4 vehicles are mandatory beyond Tangmarg."
      }
    ]
  },
  {
    id: "leh-ladakh",
    name: "Leh-Ladakh",
    state: "Ladakh",
    region: "North",
    category: "adventure",
    categoryLabel: "Adventure",
    summary: "High-altitude monasteries, glacial lakes, solar-heated mud homestays, and stark trans-Himalayan passes.",
    tags: ["High Altitude", "Solar Stays", "Pangong Lake"],
    crowdPercent: 38,
    quietWindow: "07:00 – 10:30 AM",
    hourlyCrowd: [20, 38, 49, 44, 39, 22],
    ecoScore: 4.8,
    ecoHighlight: "Passive-solar Ladakhi homestays & glacier-water conservation",
    bestSeason: "May – Sep",
    palette: ["#1d3557", "#457b9d", "#e9c46a"],
    motif: "ladakh-peaks",
    tierRates: {
      backpacker: { stay: 1000, food: 650, transit: 900, activity: 550 },
      comfort: { stay: 3600, food: 1450, transit: 2100, activity: 1100 },
      luxury: { stay: 10800, food: 3100, transit: 3800, activity: 2400 }
    },
    weather: {
      humidity: "28%",
      terrain: "High Altitude • 3,524m",
      seasons: {
        peak: { label: "Peak (Jun–Aug)", minC: 8, maxC: 24, cond: "Bright Alpine Sun", note: "All mountain passes open; strong UV—use SPF 50+ and hydrate." },
        shoulder: { label: "Shoulder (May, Sep)", minC: 2, maxC: 17, cond: "Crisp & Quiet", note: "Golden poplar trees in September and far fewer vehicles at Pangong." },
        monsoon: { label: "Winter (Oct–Apr)", minC: -14, maxC: 4, cond: "Sub-Zero Snow", note: "High passes close; winter wildlife & frozen-river specialists only." }
      }
    },
    ecoInsights: [
      "Spend Day 1 resting at 3,500m to acclimatize—avoid single-use plastic bottles.",
      "Refill at Dzomsa water stations in Leh Main Market.",
      "Stay in family-run solar homestays in Sham Valley or Nubra."
    ],
    days: [
      {
        title: "Acclimatization & Old Leh Heritage",
        morning: "Slow arrival, warm butter tea, and mandatory high-altitude rest.",
        afternoon: "Gentle stroll through Leh Old Town mud-brick alleys and museum.",
        evening: "Sunset from Shanti Stupa overlooking the Indus valley ring of peaks.",
        crowdTip: "Avoid strenuous climbs on Day 1 to acclimatize safely."
      },
      {
        title: "Indus Valley Monasteries",
        morning: "Attend early morning prayer chants at Thiksey Monastery (6:30 AM).",
        afternoon: "Visit Hemis Monastery museum and solar Druk White Lotus School.",
        evening: "Local Ladakhi skyu & thukpa dinner at a women-run kitchen.",
        crowdTip: "Thiksey dawn prayers are serene and virtually tour-bus free."
      },
      {
        title: "Khardung La & Nubra Sand Dunes",
        morning: "Cross Khardung La pass into green-and-silver Nubra Valley via shared carpool.",
        afternoon: "Explore Diskit Monastery & Hunder river dunes.",
        evening: "Stargazing under Bortle-1 dark skies from an apricot-orchard homestay.",
        crowdTip: "Leave Leh by 7:00 AM to cross Khardung La before convoy traffic."
      },
      {
        title: "Pangong Tso & Changthang Reflections",
        morning: "Drive the Shyok river route to sapphire Pangong Lake.",
        afternoon: "Shoreline walk at Spangmik away from central photo stands.",
        evening: "Overnight in zero-waste eco-tents or return via Chang La.",
        crowdTip: "Walk 1 km past the main parking zone along Pangong for total solitude."
      }
    ]
  },

  // ========================================================================
  // WEST & CENTRAL INDIA (8)
  // ========================================================================
  {
    id: "goa",
    name: "Goa",
    state: "Goa",
    region: "West",
    category: "beaches",
    categoryLabel: "Beaches",
    summary: "Palm-lined Arabian Sea coves, Latin Quarter Fontainhas heritage, spice farms, and Chorao mangroves.",
    tags: ["South Goa Coves", "Fontainhas", "Mangroves"],
    crowdPercent: 65,
    quietWindow: "06:30 – 09:30 AM",
    hourlyCrowd: [24, 48, 60, 56, 78, 54],
    ecoScore: 4.4,
    ecoHighlight: "Dr. Salim Ali mangrove birding & bicycle heritage trails in Divar",
    bestSeason: "Nov – Feb",
    palette: ["#0369a1", "#0d9488", "#f59e0b"],
    motif: "coastal-cliffs",
    tierRates: {
      backpacker: { stay: 900, food: 650, transit: 450, activity: 500 },
      comfort: { stay: 3600, food: 1500, transit: 1100, activity: 1200 },
      luxury: { stay: 12000, food: 3400, transit: 2500, activity: 2600 }
    },
    weather: {
      humidity: "74%",
      terrain: "Konkan Coast • 12m",
      seasons: {
        peak: { label: "Peak (Nov–Feb)", minC: 21, maxC: 31, cond: "Sunny & Breezy", note: "Ideal beach swims & outdoor dining; Dec–Jan sees highest crowds." },
        shoulder: { label: "Shoulder (Mar–May, Oct)", minC: 25, maxC: 34, cond: "Warm & Humid", note: "Quiet South Goa beaches and great boutique stay deals." },
        monsoon: { label: "Monsoon (Jun–Sep)", minC: 24, maxC: 29, cond: "Lush Green Rains", note: "Emerald Western Ghats & Dudhsagar falls; sea swimming closes." }
      }
    },
    ecoInsights: [
      "Choose tranquil South Goa (Agonda, Galgibaga turtle nesting beach, Palolem) over crowded north strips.",
      "Take the heritage ferry to Divar Island & Dr. Salim Ali Bird Sanctuary by bicycle.",
      "Use reef-safe mineral sunscreen and avoid plastic straws at beach shacks."
    ],
    days: [
      {
        title: "Fontainhas & Old Goa UNESCO Churches",
        morning: "Guided heritage walk through pastel Portuguese lanes of Fontainhas, Panjim.",
        afternoon: "Tour Basilica of Bom Jesus & Se Cathedral in Old Goa, then Goan fish curry lunch.",
        evening: "Ferry across Mandovi to serene Divar Island hills at dusk.",
        crowdTip: "Fontainhas is quietest and coolest between 7:30–9:30 AM."
      },
      {
        title: "Chorao Mangroves & Spice Plantation",
        morning: "Dawn kayak or birding boat around Dr. Salim Ali Bird Sanctuary on Chorao.",
        afternoon: "Guided organic spice farm walk in Ponda (kokum, nutmeg, cinnamon).",
        evening: "Sunset chill at quiet Ashwem or Miramar promenade.",
        crowdTip: "6:30 AM mangrove paddling avoids heat and spots kingfishers."
      },
      {
        title: "South Goa Coves & Cabo de Rama",
        morning: "Kayak across emerald Agonda or Cola Lagoon before midday.",
        afternoon: "Explore cliffside Cabo de Rama fort ruins overlooking the Arabian Sea.",
        evening: "Quiet candlelight dinner along Galgibaga turtle-conservation coast.",
        crowdTip: "Galgibaga and Butterfly Beach remain calm even in December."
      },
      {
        title: "Netravali Forest & Departure",
        morning: "Morning nature walk in Netravali Wildlife Sanctuary's bubbling lake.",
        afternoon: "Pick up cashew feni, kokum, and Azulejos ceramic tiles.",
        evening: "Depart via Madgaon Konkan Railway or Goa Airports.",
        crowdTip: "Konkan Railway offers one of India's most scenic green train rides."
      }
    ]
  },
  {
    id: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    region: "West",
    category: "beaches",
    categoryLabel: "Beaches",
    summary: "Victorian Gothic Art Deco ensemble, Elephanta sea caves, Marine Drive, and Sanjay Gandhi Park.",
    tags: ["UNESCO Art Deco", "Marine Drive", "Suburban Rail"],
    crowdPercent: 79,
    quietWindow: "06:30 – 09:00 AM",
    hourlyCrowd: [34, 76, 86, 80, 88, 60],
    ecoScore: 4.1,
    ecoHighlight: "Suburban rail & Aqua Line Metro + urban leopard forest reserve",
    bestSeason: "Nov – Feb",
    palette: ["#1e3a8a", "#0284c7", "#fbbf24"],
    motif: "coastal-cliffs",
    tierRates: {
      backpacker: { stay: 1100, food: 650, transit: 350, activity: 500 },
      comfort: { stay: 4200, food: 1600, transit: 850, activity: 1150 },
      luxury: { stay: 14500, food: 4000, transit: 2400, activity: 2600 }
    },
    weather: {
      humidity: "73%",
      terrain: "Konkan Islands • 14m",
      seasons: {
        peak: { label: "Peak (Nov–Feb)", minC: 19, maxC: 31, cond: "Pleasant Sea Breeze", note: "Comfortable for walking Fort, Colaba, and Bandra lanes." },
        shoulder: { label: "Shoulder (Mar–May, Oct)", minC: 24, maxC: 34, cond: "Warm & Humid", note: "Plan outdoor promenades after 5:00 PM." },
        monsoon: { label: "Monsoon (Jun–Sep)", minC: 24, maxC: 30, cond: "Iconic Sea Rains", note: "Dramatic Arabian Sea waves at Marine Drive; pack quick-dry gear." }
      }
    },
    ecoInsights: [
      "Use Mumbai Metro Line 3 & local trains outside peak 8:30–10:30 AM office rush.",
      "Walk the UNESCO Fort & Kala Ghoda Art Deco precinct—all landmarks lie within 2 km.",
      "Cycle inside Sanjay Gandhi National Park to the ancient Kanheri Buddhist caves."
    ],
    days: [
      {
        title: "Fort Heritage, Kala Ghoda & Marine Drive",
        morning: "Walk Gateway of India, Horniman Circle, and UNESCO Victorian Gothic Oval Maidan.",
        afternoon: "Explore Chhatrapati Shivaji Maharaj Vastu Sangrahalaya & Irani cafe lunch.",
        evening: "Join locals watching the sunset curve along Queen's Necklace (Marine Drive).",
        crowdTip: "Fort heritage lanes are breezy and photographic at 7:30 AM."
      },
      {
        title: "Elephanta Caves & Colaba",
        morning: "Catch the first 9:00 AM ferry from Gateway to UNESCO Elephanta Island rock-cut caves.",
        afternoon: "Return for coastal Malvani seafood or Parsi berry pulao in Ballard Estate.",
        evening: "Browse indie art galleries in Kala Ghoda.",
        crowdTip: "Elephanta Caves are closed on Mondays; take the earliest boat."
      },
      {
        title: "Kanheri Caves & Bandra Seaface",
        morning: "Morning cycle through Sanjay Gandhi National Park to 1st-century Kanheri Caves.",
        afternoon: "Explore Bandra street art, Ranwar heritage village & Mount Mary.",
        evening: "Watch golden dusk at Bandstand & Worli Sea Link promenade.",
        crowdTip: "SGNP forest opens at 7:30 AM—far cooler for cycling to Kanheri."
      },
      {
        title: "Bazaars, Dhobi Ghat & Departure",
        morning: "Walk Banganga sacred tank in quiet Walkeshwar & Mani Bhavan Gandhi museum.",
        afternoon: "Stop at Crawford Market heritage hall.",
        evening: "Depart via CSMT rail or Mumbai Airport.",
        crowdTip: "Banganga Tank feels worlds away from city traffic at dawn."
      }
    ]
  },
  {
    id: "ajanta-ellora",
    name: "Ajanta & Ellora Caves",
    state: "Maharashtra",
    region: "West",
    category: "heritage",
    categoryLabel: "Heritage",
    summary: "Twin UNESCO rock-cut marvels spanning 2nd-century BCE Buddhist murals and monolithic Kailasa Temple.",
    tags: ["Twin UNESCO", "Rock-Cut Marvels", "Ancient Murals"],
    crowdPercent: 43,
    quietWindow: "08:00 – 10:00 AM",
    hourlyCrowd: [20, 42, 54, 48, 36, 16],
    ecoScore: 4.6,
    ecoHighlight: "Mandatory CNG eco-buses inside Ajanta Gorge & zero-flash mural care",
    bestSeason: "Oct – Mar",
    palette: ["#5c3a21", "#a47148", "#d4a373"],
    motif: "stone-ruins",
    tierRates: {
      backpacker: { stay: 750, food: 500, transit: 500, activity: 450 },
      comfort: { stay: 2800, food: 1150, transit: 1100, activity: 950 },
      luxury: { stay: 8600, food: 2400, transit: 2300, activity: 1900 }
    },
    weather: {
      humidity: "45%",
      terrain: "Sahyadri Basalt • 568m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 12, maxC: 28, cond: "Mild & Clear", note: "Comfortable walking across vast basalt cave complexes." },
        shoulder: { label: "Shoulder (Apr–May)", minC: 23, maxC: 39, cond: "Hot & Dry", note: "Visit right at 8:00 AM opening; caves stay naturally cool inside." },
        monsoon: { label: "Monsoon (Jun–Sep)", minC: 22, maxC: 30, cond: "Lush Waterfalls", note: "Satkund waterfall cascades beside Ajanta horseshoe gorge." }
      }
    },
    ecoInsights: [
      "Note closures: Ajanta Caves close Mondays; Ellora Caves close Tuesdays.",
      "Take the official CNG shuttle bus up the Waghora river valley to Ajanta.",
      "Never use flash photography inside Ajanta to protect mineral-pigment frescoes."
    ],
    days: [
      {
        title: "Ellora Monolithic Caves & Daulatabad",
        morning: "Enter Ellora at 8:00 AM—marvel at top-down carved Cave 16 (Kailasa Temple).",
        afternoon: "Explore Buddhist (1–12) and Jain (30–34) caves via the park EV shuttle.",
        evening: "Stop at 12th-century Daulatabad hilltop fort & Bibi Ka Maqbara.",
        crowdTip: "Ellora Caves close Tuesdays; Cave 16 is quietest before 9:30 AM."
      },
      {
        title: "Ajanta Horseshoe Gorge",
        morning: "Early drive to Fardapur and board the CNG eco-bus to Ajanta Caves.",
        afternoon: "Study 2,000-year-old Jataka murals in Caves 1, 2, 16, and 17.",
        evening: "Walk to the upper viewpoint overlooking the Waghora horseshoe bend.",
        crowdTip: "Ajanta closes Mondays; hire an ASI-certified guide for mural context."
      },
      {
        title: "Lonar Crater Lake Excursion",
        morning: "Full-day eco-trip to Lonar meteoric basalt crater lake & ancient temple ring.",
        afternoon: "Guided geology & migratory bird walk along the crater rim.",
        evening: "Return to Chhatrapati Sambhajinagar for Himroo weaving visit.",
        crowdTip: "Lonar Crater receives <15% of Ellora's tourist numbers."
      },
      {
        title: "Paithani Silk & Departure",
        morning: "Visit local Paithani & Himroo handloom weaving studios.",
        afternoon: "Sample local Marathwada jowar bhakri & spicy thecha.",
        evening: "Depart via Vande Bharat train or airport.",
        crowdTip: "Chhatrapati Sambhajinagar connects directly to Mumbai via rail."
      }
    ]
  },
  {
    id: "rann-of-kutch",
    name: "Rann of Kutch",
    state: "Gujarat",
    region: "West",
    category: "adventure",
    categoryLabel: "Adventure",
    summary: "Vast gleaming white salt desert, Bhuj artisan mud bhungas, Harappan Dholavira, and wild asses.",
    tags: ["White Salt Desert", "Artisan Bhungas", "Dholavira"],
    crowdPercent: 39,
    quietWindow: "06:30 – 09:00 AM",
    hourlyCrowd: [16, 30, 38, 34, 64, 42],
    ecoScore: 4.5,
    ecoHighlight: "Community mud-bhunga homestays & renewable-energy desert belt",
    bestSeason: "Nov – Feb",
    palette: ["#1e293b", "#64748b", "#f1f5f9"],
    motif: "ladakh-peaks",
    tierRates: {
      backpacker: { stay: 1000, food: 550, transit: 700, activity: 550 },
      comfort: { stay: 3500, food: 1200, transit: 1500, activity: 1100 },
      luxury: { stay: 11500, food: 2600, transit: 2800, activity: 2200 }
    },
    weather: {
      humidity: "35%",
      terrain: "Salt Marsh • 10m",
      seasons: {
        peak: { label: "Peak (Nov–Feb)", minC: 10, maxC: 27, cond: "Dry White Salt", note: "Rann Utsav season; full-moon nights glow silver on salt crystals." },
        shoulder: { label: "Shoulder (Oct, Mar)", minC: 19, maxC: 35, cond: "Warm Horizon", note: "Water recedes in Oct revealing early salt crust with minimal crowds." },
        monsoon: { label: "Monsoon (Jun–Sep)", minC: 26, maxC: 35, cond: "Flooded Marsh", note: "Salt flat submerges into a seasonal inland sea; flamingos visit." }
      }
    },
    ecoInsights: [
      "Stay in locally owned Hodka or Gandhi-nu-Gam mud bhungas instead of mega-tents.",
      "Buy Rogan painting, Ajrakh block print, and copper bells directly from Nirona & Bhujodi.",
      "Do not drive private vehicles onto the fragile salt crust."
    ],
    days: [
      {
        title: "Bhuj Heritage & Bhujodi Craft Village",
        morning: "Arrive in Bhuj—visit Aina Mahal, Prag Mahal, and Smritivan earthquake memorial.",
        afternoon: "Meet national-award weavers in Bhujodi & Ajrakhpur natural-dye studios.",
        evening: "Check into a traditional circular mud-bhunga homestay near Hodka.",
        crowdTip: "Weekdays outside full-moon dates offer peaceful salt-flat horizons."
      },
      {
        title: "White Rann & Kala Dungar",
        morning: "Dawn walk onto the silent crystalline White Rann salt flats at Dhordo.",
        afternoon: "Ascend Kala Dungar (Black Hill) for panoramic views across India Bridge.",
        evening: "Moonrise or starlit Kutchi folk music over the white horizon.",
        crowdTip: "Sunrise on the White Rann has a fraction of sunset crowd traffic."
      },
      {
        title: "Dholavira Harappan City (Road to Heaven)",
        morning: "Drive the dramatic 30 km 'Road to Heaven' causeway across Khadir Bet.",
        afternoon: "Tour 4,500-year-old UNESCO Harappan Dholavira reservoirs & museum.",
        evening: "Sunset fossil walk along the northern salt rim.",
        crowdTip: "Dholavira stays remarkably serene and awe-inspiring."
      },
      {
        title: "Nirona Artisans & Mandvi Return",
        morning: "Visit Nirona village for rare Rogan painting & copper bell making.",
        afternoon: "Optional stop at Mandvi Shipyard & quiet Mandvi coastline.",
        evening: "Board night train from Bhuj Junction.",
        crowdTip: "Nirona artisan homes welcome direct respectful studio visits."
      }
    ]
  },
  {
    id: "statue-of-unity",
    name: "Statue of Unity",
    state: "Gujarat",
    region: "West",
    category: "heritage",
    categoryLabel: "Heritage",
    summary: "World's tallest monument in Ekta Nagar surrounded by Narmada River parks, Cactus Garden, and EV shuttles.",
    tags: ["182m Monument", "All-EV City", "Narmada Valley"],
    crowdPercent: 56,
    quietWindow: "08:00 – 10:00 AM",
    hourlyCrowd: [24, 52, 68, 62, 54, 24],
    ecoScore: 4.6,
    ecoHighlight: "India's first all-electric e-rickshaw & zero-fuel bus tourism town",
    bestSeason: "Oct – Mar",
    palette: ["#1e3a5f", "#0d9488", "#d97706"],
    motif: "mountains-river",
    tierRates: {
      backpacker: { stay: 900, food: 500, transit: 350, activity: 600 },
      comfort: { stay: 3100, food: 1150, transit: 700, activity: 1200 },
      luxury: { stay: 8900, food: 2400, transit: 1600, activity: 2100 }
    },
    weather: {
      humidity: "48%",
      terrain: "Narmada Gorge • 140m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 14, maxC: 29, cond: "Warm & Clear", note: "Comfortable for walking Valley of Flowers & Narmada gardens." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 25, maxC: 40, cond: "Hot Valley", note: "Book earliest 8:00 AM Viewing Gallery slot and evening cruise." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 24, maxC: 32, cond: "Overflowing Dam", note: "Satpura & Vindhya hills turn emerald; Sardar Sarovar dam overflows dramatically." }
      }
    },
    ecoInsights: [
      "Ekta Nagar operates free electric shuttle buses & women-driven pink e-autos everywhere.",
      "Walk the 12-hectare Butterfly Garden and Vishwa Van global flora grove.",
      "Pre-book Viewing Gallery tickets online—Monday is closed for maintenance."
    ],
    days: [
      {
        title: "Viewing Gallery, Museum & Laser Show",
        morning: "Take electric shuttle at 8:00 AM to Statue of Unity 153m Viewing Gallery.",
        afternoon: "Tour Sardar Patel Museum, Valley of Flowers, and Narmada riverfront.",
        evening: "Watch evening projection-mapping show & Narmada Maha Aarti.",
        crowdTip: "Closed Mondays; Tuesday–Thursday mornings have shortest elevator waits."
      },
      {
        title: "Cactus Garden, Miyawaki Forest & Cruise",
        morning: "Stroll geodesic Cactus & Butterfly Gardens along Narmada banks.",
        afternoon: "Explore Ekta Nursery native bamboo crafts & Miyawaki dense urban forest.",
        evening: "Sunset Ekta Cruise along the Narmada gorge.",
        crowdTip: "Miyawaki Forest and Arogya Van stay calm even on holidays."
      },
      {
        title: "Zarwani Waterfall & Shoolpaneshwar",
        morning: "Nature walk into Shoolpaneshwar Sanctuary to cascading Zarwani Waterfall.",
        afternoon: "Tribal organic millet lunch in nearby Garudeshwar.",
        evening: "Depart via Ekta Nagar electric-rail Vistadome to Ahmedabad/Vadodara.",
        crowdTip: "Vistadome glass-roof train offers sweeping Satpura valley views."
      },
      {
        title: "Champaner-Pavagadh UNESCO Detour",
        morning: "Stop en route at UNESCO Champaner-Pavagadh forts and stepwells.",
        afternoon: "Gujarati farsan & thali lunch in Vadodara.",
        evening: "Depart from Vadodara Junction.",
        crowdTip: "Champaner monuments are rich in architecture and lightly visited."
      }
    ]
  },
  {
    id: "khajuraho",
    name: "Khajuraho",
    state: "Madhya Pradesh",
    region: "Central",
    category: "heritage",
    categoryLabel: "Heritage",
    summary: "UNESCO Chandela sandstone temples famed for intricate sculpture, Raneh Canyon, and Ken Gharial Reserve.",
    tags: ["UNESCO Temples", "Raneh Canyon", "Cycling Town"],
    crowdPercent: 34,
    quietWindow: "06:00 – 09:00 AM",
    hourlyCrowd: [16, 36, 44, 38, 42, 20],
    ecoScore: 4.7,
    ecoHighlight: "Cycle-friendly heritage village & Ken River canyon conservation",
    bestSeason: "Oct – Mar",
    palette: ["#7c2d12", "#c2410c", "#fde68a"],
    motif: "stone-ruins",
    tierRates: {
      backpacker: { stay: 700, food: 450, transit: 350, activity: 450 },
      comfort: { stay: 2600, food: 1050, transit: 800, activity: 950 },
      luxury: { stay: 8800, food: 2300, transit: 1900, activity: 1900 }
    },
    weather: {
      humidity: "44%",
      terrain: "Bundelkhand • 283m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 10, maxC: 26, cond: "Sunny & Mild", note: "Ideal cycling weather across Western, Eastern & Southern temple groups." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 24, maxC: 42, cond: "Dry Heat", note: "Visit Western temples at 6:00 AM sunrise." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 24, maxC: 33, cond: "Roaring Falls", note: "Raneh Falls granite canyon is spectacular during rains." }
      }
    },
    ecoInsights: [
      "Rent a bicycle—Western, Eastern, and Southern temple clusters span peaceful village lanes.",
      "Visit Raneh Falls volcanic granite canyon and Ken Gharial Sanctuary.",
      "Stay in locally run Bundelkhand guesthouses near Old Village."
    ],
    days: [
      {
        title: "Western Group of UNESCO Temples",
        morning: "Enter Western Group at sunrise (6:00 AM) for golden light on Kandariya Mahadeva.",
        afternoon: "Tour Archaeological Museum & shaded temple lawns.",
        evening: "Sound & Light show under open Bundelkhand stars.",
        crowdTip: "6:00–8:30 AM offers dramatic angled sunlight and almost zero visitors."
      },
      {
        title: "Eastern & Southern Jain Temples + Village",
        morning: "Bicycle past traditional painted mud homes in Old Khajuraho to Jain temples.",
        afternoon: "Explore Dulhadev & Chaturbhuj temples amidst quiet mustard fields.",
        evening: "Bundeli folk cultural show at Tribal Art Museum.",
        crowdTip: "Eastern & Southern clusters are free-entry and peaceful all day."
      },
      {
        title: "Raneh Falls Canyon & Ken Sanctuary",
        morning: "Morning excursion to multi-hued crystalline basalt canyon at Raneh Falls.",
        afternoon: "Ken Gharial Sanctuary wildlife overlook & Panna buffer edge.",
        evening: "Sunset overlooking peaceful Beni Sagar reservoir.",
        crowdTip: "Combine Raneh Falls with Panna National Park tiger buffer."
      },
      {
        title: "Adivart Museum & Departure",
        morning: "Visit Adivart Tribal & Folk Art Museum before lunch.",
        afternoon: "Pick up Bundelkhand terracotta crafts.",
        evening: "Depart via Khajuraho Railway Station or Vande Bharat.",
        crowdTip: "Khajuraho rail station is just 15 mins from the temples."
      }
    ]
  },
  {
    id: "bandhavgarh",
    name: "Bandhavgarh National Park",
    state: "Madhya Pradesh",
    region: "Central",
    category: "wildlife",
    categoryLabel: "Wildlife",
    summary: "Sal-forested Vindhya valleys with high Bengal tiger density, 2,000-year-old fort cliffs, and eco-lodges.",
    tags: ["Tiger Reserve", "Sal Forests", "Eco-Lodges"],
    crowdPercent: 31,
    quietWindow: "06:00 – 09:30 AM",
    hourlyCrowd: [16, 36, 22, 18, 38, 12],
    ecoScore: 4.8,
    ecoHighlight: "Zero-plastic safari zones & community-operated nature guides",
    bestSeason: "Oct – Jun",
    palette: ["#1b4332", "#52b788", "#d97706"],
    motif: "wildlife-grassland",
    tierRates: {
      backpacker: { stay: 1100, food: 600, transit: 700, activity: 1400 },
      comfort: { stay: 4200, food: 1400, transit: 1400, activity: 2400 },
      luxury: { stay: 14500, food: 3200, transit: 2800, activity: 3800 }
    },
    weather: {
      humidity: "48%",
      terrain: "Vindhya Sal Forest • 510m",
      seasons: {
        peak: { label: "Peak (Nov–Mar)", minC: 7, maxC: 26, cond: "Misty Dawn Safaris", note: "Chilly open-jeep mornings (pack windproof fleece & beanie)." },
        shoulder: { label: "Summer Sightings (Apr–Jun)", minC: 22, maxC: 41, cond: "Warm & Dry", note: "Highest tiger sightings around shaded waterholes." },
        monsoon: { label: "Core Closed (Jul–Sep)", minC: 23, maxC: 31, cond: "Monsoon Breeding", note: "Core zones close Jul–Sep; buffer zone night/day trails stay open." }
      }
    },
    ecoInsights: [
      "Book official MP Forest Dept core permits weeks ahead—strict daily jeep caps protect wildlife.",
      "Explore Khitauli and Magadhi zones alongside Tala to spread safari impact.",
      "Choose eco-lodges employing local Baiga & Gond villagers."
    ],
    days: [
      {
        title: "Tala Core Safari & Bandhavgarh Fort View",
        morning: "Dawn open-jeep safari through Tala's bamboo meadows & Shesh Shaiya stream.",
        afternoon: "Rest at eco-lodge and learn local Gond nature art.",
        evening: "Buffer-zone nature walk & stargazing lecture by lodge naturalists.",
        crowdTip: "Note: Wednesday afternoons are closed for core safaris."
      },
      {
        title: "Magadhi Grasslands & Elephant Meadows",
        morning: "Morning safari in Magadhi zone—prime habitat for tigers, gaur, and sloth bears.",
        afternoon: "Afternoon jeep drive in serene Khitauli western grasslands.",
        evening: "Locally sourced Bagheli cuisine around a low-smoke firepit.",
        crowdTip: "Khitauli zone has fewer jeeps and open sighting corridors."
      },
      {
        title: "Panpatha Buffer & Village Walk",
        morning: "Morning birding walk with a community guide along Panpatha buffer stream.",
        afternoon: "Visit Tala museum & local Mahua/tendu forest-craft co-op.",
        evening: "Optional evening buffer safari.",
        crowdTip: "200+ bird species thrive right outside the park perimeter."
      },
      {
        title: "Morning Track & Departure",
        morning: "Final dawn safari or forest-edge cycling loop.",
        afternoon: "Transfer to Umaria or Katni railhead / Jabalpur Airport.",
        evening: "Board overnight train out of Madhya Pradesh.",
        crowdTip: "Umaria Railway Station is just 45 mins from Tala gate."
      }
    ]
  },
  {
    id: "pachmarhi",
    name: "Pachmarhi",
    state: "Madhya Pradesh",
    region: "Central",
    category: "hills",
    categoryLabel: "Hill Stations",
    summary: "Queen of the Satpuras—UNESCO biosphere reserve of sandstone caves, waterfalls, and forest trails.",
    tags: ["Satpura Biosphere", "Waterfalls", "Rock Art"],
    crowdPercent: 28,
    quietWindow: "06:30 – 09:30 AM",
    hourlyCrowd: [14, 30, 38, 32, 34, 16],
    ecoScore: 4.8,
    ecoHighlight: "UNESCO Satpura Biosphere eco-trails & strict forest entry caps",
    bestSeason: "Oct – Jun",
    palette: ["#14532d", "#3f6212", "#eab308"],
    motif: "tea-hills",
    tierRates: {
      backpacker: { stay: 750, food: 500, transit: 450, activity: 450 },
      comfort: { stay: 2600, food: 1100, transit: 950, activity: 850 },
      luxury: { stay: 7600, food: 2200, transit: 2000, activity: 1600 }
    },
    weather: {
      humidity: "55%",
      terrain: "Satpura Plateau • 1,067m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 8, maxC: 24, cond: "Crisp Forest Air", note: "Ideal hiking temperatures across Dhoopgarh and Bee Falls." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 20, maxC: 34, cond: "Cooler Than Plains", note: "Shaded sal forests keep mornings pleasant." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 19, maxC: 26, cond: "Cascading Falls", note: "Silver Fall & Duchess Fall roar; check trail advisories." }
      }
    },
    ecoInsights: [
      "Pachmarhi sits inside a protected biosphere—carry zero plastic past forest checkposts.",
      "Hire registered Gypsy eco-guides who know prehistoric Satpura rock shelters.",
      "Walk the quiet shaded cantonment lanes between Pandav Caves and Bison Lodge."
    ],
    days: [
      {
        title: "Pandav Caves, Bee Falls & Dhoopgarh",
        morning: "Visit 1,000-year-old Pandav sandstone caves & Bison Lodge forest museum.",
        afternoon: "Descend stone steps into misty Bee Falls plunge gorge.",
        evening: "Watch sunset from Dhoopgarh (1,350m), highest peak in Central India.",
        crowdTip: "Visit Bee Falls by 8:30 AM before family picnic groups arrive."
      },
      {
        title: "Jata Shankar, Handi Khoh & Rock Art",
        morning: "Explore naturally cool Jata Shankar cave spring & dramatic Handi Khoh ravine.",
        afternoon: "Hike to Harper's Cave & Mahadeo shrines in deep forest.",
        evening: "Quiet evening walk around Pachmarhi Lake.",
        crowdTip: "Handi Khoh canyon cliffs are virtually empty on weekdays."
      },
      {
        title: "Duchess Fall & Satpura Trek",
        morning: "Guided 4 km forest descent to multi-tiered Duchess Fall.",
        afternoon: "Organic Satpura millet lunch and rest in shaded cantonment gardens.",
        evening: "Sunset glow at Rajendra Giri ridge.",
        crowdTip: "Duchess Fall requires a guided trek—keeping crowds minimal."
      },
      {
        title: "Reechgarh & Pipariya Departure",
        morning: "Walk through sunlit cathedral-like Reechgarh rock canyon.",
        afternoon: "Head down scenic ghats to Pipariya railway station.",
        evening: "Board train toward Bhopal or Jabalpur.",
        crowdTip: "Pipariya Junction is 1.5 hours away through green Satpura valleys."
      }
    ]
  },

  // ========================================================================
  // SOUTH INDIA (12)
  // ========================================================================
  {
    id: "munnar",
    name: "Munnar",
    state: "Kerala",
    region: "South",
    category: "hills",
    categoryLabel: "Hill Stations",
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
    weather: {
      humidity: "74%",
      terrain: "Tea Hills • 1,532m",
      seasons: {
        peak: { label: "Peak (Dec–Feb)", minC: 9, maxC: 21, cond: "Misty & Crisp", note: "Frosty mornings on Top Station; bring a warm jacket." },
        shoulder: { label: "Shoulder (Mar–May, Sep–Nov)", minC: 14, maxC: 25, cond: "Clear Shola Skies", note: "Best visibility for Lakshmi Hills treks and Nilgiri tahr." },
        monsoon: { label: "Monsoon (Jun–Aug)", minC: 15, maxC: 21, cond: "Heavy Mist & Rain", note: "Dramatic waterfalls and zero crowds; pack waterproof shoes." }
      }
    },
    ecoInsights: [
      "Hire forest-department trained naturalists for Lakshmi Hills or Meesapulimala.",
      "Buy single-origin orthodox tea directly from estate outlets to cut packaging waste.",
      "Stick to marked trails inside Eravikulam to protect endemic Nilgiri tahr grasslands."
    ],
    days: [
      {
        title: "Lakshmi Hills Ridge & Tea Museum",
        morning: "Guided ridge walk through mist-drenched Lakshmi Hills tea slopes.",
        afternoon: "Kerala sadya lunch and tea-processing tour at Lockhart or Tata Tea Museum.",
        evening: "Spice-garden walk (cardamom, pepper, vanilla) near Chithirapuram.",
        crowdTip: "Lakshmi Hills ridge stays under 20% capacity before 9:30 AM."
      },
      {
        title: "Eravikulam Shola & Mattupetty Valley",
        morning: "Early shuttle inside Eravikulam National Park to spot Nilgiri tahr.",
        afternoon: "Scenic drive past Mattupetty Dam and Kundala Lake eucalyptus groves.",
        evening: "Traditional Kathakali or Kalaripayattu showcase in town.",
        crowdTip: "Book Eravikulam passes online to skip the 9:30 AM counter queue."
      },
      {
        title: "Top Station Clouds & Vattavada Farms",
        morning: "Sunrise viewpoint at Top Station looking out over the Tamil Nadu plains.",
        afternoon: "Visit terraced organic farms in quiet Vattavada village.",
        evening: "Bonfire dinner with Malabar parotta and slow-roasted pepper curry.",
        crowdTip: "Vattavada sees under a quarter of Munnar town's tourist footfall."
      },
      {
        title: "Attukad Waterfalls & Blossom Walk",
        morning: "Morning birding along Attukad Waterfall valley road.",
        afternoon: "Pack single-estate cardamom & honey before heading down toward Kochi.",
        evening: "Scenic descent through Cheeyappara waterfall viewpoint.",
        crowdTip: "Depart before noon for clear visibility prior to afternoon hill mist."
      }
    ]
  },
  {
    id: "alleppey",
    name: "Alleppey Backwaters",
    state: "Kerala",
    region: "South",
    category: "beaches",
    categoryLabel: "Beaches",
    summary: "Palm-fringed Kuttanad canals, solar-powered shikaras, paddy below sea level, and Marari Beach.",
    tags: ["Backwaters", "Kuttanad Canals", "Marari Coast"],
    crowdPercent: 49,
    quietWindow: "06:30 – 09:30 AM",
    hourlyCrowd: [20, 44, 58, 52, 56, 26],
    ecoScore: 4.6,
    ecoHighlight: "Hand-poled country canoes & quiet eco-homestays along Vembanad",
    bestSeason: "Oct – Mar",
    palette: ["#0f766e", "#14b8a6", "#fde047"],
    motif: "coastal-cliffs",
    tierRates: {
      backpacker: { stay: 800, food: 550, transit: 400, activity: 500 },
      comfort: { stay: 3300, food: 1300, transit: 900, activity: 1350 },
      luxury: { stay: 11000, food: 2900, transit: 2100, activity: 3200 }
    },
    weather: {
      humidity: "78%",
      terrain: "Kuttanad Lagoon • 1m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 23, maxC: 32, cond: "Breezy Lagoons", note: "Calm emerald canals and pleasant coastal evenings." },
        shoulder: { label: "Shoulder (Apr–May)", minC: 26, maxC: 34, cond: "Warm Tropical", note: "Dawn canoe trips stay cool and breezy." },
        monsoon: { label: "Monsoon (Jun–Sep)", minC: 24, maxC: 29, cond: "Lush Rains & Snake Boats", note: "Aug–Sep Nehru Trophy boat-race season; serene green paddies." }
      }
    },
    ecoInsights: [
      "Choose narrow country canoes or solar boats to glide into quiet village canals without diesel wake.",
      "Take the ₹20 public KSWTD water ferry from Alappuzha to Kottayam for authentic local life.",
      "Stay in Munroe/Kainakary island homestays supporting zero-waste water stewardship."
    ],
    days: [
      {
        title: "Kuttanad Village Canals & Canoe Glide",
        morning: "Sunrise hand-paddled shikara through narrow coconut & lotus canals.",
        afternoon: "Fresh pearl-spot (karimeen) lunch wrapped in banana leaf at a farmstay.",
        evening: "Watch sunset from quiet Marari Beach fishing boats.",
        crowdTip: "Smaller canoes access tranquil interior canals off-limits to big houseboats."
      },
      {
        title: "Public Ferry & Kumarakom Bird Edge",
        morning: "Board local public water-bus across Vembanad Lake past below-sea-level paddies.",
        afternoon: "Coir-spinning cooperative visit in Alleppey heritage canal town.",
        evening: "Ayurvedic abhyanga massage and riverside appam dinner.",
        crowdTip: "Morning ferries at 7:30 AM are breezy and uncrowded."
      },
      {
        title: "Pathiramanal Island & Toddy Tapping",
        morning: "Birdwatching boat trip to uninhabited Pathiramanal Island on Vembanad.",
        afternoon: "Cycle along emerald bund roads between flooded rice fields.",
        evening: "Walk Alappuzha Lighthouse pier at dusk.",
        crowdTip: "Pathiramanal sees minimal visitors and 90+ resident/migratory birds."
      },
      {
        title: "Ambalapuzha & Rail Departure",
        morning: "Visit Ambalapuzha Sri Krishna Temple & taste famous palpayasam.",
        afternoon: "Pick up coir crafts and black pepper.",
        evening: "Depart via Alappuzha railway station or Kochi.",
        crowdTip: "Direct coastal trains connect Alappuzha to Kochi in 1 hour."
      }
    ]
  },
  {
    id: "fort-kochi",
    name: "Fort Kochi",
    state: "Kerala",
    region: "South",
    category: "heritage",
    categoryLabel: "Heritage",
    summary: "Historic spice port of Chinese fishing nets, Mattancherry art cafes, Water Metro, and Jew Town.",
    tags: ["Spice Port", "Water Metro", "Art Galleries"],
    crowdPercent: 47,
    quietWindow: "06:30 – 09:30 AM",
    hourlyCrowd: [18, 42, 55, 50, 62, 32],
    ecoScore: 4.7,
    ecoHighlight: "India's first electric Kochi Water Metro & bicycle heritage lanes",
    bestSeason: "Oct – Mar",
    palette: ["#0c4a6e", "#0d9488", "#f59e0b"],
    motif: "coastal-cliffs",
    tierRates: {
      backpacker: { stay: 850, food: 600, transit: 300, activity: 450 },
      comfort: { stay: 3400, food: 1400, transit: 700, activity: 950 },
      luxury: { stay: 11200, food: 3100, transit: 1900, activity: 2100 }
    },
    weather: {
      humidity: "77%",
      terrain: "Arabian Harbor • 3m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 23, maxC: 32, cond: "Sunny Harbor Breeze", note: "Dec–Mar Biennale art atmosphere; pleasant shaded walks." },
        shoulder: { label: "Shoulder (Apr–May)", minC: 26, maxC: 34, cond: "Warm Coastal", note: "Cool down inside spice warehouses and AC Water Metro boats." },
        monsoon: { label: "Monsoon (Jun–Sep)", minC: 24, maxC: 29, cond: "Monsoon Cafes", note: "Cozy rain-washed colonial streets and lush heritage courtyards." }
      }
    },
    ecoInsights: [
      "Ride the air-conditioned electric Kochi Water Metro between Fort Kochi, Vypin, and Ernakulam.",
      "Explore Princess Street, Parade Ground, and Jew Town entirely on foot or bicycle.",
      "Refill water flasks at heritage cafe stations instead of buying PET bottles."
    ],
    days: [
      {
        title: "Chinese Fishing Nets & Old Harbour",
        morning: "Sunrise walk along Mahatma Gandhi Beach watching cantilevered fishing nets lift.",
        afternoon: "Tour St. Francis Church, Santa Cruz Basilica, and Kashi Art Cafe courtyard.",
        evening: "Classical Kathakali makeup & performance at Kerala Kathakali Centre.",
        crowdTip: "Arrive at the fishing nets by 6:45 AM for golden light and fishermen at work."
      },
      {
        title: "Mattancherry, Jew Town & Spice Guilds",
        morning: "Walk Mattancherry Dutch Palace murals and historic Paradesi Synagogue.",
        afternoon: "Browse fragrant cardamom, clove, and pepper warehouses on Jew Town Road.",
        evening: "Electric Water Metro cruise across Kochi harbour at sunset.",
        crowdTip: "Paradesi Synagogue closes Fridays/Saturdays—visit Sun–Thu mornings."
      },
      {
        title: "Kumbalanghi Model Tourism Village",
        morning: "Short trip to Kumbalanghi—India's first eco-model fishing island.",
        afternoon: "Try crab farming demos, coir spinning, and home-cooked Kerala meen curry.",
        evening: "Return to Fort Kochi waterfront promenade.",
        crowdTip: "Kumbalanghi keeps tourism community-led with <20% crowd density."
      },
      {
        title: "Vypin Lighthouse & Departure",
        morning: "Take the ₹10 jankar ferry to Vypin Island and climb Cherai/Vypin lighthouse.",
        afternoon: "Final filter-coffee and banana-chip stop on Princess Street.",
        evening: "Depart via Ernakulam Junction or Kochi Metro + Airport shuttle.",
        crowdTip: "Water Metro + Kochi Metro bypasses island bridge traffic."
      }
    ]
  },
  {
    id: "varkala",
    name: "Varkala",
    state: "Kerala",
    region: "South",
    category: "beaches",
    categoryLabel: "Beaches",
    summary: "Dramatic red laterite cliffs above the Arabian Sea, mindful surf schools, and backwater mangroves.",
    tags: ["Cliff Beaches", "Ayurveda", "Mangrove Kayaks"],
    crowdPercent: 44,
    quietWindow: "06:00 – 09:00 AM",
    hourlyCrowd: [22, 39, 48, 42, 61, 35],
    ecoScore: 4.5,
    ecoHighlight: "Low-rise cliffside eco-cottages & community mangrove kayaking",
    bestSeason: "Oct – Mar",
    palette: ["#0c4a6e", "#0284c7", "#f59e0b"],
    motif: "coastal-cliffs",
    tierRates: {
      backpacker: { stay: 800, food: 600, transit: 350, activity: 500 },
      comfort: { stay: 2900, food: 1300, transit: 800, activity: 1050 },
      luxury: { stay: 8400, food: 2600, transit: 1900, activity: 2200 }
    },
    weather: {
      humidity: "78%",
      terrain: "Laterite Cliff • 24m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 23, maxC: 31, cond: "Sunny Surf Swells", note: "Clean waves and gentle breezes along North Cliff." },
        shoulder: { label: "Shoulder (Apr–May)", minC: 25, maxC: 34, cond: "Warm & Humid", note: "Dawn kayaking stays cool; midday hammock shade." },
        monsoon: { label: "Monsoon (Jun–Sep)", minC: 24, maxC: 29, cond: "Ayurveda Season", note: "Dramatic cliff waves and peaceful wellness retreats." }
      }
    },
    ecoInsights: [
      "Walk the 2 km North Cliff pedestrian promenade instead of hiring autos.",
      "Use reef-safe mineral sunscreen before surfing at Papanasam or Black Beach.",
      "Support local fishermen cooperatives running dawn mangrove kayak tours at Paravur."
    ],
    days: [
      {
        title: "North Cliff Walk & Surf Session",
        morning: "Beginner surf lesson at Papanasam Beach when waves are clean.",
        afternoon: "Fresh coastal meal on the cliff and Ayurvedic oil massage.",
        evening: "Watch sunset over the Arabian Sea from quiet Odayam Beach.",
        crowdTip: "Odayam Beach (1.5 km north) has 70% less footfall than Papanasam."
      },
      {
        title: "Paravur Backwaters & Mangrove Kayaking",
        morning: "Sunrise kayak through calm Munroe/Paravur mangrove tunnels.",
        afternoon: "Visit golden Kappil Beach spit where backwaters meet the ocean.",
        evening: "Cliffside dinner with warm appam & vegetable stew.",
        crowdTip: "Dawn kayak tours (6:30 AM) catch kingfishers before midday heat."
      },
      {
        title: "Anjengo Fort & Lighthouse Heritage",
        morning: "Cycle south to 17th-century Anchuthengu (Anjengo) Fort & lighthouse.",
        afternoon: "Explore Sivagiri Mutt hilltop gardens and relax in cliffside hammocks.",
        evening: "Catch an eco-conscious sunset yoga flow on the laterite bluff.",
        crowdTip: "Anjengo Fort sees minimal crowds and rich coastal history."
      },
      {
        title: "Black Beach Morning & Rail Departure",
        morning: "Quiet walk on mineral-rich Black Sand Beach and cliffside cold-brew.",
        afternoon: "Visit local handwoven coir craft shops near Varkala Sivagiri.",
        evening: "Board coastal express train directly from Varkala station.",
        crowdTip: "Varkala railway station is just 10 mins by e-auto from the cliff."
      }
    ]
  },
  {
    id: "coorg",
    name: "Coorg",
    state: "Karnataka",
    region: "South",
    category: "hills",
    categoryLabel: "Hill Stations",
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
    weather: {
      humidity: "72%",
      terrain: "Coffee Highlands • 1,150m",
      seasons: {
        peak: { label: "Peak (Oct–Feb)", minC: 13, maxC: 25, cond: "Cool & Fragrant", note: "Coffee harvest season; clear sunrise views from Mandalpatti." },
        shoulder: { label: "Shoulder (Mar–May)", minC: 18, maxC: 29, cond: "Warm Mornings", note: "Shade-grown estates stay 4–5°C cooler than plains." },
        monsoon: { label: "Monsoon (Jun–Sep)", minC: 17, maxC: 23, cond: "Rainforest Mist", note: "Roaring Abbey & Chelavara falls; ideal for slow estate stays." }
      }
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
        afternoon: "Cool off near Chelavara Waterfall and rest at an ainmane homestay.",
        evening: "Coffee roasting demo and star-lit estate dinner.",
        crowdTip: "Start Tadiandamol trailhead by 7:15 AM to finish before afternoon clouds."
      },
      {
        title: "Bylakuppe & Cauvery Riverfront",
        morning: "Peaceful morning visit to Namdroling Monastery (Golden Temple) in Bylakuppe.",
        afternoon: "Kaveri Nisargadhama bamboo island nature walk.",
        evening: "Explore Madikeri spice market for cardamom and roast coffee.",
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
    id: "mysore",
    name: "Mysore",
    state: "Karnataka",
    region: "South",
    category: "heritage",
    categoryLabel: "Heritage",
    summary: "Royal Palace city of Chamundi Hill trails, Devaraja spice bazaar, TrinTrin cycles, and Somnathpur.",
    tags: ["Mysore Palace", "Cycle Share", "Silk & Sandalwood"],
    crowdPercent: 53,
    quietWindow: "07:00 – 09:30 AM",
    hourlyCrowd: [22, 46, 62, 54, 68, 34],
    ecoScore: 4.6,
    ecoHighlight: "India's pioneering TrinTrin public bicycle-sharing heritage city",
    bestSeason: "Oct – Mar",
    palette: ["#78350f", "#d97706", "#fde047"],
    motif: "palace-arches",
    tierRates: {
      backpacker: { stay: 750, food: 500, transit: 300, activity: 450 },
      comfort: { stay: 2800, food: 1150, transit: 750, activity: 950 },
      luxury: { stay: 8800, food: 2400, transit: 1800, activity: 1900 }
    },
    weather: {
      humidity: "58%",
      terrain: "Deccan Plateau • 763m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 16, maxC: 29, cond: "Mild & Pleasant", note: "Oct Dasara illuminates the city; cool winter evenings." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 21, maxC: 34, cond: "Warm Breeze", note: "Climb Chamundi steps at dawn; shaded palace galleries midday." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 20, maxC: 27, cond: "Refreshing Showers", note: "Lush Kukkarahalli & Karanji lakes with migratory birds." }
      }
    },
    ecoInsights: [
      "Use Mysuru's public TrinTrin cycle-share docks across heritage boulevards.",
      "Climb the 1,000 stone steps up Chamundi Hill instead of driving up.",
      "Visit Ranganathittu Bird Sanctuary rowboats for zero-engine river wildlife viewing."
    ],
    days: [
      {
        title: "Mysore Palace & Devaraja Market",
        morning: "Morning yoga or walk around Kukkarahalli Lake, then Mysore Palace interiors.",
        afternoon: "Taste crisp Mysore masala dosa & Mysore pak, then explore Devaraja Market.",
        evening: "Sunday/festive 100,000-bulb palace illumination or calm Karanji Park walk.",
        crowdTip: "Enter Mysore Palace right at 10:00 AM opening to tour halls peacefully."
      },
      {
        title: "Chamundi Steps & St. Philomena's",
        morning: "6:00 AM climb up Chamundi Hill stone steps past the monolithic Nandi.",
        afternoon: "Tour Railway Museum, Folklore Museum, and St. Philomena's spires.",
        evening: "Stroll tree-lined Jaganmohan Art Gallery avenue.",
        crowdTip: "Chamundi stone steps are shaded and filled with friendly morning locals."
      },
      {
        title: "Somnathpur Hoysala & Ranganathittu",
        morning: "Dawn rowboat ride at Ranganathittu Bird Sanctuary on the Kaveri.",
        afternoon: "Marvel at star-shaped soapstone carvings of Chennakesava Temple, Somnathpur.",
        evening: "Silk weaving factory tour & authentic South Indian thali.",
        crowdTip: "Somnathpur UNESCO temple stays peaceful and uncrowded all day."
      },
      {
        title: "Brindavan Gardens & Rail Return",
        morning: "Cycle quiet Gokulam yoga lanes and visit Sand Sculpture Museum.",
        afternoon: "Pick up GI-tagged Mysore silk and agarbatti.",
        evening: "Board Vande Bharat or Shatabdi Express back to Bengaluru.",
        crowdTip: "Mysuru–Bengaluru electrified trains run every hour."
      }
    ]
  },
  {
    id: "hampi",
    name: "Hampi",
    state: "Karnataka",
    region: "South",
    category: "heritage",
    categoryLabel: "Heritage",
    summary: "Surreal boulder landscapes, 14th-century Vijayanagara stone temples, and Tungabhadra coracles.",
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
    weather: {
      humidity: "44%",
      terrain: "Granite Boulders • 467m",
      seasons: {
        peak: { label: "Peak (Oct–Feb)", minC: 16, maxC: 30, cond: "Warm & Breezy", note: "Ideal cycling across Vittala, Royal Enclosure & Anegundi." },
        shoulder: { label: "Shoulder (Mar–May)", minC: 23, maxC: 39, cond: "Dry Sun", note: "Cycle 6:00–10:00 AM and rest in shaded cafes midday." },
        monsoon: { label: "Monsoon (Jun–Sep)", minC: 22, maxC: 30, cond: "Emerald Boulders", note: "Tungabhadra flows full with dramatic clouds over ruins." }
      }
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
        afternoon: "Visit Lotus Mahal, Elephant Stables, and Queen's Bath in Royal Enclosure.",
        evening: "Traditional North Karnataka jolada rotti meal in Kamalapura.",
        crowdTip: "Vittala Temple opens at 8:30 AM—early visitors hear stone echoes in quiet."
      },
      {
        title: "Anegundi Heritage Village & Coracles",
        morning: "Cross to Anegundi across the river and wander banana-fibre craft collectives.",
        afternoon: "Coracle float near Sanapur reservoir and boulder-cave exploration.",
        evening: "Climb Matanga or Anjanadri Hill for panoramic 360-degree dusk light.",
        crowdTip: "Anegundi side remains peaceful even on long weekends."
      },
      {
        title: "Daroji Bear Sanctuary & Departure",
        morning: "Visit nearby Daroji Sloth Bear Sanctuary watchtower in dry scrub forest.",
        afternoon: "Slow South Indian filter coffee & museum stop before Hospet train station.",
        evening: "Board overnight eco-friendly sleeper train toward Bengaluru/Hyderabad.",
        crowdTip: "Overnight trains from Hosapete Junction minimize intercity footprint."
      }
    ]
  },
  {
    id: "ooty",
    name: "Ooty",
    state: "Tamil Nadu",
    region: "South",
    category: "hills",
    categoryLabel: "Hill Stations",
    summary: "Nilgiri Biosphere Queen of Hills with UNESCO Nilgiri Mountain Railway, shola peaks, and Toda heritage.",
    tags: ["Nilgiri Toy Train", "Botanical Gardens", "Shola Forests"],
    crowdPercent: 55,
    quietWindow: "06:30 – 09:30 AM",
    hourlyCrowd: [20, 48, 64, 58, 62, 28],
    ecoScore: 4.5,
    ecoHighlight: "Zero-plastic Nilgiris district ban & UNESCO rack mountain rail",
    bestSeason: "Mar – Jun, Sep – Nov",
    palette: ["#14532d", "#15803d", "#bbf7d0"],
    motif: "tea-hills",
    tierRates: {
      backpacker: { stay: 800, food: 550, transit: 400, activity: 400 },
      comfort: { stay: 3000, food: 1200, transit: 900, activity: 850 },
      luxury: { stay: 9600, food: 2600, transit: 2100, activity: 1800 }
    },
    weather: {
      humidity: "71%",
      terrain: "Nilgiri Hills • 2,240m",
      seasons: {
        peak: { label: "Peak (Mar–Jun)", minC: 11, maxC: 22, cond: "Cool & Crisp", note: "Summer escape with flower shows in May; pack a light sweater." },
        shoulder: { label: "Shoulder (Sep–Nov)", minC: 9, maxC: 19, cond: "Clear Shola Peaks", note: "Lush emerald meadows post-rains and peaceful Avalanche trails." },
        monsoon: { label: "Winter/Monsoon (Dec–Feb, Jul–Aug)", minC: 5, maxC: 18, cond: "Frosty or Misty", note: "Frosty nights in Dec–Jan; cozy fireplace weather." }
      }
    },
    ecoInsights: [
      "Nilgiris enforces a strict single-use plastic ban—carry cloth bags and steel bottles.",
      "Ride the UNESCO Nilgiri Mountain Railway from Coonoor to Ooty.",
      "Stay in quieter Coonoor or Kotagiri tea estates and hike Cairn Hill reserve."
    ],
    days: [
      {
        title: "Nilgiri Toy Train & Botanical Gardens",
        morning: "Board the historic steam/diesel rack train from Coonoor up to Ooty.",
        afternoon: "Stroll 170-year-old Government Botanical Gardens & Rose Garden.",
        evening: "Hot Nilgiri masala chai & homemade dark chocolate tasting.",
        crowdTip: "Take the early morning toy train and book first-class windows ahead."
      },
      {
        title: "Doddabetta & Cairn Hill Shola Walk",
        morning: "Reach Doddabetta Peak (2,637m) at 7:30 AM before valley clouds roll in.",
        afternoon: "Forest hike inside serene Cairn Hill Reserve & Toda tribal heritage visit.",
        evening: "Sunset walk around tranquil Emerald Lake.",
        crowdTip: "Emerald & Avalanche Lakes stay 75% quieter than Ooty Boat House."
      },
      {
        title: "Avalanche Biosphere & Tea Estates",
        morning: "Forest department eco-shuttle into pristine Avalanche shola forest.",
        afternoon: "Visit Coonoor's Highfield Tea Estate & Dolphin's Nose cliff walk.",
        evening: "Slow wood-fired Badaga-style dinner.",
        crowdTip: "Avalanche strictly limits private vehicles, preserving silence."
      },
      {
        title: "Sim's Park Coonoor & Departure",
        morning: "Walk centuries-old Sim's Park botanical terraces in Coonoor.",
        afternoon: "Pick up eucalyptus oil, varkey biscuits, and Nilgiri frost tea.",
        evening: "Descend to Mettupalayam or Coimbatore Airport.",
        crowdTip: "Kotagiri–Mettupalayam road offers scenic uncrowded hairpin bends."
      }
    ]
  },
  {
    id: "madurai",
    name: "Madurai (Meenakshi Temple)",
    state: "Tamil Nadu",
    region: "South",
    category: "spiritual",
    categoryLabel: "Spiritual",
    summary: "2,500-year-old Sangam city anchored by Meenakshi Amman's towering gopurams and evening markets.",
    tags: ["Meenakshi Gopurams", "Sangam Heritage", "Jigarthanda"],
    crowdPercent: 63,
    quietWindow: "05:30 – 08:30 AM",
    hourlyCrowd: [26, 54, 68, 56, 78, 46],
    ecoScore: 4.3,
    ecoHighlight: "Walkable temple-core heritage ring & banana-leaf dining traditions",
    bestSeason: "Oct – Mar",
    palette: ["#7f1d1d", "#ea580c", "#facc15"],
    motif: "spiritual-ghats",
    tierRates: {
      backpacker: { stay: 700, food: 450, transit: 300, activity: 350 },
      comfort: { stay: 2500, food: 1000, transit: 700, activity: 700 },
      luxury: { stay: 7500, food: 2100, transit: 1700, activity: 1500 }
    },
    weather: {
      humidity: "59%",
      terrain: "Vaigai Plain • 134m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 21, maxC: 32, cond: "Warm & Festive", note: "Comfortable mornings & pleasant jasmine-scented evenings." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 26, maxC: 39, cond: "Hot & Dry", note: "April Chithirai festival is vibrant; visit temples dawn & dusk." },
        monsoon: { label: "NE Monsoon (Oct–Dec)", minC: 22, maxC: 30, cond: "Evening Showers", note: "Cool rain spells wash granite courtyards clean." }
      }
    },
    ecoInsights: [
      "Walk the concentric Chithirai & Masi streets around Meenakshi Temple—vehicles stay outer-ring.",
      "Dine at traditional eateries serving meals on biodegradable plantain leaves.",
      "Visit Keeladi archaeological site to support Sangam-era heritage preservation."
    ],
    days: [
      {
        title: "Meenakshi Amman & Thousand-Pillar Hall",
        morning: "Enter Meenakshi Amman Temple at 5:30 AM opening for serene golden-lotus tank views.",
        afternoon: "Tour the Hall of Thousand Pillars art museum & banana-leaf Chettinad lunch.",
        evening: "Watch evening Palliyarai procession and cool down with famous Jigarthanda.",
        crowdTip: "No phones/cameras allowed inside—leave electronics at your hotel to breeze through."
      },
      {
        title: "Thirumalai Nayakkar Palace & Gandhi Museum",
        morning: "Explore 17th-century Indo-Saracenic pillars of Thirumalai Nayakkar Palace.",
        afternoon: "Visit peaceful Gandhi Memorial Museum & Alagar Kovil forested hills.",
        evening: "Walk vibrant flower & Sungudi cotton sari lanes of Avani Moola Street.",
        crowdTip: "Palace courtyards are calmest right at 9:00 AM opening."
      },
      {
        title: "Keeladi Excavation & Samanar Hills",
        morning: "Morning cycle/drive to Samanar Malai Jain rock-cut caves & lotus pond.",
        afternoon: "Explore Sangam-era Keeladi Archaeological Museum (6th century BCE).",
        evening: "Taste steaming idiyappam & kari dosa along Town Hall Road.",
        crowdTip: "Samanar Hills sunset overlooks paddy fields with near-zero tourists."
      },
      {
        title: "Vandiyur Teppakulam & Departure",
        morning: "Stroll vast granite Vandiyur Mariamman Teppakulam temple tank.",
        afternoon: "Buy GI-tagged Madurai malli jasmine garlands & Sungudi textiles.",
        evening: "Board Vande Bharat or overnight Pandian Express.",
        crowdTip: "Madurai Junction sits just a 10-min walk from West Gopuram."
      }
    ]
  },
  {
    id: "tirupati",
    name: "Tirupati",
    state: "Andhra Pradesh",
    region: "South",
    category: "spiritual",
    categoryLabel: "Spiritual",
    summary: "Sacred Tirumala Seven Hills shrine nestled inside Seshachalam biosphere forests & waterfalls.",
    tags: ["Tirumala Hills", "Alipiri Steps", "Biosphere Forest"],
    crowdPercent: 77,
    quietWindow: "04:00 – 07:00 AM",
    hourlyCrowd: [48, 76, 84, 78, 82, 56],
    ecoScore: 4.5,
    ecoHighlight: "Zero-plastic Tirumala hills, solar cooking & electric ghat buses",
    bestSeason: "Sep – Mar",
    palette: ["#78350f", "#b45309", "#fde047"],
    motif: "spiritual-ghats",
    tierRates: {
      backpacker: { stay: 750, food: 450, transit: 350, activity: 350 },
      comfort: { stay: 2600, food: 1000, transit: 800, activity: 700 },
      luxury: { stay: 7800, food: 2100, transit: 1900, activity: 1400 }
    },
    weather: {
      humidity: "61%",
      terrain: "Seshachalam Hills • 853m",
      seasons: {
        peak: { label: "Peak (Sep–Feb)", minC: 16, maxC: 28, cond: "Misty Hilltop", note: "Tirumala hilltop stays 6°C cooler than Tirupati town; pack a light shawl." },
        shoulder: { label: "Shoulder (Mar–Jun)", minC: 23, maxC: 37, cond: "Warm Foothills", note: "Start Alipiri pedestrian footpath climb before 5:30 AM." },
        monsoon: { label: "NE Monsoon (Oct–Dec)", minC: 18, maxC: 26, cond: "Lush Waterfalls", note: "Talakona & Kapila Theertham cascades flow vibrantly." }
      }
    },
    ecoInsights: [
      "Walk the shaded Alipiri Mettu or Srivari Mettu stone steps instead of private cars.",
      "Tirumala strictly bans plastic bottles—use steel flasks & TTD filtered RO stations.",
      "Pre-book TTD Special Entry Darshan slots online weeks ahead to minimize wait times."
    ],
    days: [
      {
        title: "Srivari Mettu Trek & Tirumala Darshan",
        morning: "Ascend scenic 2,388-step Srivari Mettu forest footpath at dawn.",
        afternoon: "Complete Sri Venkateswara Swamy darshan & enjoy free Annaprasadam meal.",
        evening: "Walk to Silathoranam natural rock arch & Akasha Ganga stream.",
        crowdTip: "Tuesday–Thursday midweek slots move substantially faster than weekends."
      },
      {
        title: "Papavinasam, Japali & Kapila Theertham",
        morning: "Board APSRTC electric ghat bus to tranquil Japali Teertham forest shrine.",
        afternoon: "Visit Padmavathi Ammavari Temple in Tiruchanur & Kapila Theertham falls.",
        evening: "Explore Chandragiri Fort heritage ruins at sunset.",
        crowdTip: "Electric ghat buses run every 5 minutes and reduce hill emissions."
      },
      {
        title: "Talakona Rainforest Waterfall",
        morning: "Day trip into Sri Venkateswara National Park to 270-foot Talakona Falls.",
        afternoon: "Canopy walk through endemic red-sanders & medicinal flora.",
        evening: "Return to Tirupati for comforting Andhra meals.",
        crowdTip: "Talakona Forest sees <20% of Tirumala's crowd levels."
      },
      {
        title: "Sri Kalahasti & Departure",
        morning: "Visit ancient Vayu Linga shrine at Sri Kalahasti.",
        afternoon: "Browse hand-painted Kalamkari cotton art studios in Srikalahasti.",
        evening: "Depart via Tirupati Railway Station or Renigunta Airport.",
        crowdTip: "Srikalahasti Kalamkari natural-dye crafts make timeless zero-plastic gifts."
      }
    ]
  },
  {
    id: "puducherry",
    name: "Puducherry",
    state: "Puducherry",
    region: "South",
    category: "beaches",
    categoryLabel: "Beaches",
    summary: "Bougainvillea-draped White Town avenues, Promenade sunrise walks, Auroville earth architecture, and coves.",
    tags: ["White Town", "Auroville", "Cycle Boulevards"],
    crowdPercent: 48,
    quietWindow: "06:00 – 09:00 AM",
    hourlyCrowd: [18, 40, 52, 46, 66, 36],
    ecoScore: 4.7,
    ecoHighlight: "Pedestrian Promenade & Auroville solar/reforestation living lab",
    bestSeason: "Oct – Mar",
    palette: ["#0369a1", "#eab308", "#fef3c7"],
    motif: "coastal-cliffs",
    tierRates: {
      backpacker: { stay: 850, food: 600, transit: 350, activity: 400 },
      comfort: { stay: 3200, food: 1350, transit: 800, activity: 850 },
      luxury: { stay: 9800, food: 2800, transit: 1900, activity: 1700 }
    },
    weather: {
      humidity: "74%",
      terrain: "Coromandel Coast • 3m",
      seasons: {
        peak: { label: "Peak (Dec–Mar)", minC: 21, maxC: 30, cond: "Sunny Sea Breeze", note: "Ideal cycling across White Town and Paradise Beach." },
        shoulder: { label: "Shoulder (Apr–Sep)", minC: 26, maxC: 36, cond: "Warm Coastal", note: "Promenade stays vehicle-free & breezy every evening after 6 PM." },
        monsoon: { label: "NE Monsoon (Oct–Nov)", minC: 23, maxC: 29, cond: "Coastal Showers", note: "Lush Auroville tropical dry-evergreen forest; quiet cafes." }
      }
    },
    ecoInsights: [
      "Rent a bicycle in White Town—Promenade Beach bans vehicles daily after 6:00 PM.",
      "Visit Auroville's Sadhana Forest & Visitors Centre to see 50+ years of reforestation.",
      "Refill steel bottles at Auroville & White Town zero-waste cafes."
    ],
    days: [
      {
        title: "White Town Boulevards & Rock Beach",
        morning: "6:00 AM sunrise walk on Promenade Beach, then French Quarter cycle tour.",
        afternoon: "Tour Sri Aurobindo Ashram courtyard, Bharathi Park & Pondicherry Museum.",
        evening: "Car-free evening stroll along Rock Beach with filter coffee & crepes.",
        crowdTip: "White Town ochre walls glow best at 7:00 AM before scooters arrive."
      },
      {
        title: "Auroville Sustainability & Matrimandir",
        morning: "Cycle north to Auroville Visitors Centre & Matrimandir viewing point.",
        afternoon: "Organic farm lunch at Solitude Farm & handmade paper workshop.",
        evening: "Quiet dusk at Serenity Beach surfers' cove.",
        crowdTip: "Book Matrimandir inner-chamber viewing passes 3–4 days prior."
      },
      {
        title: "Pichavaram Mangroves or Paradise Cove",
        morning: "Sunrise kayak/boat glide into Eden Blue-Flag or Chunnambar mangroves.",
        afternoon: "Explore Tamil Quarter's Goubert Market & handmade terracotta studios.",
        evening: "South Indian & Franco-Tamil fusion dinner in heritage courtyard.",
        crowdTip: "Eden Beach holds Blue Flag eco-certification with clean facilities."
      },
      {
        title: "Arikamedu Ruins & Departure",
        morning: "Morning walk at 1st-century Indo-Roman trading site of Arikamedu.",
        afternoon: "Pick up handmade Auroville incense, ceramics, and beeswax candles.",
        evening: "Depart via Puducherry rail or scenic ECR highway to Chennai.",
        crowdTip: "East Coast Road buses link Pondy and Chennai every 30 mins."
      }
    ]
  },
  {
    id: "andaman-nicobar",
    name: "Andaman & Nicobar Islands",
    state: "Andaman & Nicobar",
    region: "South",
    category: "beaches",
    categoryLabel: "Beaches",
    summary: "Turquoise coral lagoons of Havelock & Neil Island, bioluminescent kayaks, and Cellular Jail history.",
    tags: ["Radhanagar Beach", "Coral Snorkeling", "Island Ferries"],
    crowdPercent: 35,
    quietWindow: "06:00 – 09:00 AM",
    hourlyCrowd: [16, 34, 44, 38, 48, 20],
    ecoScore: 4.8,
    ecoHighlight: "Zero-plastic Blue Flag Radhanagar Beach & fragile coral reef care",
    bestSeason: "Nov – Apr",
    palette: ["#0e7490", "#06b6d4", "#fef08a"],
    motif: "coastal-cliffs",
    tierRates: {
      backpacker: { stay: 1200, food: 700, transit: 850, activity: 950 },
      comfort: { stay: 4400, food: 1600, transit: 1700, activity: 1900 },
      luxury: { stay: 14800, food: 3600, transit: 3200, activity: 3500 }
    },
    weather: {
      humidity: "79%",
      terrain: "Tropical Archipelago • 15m",
      seasons: {
        peak: { label: "Peak (Nov–Apr)", minC: 23, maxC: 31, cond: "Calm Clear Seas", note: "20m underwater visibility for reef snorkeling & ferry crossings." },
        shoulder: { label: "Shoulder (May, Oct)", minC: 24, maxC: 32, cond: "Warm Breezes", note: "Great off-peak island rates with lush rainforest backdrops." },
        monsoon: { label: "Monsoon (Jun–Sep)", minC: 24, maxC: 29, cond: "Tropical Squalls", note: "Ferry schedules may pause; dense emerald mangroves." }
      }
    },
    ecoInsights: [
      "Never touch, stand on, or collect live coral or shells—wear only reef-safe sunscreen.",
      "Rent bicycles on flat, serene Neil Island (Shaheed Dweep) for zero-emission hopping.",
      "Carry reusable bottles; plastic bags are strictly outlawed across the islands."
    ],
    days: [
      {
        title: "Port Blair History & Ross Island",
        morning: "Tour historic Cellular Jail & museum overlooking the Andaman Sea.",
        afternoon: "Ferry to Netaji Subhas Chandra Bose (Ross) Island amid banyan roots & deer.",
        evening: "Watch Sunset at Chidiya Tapu mangrove point.",
        crowdTip: "Book government/private ferries between Port Blair and Havelock ahead."
      },
      {
        title: "Swaraj Dweep (Havelock) & Radhanagar",
        morning: "Morning ferry to Swaraj Dweep and kayak through quiet mangrove creeks.",
        afternoon: "Snorkel Elephant Beach coral gardens with eco-certified instructors.",
        evening: "Sunset swim at Asia's Blue Flag Radhanagar Beach.",
        crowdTip: "Walk 400m north along Radhanagar shore for tranquil white sands."
      },
      {
        title: "Kalapathar Sunrise & Shaheed Dweep (Neil)",
        morning: "5:30 AM turquoise sunrise at Kalapathar Beach.",
        afternoon: "Ferry to slow-paced Neil Island; cycle to Natural Rock Bridge at low tide.",
        evening: "Sunset across Bharatpur & Laxmanpur coral lagoons.",
        crowdTip: "Neil Island is 60% quieter than Havelock with flat cycling roads."
      },
      {
        title: "Bharatpur Reef & Port Blair Return",
        morning: "Early glass-bottom boat or snorkel above shallow staghorn corals.",
        afternoon: "Return ferry to Port Blair and visit Samudrika Naval Marine Museum.",
        evening: "Depart via Veer Savarkar Airport.",
        crowdTip: "Avoid booking return flights on the same morning as inter-island ferries."
      }
    ]
  },

  // ========================================================================
  // EAST & NORTHEAST INDIA (9)
  // ========================================================================
  {
    id: "darjeeling",
    name: "Darjeeling",
    state: "West Bengal",
    region: "East",
    category: "hills",
    categoryLabel: "Hill Stations",
    summary: "Mist-kissed single-estate tea gardens, Kanchenjunga dawn ridges, and UNESCO Himalayan Toy Train.",
    tags: ["First-Flush Tea", "Kanchenjunga", "UNESCO Rail"],
    crowdPercent: 51,
    quietWindow: "05:30 – 08:30 AM",
    hourlyCrowd: [24, 48, 60, 52, 58, 28],
    ecoScore: 4.7,
    ecoHighlight: "Zero-plastic heritage hill town & organic biodynamic tea estates",
    bestSeason: "Mar – May, Oct – Dec",
    palette: ["#1e3a5f", "#2d6a4f", "#f8fafc"],
    motif: "tea-hills",
    tierRates: {
      backpacker: { stay: 800, food: 500, transit: 450, activity: 450 },
      comfort: { stay: 3100, food: 1200, transit: 1000, activity: 950 },
      luxury: { stay: 10400, food: 2700, transit: 2200, activity: 2000 }
    },
    weather: {
      humidity: "74%",
      terrain: "Eastern Himalaya • 2,042m",
      seasons: {
        peak: { label: "Peak (Oct–Dec)", minC: 5, maxC: 17, cond: "Crystal Kanchenjunga", note: "Sharpest snow-peak views at Tiger Hill & Batasia Loop." },
        shoulder: { label: "Spring Tea (Mar–May)", minC: 10, maxC: 20, cond: "Blooming Magnolias", note: "First-flush tea harvest and pleasant rhododendron trails." },
        monsoon: { label: "Monsoon/Winter (Jun–Sep, Jan–Feb)", minC: 2, maxC: 16, cond: "Deep Mist / Frost", note: "Romantic misty cafes in monsoon; frosty mornings in Jan." }
      }
    },
    ecoInsights: [
      "Walk the pedestrian Chowrasta Mall and Observatory Hill loops.",
      "Support biodynamic tea estates like Makaibari or Happy Valley directly.",
      "Take the heritage Darjeeling Himalayan Railway joyride to Ghum & Batasia."
    ],
    days: [
      {
        title: "Chowrasta Mall & Happy Valley Tea",
        morning: "Morning heritage walk around Observatory Hill & Mahakal shrine.",
        afternoon: "Guided tour of Happy Valley organic tea garden & tasting room.",
        evening: "Gorkha thukpa, momos, and Darjeeling bakery cakes at Chowrasta.",
        crowdTip: "Observatory Hill at 6:30 AM echoes softly with monastery bells."
      },
      {
        title: "Tiger Hill Dawn & UNESCO Toy Train",
        morning: "Pre-dawn climb to Tiger Hill or quieter Senchal ridge for Kanchenjunga.",
        afternoon: "Ride the UNESCO Toy Train across Batasia Loop to Ghum Monastery.",
        evening: "Visit Padmaja Naidu Himalayan Zoological Park (snow leopard conservation).",
        crowdTip: "Stay near Kurseong or Ghum for calm mountain mornings."
      },
      {
        title: "Lamahatta Pine Forest & Tinchuley",
        morning: "Excursion through misty Lamahatta roadside pine sanctuary.",
        afternoon: "Organic village lunch at peaceful Tinchuley eco-hamlet.",
        evening: "Sunset view over the Teesta–Rangeet river confluence.",
        crowdTip: "Tinchuley & Takdah offer tranquil homestays far from town traffic."
      },
      {
        title: "Mountaineering Institute & Descent",
        morning: "Visit Himalayan Mountaineering Institute & Tenzing Rock.",
        afternoon: "Pack single-estate first/second flush tea leaves.",
        evening: "Descend scenic tea-clad hills toward NJP / Bagdogra.",
        crowdTip: "Take shared scenic hill jeeps via Rohini road for faster descent."
      }
    ]
  },
  {
    id: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    region: "East",
    category: "heritage",
    categoryLabel: "Heritage",
    summary: "Cultural capital of Victoria Memorial gardens, Howrah river ferries, Kumartuli clay studios, and Metro.",
    tags: ["Victoria Memorial", "Kumartuli Art", "River Ferries"],
    crowdPercent: 67,
    quietWindow: "06:30 – 09:00 AM",
    hourlyCrowd: [26, 62, 74, 68, 80, 44],
    ecoScore: 4.3,
    ecoHighlight: "Electric Metro, heritage trams, Hooghly ferries & East Kolkata Wetlands",
    bestSeason: "Oct – Mar",
    palette: ["#7f1d1d", "#b45309", "#fef3c7"],
    motif: "palace-arches",
    tierRates: {
      backpacker: { stay: 750, food: 500, transit: 250, activity: 400 },
      comfort: { stay: 3000, food: 1200, transit: 650, activity: 850 },
      luxury: { stay: 10500, food: 2900, transit: 1900, activity: 1800 }
    },
    weather: {
      humidity: "68%",
      terrain: "Hooghly Delta • 9m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 13, maxC: 28, cond: "Pleasant & Cultural", note: "Oct Durga Puja UNESCO heritage festival; crisp Maidan mornings Dec–Jan." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 25, maxC: 37, cond: "Warm & Humid", note: "Explore AC Metro corridors, museums & morning Hooghly ferries." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 26, maxC: 32, cond: "Hilsa & Showers", note: "Rain-drenched College Street bookstalls and fragrant chai." }
      }
    },
    ecoInsights: [
      "Hop across the Hooghly on ₹6 public river ferries instead of sitting in bridge traffic.",
      "Ride India's oldest Metro (including the new underwater Howrah–Esplanade line).",
      "Visit East Kolkata Wetlands—the world's largest natural wastewater-to-fishery eco-system."
    ],
    days: [
      {
        title: "Maidan Dawn, Victoria Memorial & Park St",
        morning: "Morning stroll across Maidan lawns & Victoria Memorial marble galleries.",
        afternoon: "Explore Indian Museum (oldest in Asia) and St. Paul's Cathedral.",
        evening: "Classic Bengali thali or Park Street heritage cafe evening.",
        crowdTip: "Victoria Memorial gardens open at 5:30 AM for peaceful sunrise walks."
      },
      {
        title: "Kumartuli Clay Studios & Hooghly Ferry",
        morning: "Walk Kumartuli artisan alleys watching master sculptors craft clay idols.",
        afternoon: "Cross underwater Metro or Hooghly ferry beneath Howrah Bridge & Mullick Ghat flowers.",
        evening: "Sunset walk at Prinsep Ghat colonnade beside the river.",
        crowdTip: "Mullick Ghat flower market bursts with color at 6:30 AM."
      },
      {
        title: "North Kolkata & College Street",
        morning: "Tour Marble Palace, Jorasanko Thakur Bari (Tagore House) & Dakshineswar.",
        afternoon: "Browse historic College Street Boi Para bookshops & Indian Coffee House.",
        evening: "Take a quiet dusk walk at Rabindra Sarobar lake reserve.",
        crowdTip: "Book Marble Palace permissions a day prior (closed Mon & Thu)."
      },
      {
        title: "East Kolkata Wetlands & Departure",
        morning: "Guided nature walk at East Kolkata Wetlands (Ramsar conservation site).",
        afternoon: "Pack Nolen Gur sandesh & Baluchari crafts.",
        evening: "Depart via Howrah/Sealdah rail or Kolkata Airport.",
        crowdTip: "Wetlands eco-tour shows urban sustainability in action with zero crowds."
      }
    ]
  },
  {
    id: "sundarbans",
    name: "Sundarbans",
    state: "West Bengal",
    region: "East",
    category: "wildlife",
    categoryLabel: "Wildlife",
    summary: "World's largest UNESCO tidal mangrove delta—home to Royal Bengal tigers, estuarine crocs, and silent creeks.",
    tags: ["UNESCO Mangroves", "River Safari", "Community Stays"],
    crowdPercent: 24,
    quietWindow: "06:30 – 10:00 AM",
    hourlyCrowd: [14, 28, 34, 24, 20, 10],
    ecoScore: 4.9,
    ecoHighlight: "Zero-plastic mangrove creeks & community-run Bali Island eco-tourism",
    bestSeason: "Nov – Mar",
    palette: ["#064e3b", "#0f766e", "#a7f3d0"],
    motif: "wildlife-grassland",
    tierRates: {
      backpacker: { stay: 900, food: 550, transit: 700, activity: 850 },
      comfort: { stay: 2900, food: 1150, transit: 1400, activity: 1500 },
      luxury: { stay: 8200, food: 2300, transit: 2600, activity: 2600 }
    },
    weather: {
      humidity: "78%",
      terrain: "Tidal Mangrove Delta • 2m",
      seasons: {
        peak: { label: "Peak (Nov–Mar)", minC: 12, maxC: 27, cond: "Cool & Calm Creeks", note: "Low tide exposes mudbanks for estuarine crocodiles & fiddler crabs." },
        shoulder: { label: "Shoulder (Oct, Apr)", minC: 22, maxC: 34, cond: "Warm Tide", note: "Lush green mangroves and quiet watchtowers." },
        monsoon: { label: "Monsoon (Jun–Sep)", minC: 25, maxC: 31, cond: "Tidal Rains", note: "Rough river swells; wildlife stays deep inside mangrove islands." }
      }
    },
    ecoInsights: [
      "Choose low-noise, solar-assisted wooden boats and strictly zero-plastic onboard meals.",
      "Stay in community-owned eco-villages on Bali or Satjelia islands.",
      "Maintain silence near Dobanki & Sudhanyakhali watchtowers—no loudspeakers on boats."
    ],
    days: [
      {
        title: "Godkhali Embarkation & Gosaba Heritage",
        morning: "Train/shuttle from Kolkata to Canning/Godkhali jetty.",
        afternoon: "Cruise into tidal Bidya River past Hamilton Bungalow on Gosaba Island.",
        evening: "Watch low-tide bioluminescence or folk Bonbibi theatre at eco-village.",
        crowdTip: "Stay on Bali Island for direct access to core buffer creeks."
      },
      {
        title: "Sajnekhali, Sudhanyakhali & Dobanki",
        morning: "Dawn boat permit entry to Sajnekhali Mangrove Interpretation Centre.",
        afternoon: "Walk elevated canopy path at Dobanki Watchtower & scan creeks for tigers.",
        evening: "Quiet river sunset anchored near Bonnie Camp or island edge.",
        crowdTip: "Low-tide early mornings offer top crocodile, kingfisher & deer sightings."
      },
      {
        title: "Netidhopani & Village Honey Collectives",
        morning: "Deep-creek cruise toward historic 400-year-old Netidhopani ruins.",
        afternoon: "Meet local mangrove honey collectors & organic mud-crab farmers.",
        evening: "Locally cooked Bengali village dinner using solar lighting.",
        crowdTip: "Buying raw Sundarbans mangrove honey supports anti-poaching livelihoods."
      },
      {
        title: "Morning Creek Birding & Kolkata Return",
        morning: "Spot collared & brown-winged kingfishers along morning mudflats.",
        afternoon: "Disembark at Godkhali jetty & transfer back to Kolkata.",
        evening: "Arrive Kolkata by evening.",
        crowdTip: "Canning suburban rail links back to Sealdah cheaply and cleanly."
      }
    ]
  },
  {
    id: "puri-konark",
    name: "Puri & Konark",
    state: "Odisha",
    region: "East",
    category: "heritage",
    categoryLabel: "Heritage",
    summary: "UNESCO Konark Sun Temple stone chariot, Blue Flag Golden Beach, Raghurajpur pattachitra, and Chilika.",
    tags: ["UNESCO Sun Temple", "Blue Flag Beach", "Pattachitra"],
    crowdPercent: 56,
    quietWindow: "06:00 – 08:30 AM",
    hourlyCrowd: [24, 50, 64, 58, 72, 36],
    ecoScore: 4.6,
    ecoHighlight: "Blue Flag Golden Beach & Chilika Irrawaddy dolphin conservation",
    bestSeason: "Oct – Mar",
    palette: ["#7c2d12", "#0284c7", "#fde047"],
    motif: "stone-ruins",
    tierRates: {
      backpacker: { stay: 700, food: 450, transit: 350, activity: 400 },
      comfort: { stay: 2700, food: 1050, transit: 850, activity: 850 },
      luxury: { stay: 8600, food: 2300, transit: 1900, activity: 1800 }
    },
    weather: {
      humidity: "74%",
      terrain: "Bay of Bengal Coast • 8m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 16, maxC: 29, cond: "Pleasant Sea Breeze", note: "Migratory birds flock to Chilika Lagoon Nov–Feb." },
        shoulder: { label: "Shoulder (Apr–Jun)", minC: 25, maxC: 35, cond: "Warm Coastal", note: "Visit Konark at 6:00 AM sunrise; June/July brings Rath Yatra." },
        monsoon: { label: "Monsoon (Jul–Sep)", minC: 25, maxC: 31, cond: "Ocean Showers", note: "Dramatic clouds over Marine Drive & lush Raghurajpur." }
      }
    },
    ecoInsights: [
      "Visit Puri's internationally certified Blue Flag Golden Beach—kept pristine and plastic-free.",
      "Cycle or take EV autos along the scenic Puri–Konark Marine Drive through Balukhand sanctuary.",
      "Buy palm-leaf pattachitra directly from artist families in Raghurajpur Heritage Village."
    ],
    days: [
      {
        title: "Konark Sun Temple & Chandrabhaga",
        morning: "Enter UNESCO Konark Sun Temple at 6:00 AM sunrise to see first rays hit the chariot wheels.",
        afternoon: "Stroll Blue Flag Chandrabhaga Beach & ASI Sun Temple Museum.",
        evening: "Drive coastal Balukhand Blackbuck Sanctuary Marine Drive back to Puri.",
        crowdTip: "Konark at 6:00–8:00 AM is serene before tour buses arrive from Bhubaneswar."
      },
      {
        title: "Jagannath Heritage & Raghurajpur Crafts",
        morning: "Early Jagannath Temple darshan & taste Mahaprasad cooked in earthen pots.",
        afternoon: "Spend the afternoon in Raghurajpur—every home is a pattachitra art studio.",
        evening: "Watch Odissi classical dance or sunset on Puri Blue Flag Beach.",
        crowdTip: "Raghurajpur is a living craft village 12 km away with tranquil lanes."
      },
      {
        title: "Chilika Lagoon & Mangalajodi Birds",
        morning: "Dawn boat glide across Asia's largest brackish lagoon at Chilika (Satapada/Mangalajodi).",
        afternoon: "Spot rare Irrawaddy dolphins (boats shut engines near pods) & migratory flamingos.",
        evening: "Authentic Odia dalma & chhena poda dessert in Puri.",
        crowdTip: "Mangalajodi reed-beds offer zero-engine bamboo boat birding."
      },
      {
        title: "Pipli Applique & Bhubaneswar Return",
        morning: "Stop at Pipli colourful applique craft street & Dhauli Peace Pagoda.",
        afternoon: "Explore Lingaraj/Mukteswar Kalinga temples in Bhubaneswar.",
        evening: "Board train or evening flight from Bhubaneswar.",
        crowdTip: "Dhauli Shanti Stupa offers quiet valley views on the way out."
      }
    ]
  },
  {
    id: "gangtok",
    name: "Gangtok",
    state: "Sikkim",
    region: "Northeast",
    category: "hills",
    categoryLabel: "Hill Stations",
    summary: "India's pioneering 100% organic state capital with pedestrian MG Marg, Rumtek Monastery, and alpine lakes.",
    tags: ["100% Organic State", "MG Marg", "Tsomgo Lake"],
    crowdPercent: 42,
    quietWindow: "06:30 – 09:30 AM",
    hourlyCrowd: [18, 40, 52, 46, 54, 24],
    ecoScore: 4.9,
    ecoHighlight: "India's first 100% organic farming & zero-plastic-bottle hill state",
    bestSeason: "Mar – May, Oct – Dec",
    palette: ["#1e3a8a", "#0f766e", "#f8fafc"],
    motif: "ladakh-peaks",
    tierRates: {
      backpacker: { stay: 850, food: 550, transit: 500, activity: 500 },
      comfort: { stay: 3100, food: 1200, transit: 1200, activity: 1050 },
      luxury: { stay: 9600, food: 2500, transit: 2400, activity: 2100 }
    },
    weather: {
      humidity: "73%",
      terrain: "Sikkim Himalaya • 1,650m",
      seasons: {
        peak: { label: "Peak (Oct–Dec)", minC: 5, maxC: 17, cond: "Sharp Kanchenjunga", note: "Clear autumn skies and crisp mountain mornings at Tashi Viewpoint." },
        shoulder: { label: "Spring (Mar–May)", minC: 10, maxC: 21, cond: "Rhododendron Bloom", note: "Colorful orchid & rhododendron hillsides; carry light rain shell." },
        monsoon: { label: "Monsoon/Winter (Jun–Sep, Jan–Feb)", minC: 2, maxC: 18, cond: "Mist or High Snow", note: "Snowy Tsomgo pass Jan–Feb; misty green monsoon June–Sep." }
      }
    },
    ecoInsights: [
      "Sikkim bans packaged plastic water bottles across tourist zones—carry steel flasks.",
      "Walk car-free MG Marg promenade and ride the Gangtok ropeway for aerial views.",
      "Try organic Sikkimese gundruk, kinema, and buckwheat pancakes at local kitchens."
    ],
    days: [
      {
        title: "MG Marg, Enchey & Namgyal Institute",
        morning: "Sunrise view of Mt. Kanchenjunga from Tashi Viewpoint & Ganesh Tok.",
        afternoon: "Explore Namgyal Institute of Tibetology & Do Drul Chorten stupa.",
        evening: "Stroll clean, car-free MG Marg promenade under prayer flags.",
        crowdTip: "Tashi Viewpoint at 6:00 AM beats valley clouds."
      },
      {
        title: "Rumtek Monastery & Organic Farmstay",
        morning: "Visit historic Rumtek Dharma Chakra Centre amidst terraced paddy hills.",
        afternoon: "Organic Sikkimese lunch & garden walk at Ranka or Rey Mindu village.",
        evening: "Sunset from Hanuman Tok ridge.",
        crowdTip: "Ranka Monastery nearby is serene and less visited than Rumtek."
      },
      {
        title: "Tsomgo Glacial Lake & Nathula Corridor",
        morning: "Early permit drive up to sacred glacial Tsomgo Lake (3,753m).",
        afternoon: "Walk snow-rimmed alpine lakeshores and visit Baba Harbhajan shrine.",
        evening: "Warm thukpa and chhurpi cheese dishes back in Gangtok.",
        crowdTip: "Arrange East Sikkim protected area permits 1–2 days prior via registered operator."
      },
      {
        title: "Temi Tea Estate & Departure",
        morning: "Stop at Sikkim's only organic tea garden—Temi Tea Estate—en route south.",
        afternoon: "Pick up organic large cardamom and Temi orthodox tea.",
        evening: "Descend along Teesta River toward Bagdogra / NJP.",
        crowdTip: "Temi Tea Estate views rival Darjeeling with far fewer tourists."
      }
    ]
  },
  {
    id: "kaziranga",
    name: "Kaziranga National Park",
    state: "Assam",
    region: "Northeast",
    category: "wildlife",
    categoryLabel: "Wildlife",
    summary: "Floodplain grasslands home to the Indian one-horned rhinoceros, Brahmaputra islets, and eco-lodges.",
    tags: ["Wildlife Safari", "UNESCO Park", "One-Horned Rhino"],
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
    weather: {
      humidity: "76%",
      terrain: "Brahmaputra Plain • 78m",
      seasons: {
        peak: { label: "Peak (Nov–Feb)", minC: 10, maxC: 24, cond: "Morning Fog & Sun", note: "Misty dawn safaris and high migratory bird counts in Agoratoli." },
        shoulder: { label: "Shoulder (Mar–Apr)", minC: 17, maxC: 30, cond: "Warm Grasslands", note: "Short grass makes rhino sightings effortless." },
        monsoon: { label: "Park Closed (May–Oct)", minC: 24, maxC: 32, cond: "Annual Floods", note: "Core safari ranges close seasonally for Brahmaputra flood cycle." }
      }
    },
    ecoInsights: [
      "Split safaris across Kohora, Bagori & Agoratoli ranges to disperse vehicle density.",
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
        afternoon: "Drive to Silghat river ghat to spot Brahmaputra river dolphins.",
        evening: "Visit Karbi and Mising village craft cooperatives.",
        crowdTip: "Burapahar is the quietest of Kaziranga's four zones (<20% occupancy)."
      },
      {
        title: "Agoratoli Birding & Departure",
        morning: "Eastern Range (Agoratoli) dawn birding for pelicans and migratory waterfowl.",
        afternoon: "Pick up organic black rice and Assam orthodox tea.",
        evening: "Scenic highway drive along green hills back to Guwahati.",
        crowdTip: "Agoratoli is ideal for photographers wanting peaceful wetland frames."
      }
    ]
  },
  {
    id: "shillong",
    name: "Shillong",
    state: "Meghalaya",
    region: "Northeast",
    category: "hills",
    categoryLabel: "Hill Stations",
    summary: "Scotland of the East—pine-ringed Umiam Lake, Laitlum Canyons, Khasi music cafes, and sacred groves.",
    tags: ["Laitlum Canyon", "Sacred Groves", "Khasi Culture"],
    crowdPercent: 41,
    quietWindow: "06:30 – 09:30 AM",
    hourlyCrowd: [18, 38, 48, 44, 52, 24],
    ecoScore: 4.8,
    ecoHighlight: "700-year-old Mawphlang Sacred Forest & community Khasi eco-stewardship",
    bestSeason: "Sep – May",
    palette: ["#1e3a5f", "#2d6a4f", "#95d5b2"],
    motif: "tea-hills",
    tierRates: {
      backpacker: { stay: 850, food: 550, transit: 450, activity: 450 },
      comfort: { stay: 3000, food: 1200, transit: 1050, activity: 950 },
      luxury: { stay: 8800, food: 2400, transit: 2200, activity: 1800 }
    },
    weather: {
      humidity: "72%",
      terrain: "Khasi Hills • 1,496m",
      seasons: {
        peak: { label: "Peak (Oct–Apr)", minC: 7, maxC: 21, cond: "Crisp & Melodic", note: "Nov cherry-blossom season turns Shillong pink; cool pine nights." },
        shoulder: { label: "Shoulder (May, Sep)", minC: 15, maxC: 24, cond: "Green & Breezy", note: "Lush canyon cliffs and refreshing light showers." },
        monsoon: { label: "Monsoon (Jun–Aug)", minC: 16, maxC: 22, cond: "Cloud-Kissed Hills", note: "Dramatic waterfall valleys; pack waterproof gear." }
      }
    },
    ecoInsights: [
      "Visit Mawphlang Sacred Forest with a Khasi elder—nothing (not even a leaf) may be taken out.",
      "Avoid weekend Shillong Peak traffic by hiking early to Laitlum Grand Canyon.",
      "Explore Mawlynnong & Smit villages renowned for community cleanliness."
    ],
    days: [
      {
        title: "Umiam Lake, Ward's Lake & Don Bosco",
        morning: "Morning kayak or shoreline walk overlooking misty Umiam Lake.",
        afternoon: "Tour Don Bosco Indigenous Culture Museum & Ward's Lake wooden bridge.",
        evening: "Live acoustic indie music & Khasi Jadoh dinner in Laitumkhrah.",
        crowdTip: "Walk Police Bazaar & Laitumkhrah early to bypass peak evening traffic."
      },
      {
        title: "Mawphlang Sacred Grove & Shillong Peak",
        morning: "Guided trek inside ancient Mawphlang Sacred Forest (Law Lyngdoh).",
        afternoon: "Taste slow-cooked Khasi cuisine at an eco-kitchen in Smit village.",
        evening: "Watch sunset illuminate Elephant Falls & Shillong valley.",
        crowdTip: "Mawphlang Sacred Grove is tranquil and rich with wild orchids."
      },
      {
        title: "Laitlum Grand Canyon & Krang Suri",
        morning: "Arrive at 7:00 AM on Laitlum Canyon grassy ridges above mist-filled gorges.",
        afternoon: "Day trip to turquoise Krang Suri Falls in Jaintia Hills.",
        evening: "Stargazing or cozy café night in Shillong.",
        crowdTip: "Laitlum Canyon before 9:00 AM feels like standing at the edge of the clouds."
      },
      {
        title: "Mawlynnong or Guwahati Return",
        morning: "Morning walk through Mawlynnong Cleanest Village bamboo skywalk.",
        afternoon: "Pick up Lakadong turmeric (world's highest curcumin) & wild honey.",
        evening: "Descend scenic Nongpoh highway to Guwahati Airport.",
        crowdTip: "Allow 3.5 hours for the Shillong–Guwahati airport transfer."
      }
    ]
  },
  {
    id: "cherrapunji",
    name: "Cherrapunji",
    state: "Meghalaya",
    region: "Northeast",
    category: "adventure",
    categoryLabel: "Adventure",
    summary: "Sohra plateau of living root bridges woven by Khasi elders, plunging canyons, and karst caves.",
    tags: ["Living Root Bridges", "Nohkalikai Falls", "Canyons"],
    crowdPercent: 34,
    quietWindow: "06:30 – 09:00 AM",
    hourlyCrowd: [16, 36, 44, 38, 30, 14],
    ecoScore: 4.9,
    ecoHighlight: "Bio-engineered Khasi Living Root Bridges & community homestays",
    bestSeason: "Sep – May",
    palette: ["#064e3b", "#10b981", "#e0f2fe"],
    motif: "mountains-river",
    tierRates: {
      backpacker: { stay: 850, food: 500, transit: 500, activity: 450 },
      comfort: { stay: 3000, food: 1150, transit: 1150, activity: 950 },
      luxury: { stay: 8400, food: 2300, transit: 2300, activity: 1800 }
    },
    weather: {
      humidity: "84%",
      terrain: "Sohra Plateau • 1,484m",
      seasons: {
        peak: { label: "Peak (Oct–Mar)", minC: 8, maxC: 20, cond: "Clear Canyon Light", note: "Crystal blue Nongriat pools & clear Bangladesh plains views." },
        shoulder: { label: "Shoulder (Apr–May, Sep)", minC: 14, maxC: 23, cond: "Flowing Cascades", note: "Waterfalls swell while trails stay pleasant." },
        monsoon: { label: "Monsoon (Jun–Aug)", minC: 16, maxC: 21, cond: "World's Wettest", note: "Roaring Nohkalikai & Seven Sisters falls; slippery 3,500 steps to Nongriat." }
      }
    },
    ecoInsights: [
      "Stay overnight in Nongriat village homestays rather than rushing the 3,500-step root bridge trek.",
      "Do not swim with sunscreen in delicate turquoise Rainbow Falls pools.",
      "Carry reusable rain gear and zero plastic down into the canyon."
    ],
    days: [
      {
        title: "Nohkalikai Falls & Mawsmai Caves",
        morning: "Early mist-free view of 340m Nohkalikai Falls plunging off Sohra cliffs.",
        afternoon: "Explore limestone Mawsmai & Arwah fossil caves, plus Seven Sisters Falls.",
        evening: "Rest in Tyrna/Sohra eco-cottage preparing for the root-bridge trek.",
        crowdTip: "Nohkalikai is clearest before 9:30 AM before valley clouds rise."
      },
      {
        title: "Double-Decker Living Root Bridge",
        morning: "Descend 3,500 stone steps from Tyrna across suspension bridges to Nongriat.",
        afternoon: "Hike deeper to emerald Rainbow Falls & bathe gently in cool forest streams.",
        evening: "Overnight in a community homestay beside the Double-Decker Root Bridge.",
        crowdTip: "Staying in Nongriat lets you enjoy the root bridge alone at 6:30 AM."
      },
      {
        title: "Ascend Tyrna & Wei Sawdong Falls",
        morning: "Climb back up to Tyrna in cool morning air with local mandarin oranges.",
        afternoon: "Descend bamboo trail to three-tiered turquoise Wei Sawdong waterfall.",
        evening: "Sunset overlooking Mawkdok Dympep V-shaped valley.",
        crowdTip: "Early morning climb back from Nongriat beats both heat and day-trippers."
      },
      {
        title: "Dawki Umngot River & Departure",
        morning: "Drive across southern slopes to crystal-clear Umngot River at Shnongpdeng.",
        afternoon: "Quiet country-boat float over transparent river stones.",
        evening: "Return toward Shillong or Guwahati.",
        crowdTip: "Shnongpdeng upstream is far cleaner and calmer than main Dawki bridge."
      }
    ]
  },
  {
    id: "tawang",
    name: "Tawang",
    state: "Arunachal Pradesh",
    region: "Northeast",
    category: "spiritual",
    categoryLabel: "Spiritual",
    summary: "Dramatic Monpa highland town at 3,048m anchored by Asia's second-largest Buddhist monastery & Sela Pass.",
    tags: ["Tawang Monastery", "Sela Pass", "Highlands"],
    crowdPercent: 22,
    quietWindow: "06:00 – 09:30 AM",
    hourlyCrowd: [12, 24, 30, 26, 20, 10],
    ecoScore: 4.8,
    ecoHighlight: "Low-volume Inner Line Permit eco-tourism & Monpa heritage stays",
    bestSeason: "Mar – Jun, Sep – Nov",
    palette: ["#1e3a8a", "#991b1b", "#fde047"],
    motif: "ladakh-peaks",
    tierRates: {
      backpacker: { stay: 1000, food: 600, transit: 850, activity: 500 },
      comfort: { stay: 3200, food: 1200, transit: 1900, activity: 950 },
      luxury: { stay: 8600, food: 2300, transit: 3400, activity: 1800 }
    },
    weather: {
      humidity: "63%",
      terrain: "Eastern Himalaya • 3,048m",
      seasons: {
        peak: { label: "Peak (Apr–Jun, Sep–Nov)", minC: 4, maxC: 18, cond: "Crisp & Dramatic", note: "Sela Tunnel & pass views shine; pack warm layers." },
        shoulder: { label: "Shoulder (Mar, Nov)", minC: -1, maxC: 13, cond: "Snow-Dusted Passes", note: "Early snow at Sela & Bum La; peaceful monasteries." },
        monsoon: { label: "Winter/Monsoon (Dec–Feb, Jul–Aug)", minC: -8, maxC: 15, cond: "Heavy Snow / Rain", note: "Winter wonderland with frozen lakes Dec–Feb; rainy Jul–Aug." }
      }
    },
    ecoInsights: [
      "Obtain your Arunachal Inner Line Permit (ILP) online before departing Guwahati/Tezpur.",
      "Stay in Monpa homestays in Zemithang or Dirang to support local conservation.",
      "Do not litter along Sela Pass or high-altitude Sangetsar (Madhuri) Lake."
    ],
    days: [
      {
        title: "Sela Pass & Tawang Arrival",
        morning: "Cross snow-fringed Sela Pass (4,170m) & Sela Lake prayer flags.",
        afternoon: "Arrive in Tawang via Nuranang (Jang) Waterfall.",
        evening: "Rest and acclimatize over warm Monpa zan & butter tea.",
        crowdTip: "The new Sela Tunnel keeps winter travel reliable and smooth."
      },
      {
        title: "Tawang Monastery & Urgelling",
        morning: "6:30 AM dawn chants at 400-year-old Tawang Galden Namgey Lhatse Monastery.",
        afternoon: "Visit Ani Gompa nunnery, Urgelling birthplace of the 6th Dalai Lama, and War Memorial.",
        evening: "Browse local Monpa hand-made paper (Mon Shugu) & woodcraft.",
        crowdTip: "Morning prayers at Tawang Monastery welcome respectful quiet observers."
      },
      {
        title: "Sangetsar Lake & PT Tso Lakes",
        morning: "Drive past glacial Pankang Teng Tso (PT Tso) to pine-stumped Sangetsar Lake.",
        afternoon: "Optional permitted excursion toward Zemithang valley & Gorsam Chorten.",
        evening: "Traditional thukpa & yak-cheese momos in town.",
        crowdTip: "Bum La / Sangetsar permits are arranged a day prior in Tawang DC office."
      },
      {
        title: "Dirang Sangti Valley Descent",
        morning: "Descend toward Dirang and stroll black-necked crane habitat at Sangti Valley.",
        afternoon: "Visit Dirang Dzong stone village & kiwi orchards.",
        evening: "Continue toward Tezpur or Guwahati.",
        crowdTip: "Sangti Valley is an idyllic overnight break on the return leg."
      }
    ]
  }
];

(() => {
  const COORDS_BY_ID = {
    "taj-mahal-agra": [27.1751, 78.0421],
    "jaipur": [26.9124, 75.7873],
    "udaipur": [24.5854, 73.7125],
    "jodhpur": [26.2389, 73.0243],
    "jaisalmer": [26.9157, 70.9083],
    "pushkar": [26.4897, 74.5511],
    "delhi": [28.6562, 77.2410],
    "amritsar": [31.6200, 74.8765],
    "varanasi": [25.3176, 82.9739],
    "vrindavan": [27.5806, 77.7006],
    "rishikesh": [30.0869, 78.2676],
    "haridwar": [29.9457, 78.1642],
    "mussoorie": [30.4598, 78.0644],
    "nainital": [29.3919, 79.4542],
    "kedarnath": [30.7346, 79.0669],
    "valley-of-flowers": [30.7280, 79.6053],
    "shimla": [31.1048, 77.1734],
    "manali": [32.2432, 77.1892],
    "spiti-valley": [32.2266, 78.0715],
    "srinagar": [34.0837, 74.7973],
    "gulmarg": [34.0484, 74.3805],
    "leh-ladakh": [34.1526, 77.5771],
    "goa": [15.2993, 74.1240],
    "mumbai": [18.9220, 72.8347],
    "ajanta-ellora": [20.0258, 75.1780],
    "rann-of-kutch": [23.7337, 69.8597],
    "statue-of-unity": [21.8380, 73.7191],
    "khajuraho": [24.8318, 79.9199],
    "bandhavgarh": [23.7225, 81.0241],
    "pachmarhi": [22.4674, 78.4346],
    "munnar": [10.0889, 77.0595],
    "alleppey": [9.4981, 76.3388],
    "fort-kochi": [9.9658, 76.2421],
    "varkala": [8.7379, 76.7163],
    "coorg": [12.3375, 75.8069],
    "mysore": [12.2958, 76.6394],
    "hampi": [15.3350, 76.4600],
    "ooty": [11.4102, 76.6950],
    "madurai": [9.9195, 78.1193],
    "tirupati": [13.6288, 79.4192],
    "puducherry": [11.9416, 79.8083],
    "andaman-nicobar": [11.6234, 92.7265],
    "darjeeling": [27.0410, 88.2663],
    "kolkata": [22.5726, 88.3639],
    "sundarbans": [21.9497, 89.1833],
    "puri-konark": [19.8135, 85.8312],
    "gangtok": [27.3314, 88.6138],
    "kaziranga": [26.5775, 93.1711],
    "shillong": [25.5788, 91.8933],
    "cherrapunji": [25.2702, 91.7323],
    "tawang": [27.5861, 91.8594]
  };

  window.INDIA_DESTINATIONS.forEach((dest) => {
    const pair = COORDS_BY_ID[dest.id];
    if (pair) {
      dest.lat = pair[0];
      dest.lon = pair[1];
    }
  });
})();

