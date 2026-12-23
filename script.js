/**
 * TRAVEL AMJAD – Standalone Static Website Script
 * Pure Vanilla JavaScript (ES6+) · Zero Frameworks · Zero Build Dependencies
 * Ready for direct upload to GitHub Pages or any static web host.
 */
(function () {
  'use strict';

  /* ========================================================================
     1. Assets & Default Editable Content
     ======================================================================== */
  const ASSET_IMAGES = {
    heroSlide1: './assets/images/hero-slide-1.png',
    heroSlide2: './assets/images/hero-slide-2.png',
    heroSlide3: './assets/images/hero-slide-3.png',
    heroAlpine: './assets/images/hero-alpine-valley.jpg',
    kyotoBamboo: './assets/images/dest-kyoto-bamboo.jpg',
    amalfiCoast: './assets/images/dest-amalfi-coast.jpg',
    moroccoMedina: './assets/images/dest-morocco-medina.jpg',
    icelandHighlands: './assets/images/dest-iceland-highlands.jpg',
    portraitPhotographer: './assets/images/portrait-travel-photographer.jpg',
  };

  const DEFAULT_HERO_SLIDES = [
    {
      src: ASSET_IMAGES.heroSlide1,
      alt: 'Travel Amjad banner featuring alpine peaks, turquoise lake, and traveler overlooking mountain scenery',
    },
    {
      src: ASSET_IMAGES.heroSlide2,
      alt: 'Jagged Karakoram snow peaks rising above a braided glacial river and lush green meadow',
    },
    {
      src: ASSET_IMAGES.heroSlide3,
      alt: 'Luminous turquoise mountain lake framed by steep sunlit cliffs and rocky shoreline',
    },
    {
      src: ASSET_IMAGES.heroAlpine,
      alt: 'Cinematic alpine landscape overlooking snow-dusted mountains and turquoise river valley at golden hour',
    },
  ];

  const STORAGE_KEYS = {
    catalog: 'travel_amjad_static_catalog_v1',
    messages: 'travel_amjad_static_messages_v1',
  };

  const DEFAULT_DATA = {
    settings: {
      siteName: 'TRAVEL AMJAD',
      tagline: 'Explore. Discover. Live The Journey.',
      seoDescription:
        'Explore breathtaking destinations, editorial travel stories, documentary photography, and cinematic travel videos with Travel Amjad.',
      contactEmail: 'hello@travelamjad.com',
      heroHeading: 'Explore The World, One Journey At A Time.',
      heroSubtitle:
        'Discover breathtaking destinations, unforgettable experiences, and stories from every corner of the world.',
      heroImage: ASSET_IMAGES.heroAlpine,
      welcomeTitle: 'Welcome to My Travel World',
      welcomeBody:
        'Welcome to Travel Amjad—a personal travel journal, photography portfolio, and visual storytelling archive born from a deep passion for travelling, photography, discovering new cultures, and sharing memorable experiences. Every destination has a story, and every journey creates a memory. All sample guides below are editable templates ready to be updated with Amjad’s confirmed journeys in the Admin Dashboard.',
      aboutTitle: 'Behind the Lens & Notebook',
      aboutBio:
        'Travel Amjad brings together long-form travel writing, documentary photography, and short travel films in one calm editorial home. Driven by curiosity for landscapes, architecture, local traditions, and unhurried encounters, this journal turns distant horizons into lasting visual stories.\n\nNote for site owner: This biography is realistic editable placeholder text. Open the Admin Dashboard to personalize your story, confirmed destinations, photography gear, and upcoming chapters without editing code.',
      aboutPhilosophy: 'Every destination has a story. Every journey creates a memory.',
      aboutImage: ASSET_IMAGES.portraitPhotographer,
      instagramUrl: 'https://instagram.com',
      facebookUrl: 'https://facebook.com',
      youtubeUrl: 'https://youtube.com',
      footerCopyright: 'Travel Amjad. All rights reserved.',
    },
    destinations: [
      {
        id: 'pakistan',
        slug: 'pakistan',
        name: 'Northern Valleys',
        country: 'Pakistan',
        region: 'Asia',
        summary:
          'Sample category featuring dramatic Karakoram peaks, emerald glacial rivers, mountain passes, and warm highland hospitality.',
        overview:
          'From terraced apricot orchards and historic mountain forts to turquoise glacial rivers winding beneath towering snow-dusted summits, Northern Pakistan offers extraordinary alpine beauty and timeless hospitality.\n\nThis sample destination entry is ready to be replaced or expanded in the Admin Dashboard with Amjad’s confirmed itineraries, local notes, and original photography.',
        bestTimeToVisit: 'April – October',
        highlights: [
          'Golden-hour valley overlooks along glacial rivers',
          'Historic stone forts and traditional alpine villages',
          'High-altitude turquoise lakes and pine trails',
          'Regional mountain hospitality and culinary traditions',
        ],
        coverImage: ASSET_IMAGES.heroAlpine,
        imageAlt:
          'Sunlit alpine valley with turquoise glacial river and snow-dusted mountain peaks at golden hour',
        latitude: 36.3167,
        longitude: 74.65,
        published: true,
        isSamplePlaceholder: true,
      },
      {
        id: 'turkey',
        slug: 'turkey',
        name: 'Istanbul & Aegean Coast',
        country: 'Turkey',
        region: 'Europe',
        summary:
          'Sample category highlighting historic domes, coastal limestone towns, sun-warmed bazaars, and rich culinary heritage.',
        overview:
          'Where continents meet across shimmering straits and turquoise bays, Turkey weaves centuries of architectural heritage with vibrant neighborhood tea houses, coastal promenades, and sunlit hillsides.\n\nEdit or replace this sample category anytime from the Admin Dashboard once confirmed trips are ready to publish.',
        bestTimeToVisit: 'April – June & September – October',
        highlights: [
          'Golden-hour coastal terraces and harbor viewpoints',
          'Historic courtyard architecture and artisan craft markets',
          'Traditional morning breakfasts and regional tea rituals',
          'Scenic coastal footpaths overlooking emerald waters',
        ],
        coverImage: ASSET_IMAGES.amalfiCoast,
        imageAlt:
          'Sun-drenched Mediterranean coastal hillsides, limestone stairs, and emerald sea waters',
        latitude: 38.6431,
        longitude: 34.8289,
        published: true,
        isSamplePlaceholder: true,
      },
      {
        id: 'uae',
        slug: 'uae',
        name: 'Dubai & Heritage Oases',
        country: 'UAE',
        region: 'Middle East',
        summary:
          'Sample category blending sculpted desert horizons, shaded courtyard architecture, coastal promenades, and modern skylines.',
        overview:
          'Beyond glittering waterfront skylines, the United Arab Emirates reveals tranquil heritage quarters, wind-tower courtyards, palm oases, and amber desert dunes bathed in late afternoon light.\n\nThis editable sample guide demonstrates how Middle Eastern destinations are organized across Travel Amjad.',
        bestTimeToVisit: 'November – March',
        highlights: [
          'Shaded heritage courtyards and carved wooden doorways',
          'Amber golden-hour desert vistas and quiet oases',
          'Waterfront promenades and contemporary architecture',
          'Fragrant spice markets and traditional Emirati coffee',
        ],
        coverImage: ASSET_IMAGES.moroccoMedina,
        imageAlt:
          'Warm sunlit courtyard archway with carved wooden doors, olive tree, and brass lantern',
        latitude: 25.2048,
        longitude: 55.2708,
        published: true,
        isSamplePlaceholder: true,
      },
      {
        id: 'switzerland',
        slug: 'switzerland',
        name: 'Alpine Valleys',
        country: 'Switzerland',
        region: 'Europe',
        summary:
          'Sample category showcasing dramatic glacial cliffs, timber villages, scenic ridge paths, and crisp alpine waters.',
        overview:
          'Crisp mountain air, emerald green alpine pastures, cascading cliffside waterfalls, and scenic rail climbs define Switzerland’s iconic valleys—rewarding patient photographers in every season.\n\nCustomize this sample destination card and map pin inside the Admin Dashboard.',
        bestTimeToVisit: 'June – September & December – February',
        highlights: [
          'Panoramic valley overlooks above winding glacial streams',
          'Mossy highland trails and cascading basalt waterfalls',
          'Timber chalet architecture and mountain meadows',
          'Scenic alpine railways and ridge-top walking routes',
        ],
        coverImage: ASSET_IMAGES.icelandHighlands,
        imageAlt:
          'Lush green alpine highlands, cascading waterfall, and braided glacial stream under soft clouds',
        latitude: 46.5935,
        longitude: 7.9091,
        published: true,
        isSamplePlaceholder: true,
      },
      {
        id: 'saudi-arabia',
        slug: 'saudi-arabia',
        name: 'AlUla & Historic Quarters',
        country: 'Saudi Arabia',
        region: 'Middle East',
        summary:
          'Sample category celebrating sandstone canyons, ancient oasis heritage, sunlit earthen walls, and tranquil desert evenings.',
        overview:
          'From ancient sandstone valleys and palm-shaded oases to historic mudbrick walkways and welcoming hospitality, Saudi Arabia offers striking light and profound cultural depth.\n\nUse the Admin Dashboard to replace this sample template with confirmed stories and photography.',
        bestTimeToVisit: 'October – March',
        highlights: [
          'Warm sandstone architecture and carved heritage entrances',
          'Palm-lined oasis trails during golden hour',
          'Stargazing over quiet desert horizons',
          'Traditional Arabic coffee and artisan cultural districts',
        ],
        coverImage: ASSET_IMAGES.moroccoMedina,
        imageAlt:
          'Golden afternoon sunlight illuminating earthen plaster archways and handcrafted wooden doors',
        latitude: 26.6084,
        longitude: 37.9232,
        published: true,
        isSamplePlaceholder: true,
      },
      {
        id: 'malaysia',
        slug: 'malaysia',
        name: 'Highlands & Heritage Lanes',
        country: 'Malaysia',
        region: 'Asia',
        summary:
          'Sample category exploring emerald rainforest trails, misty tea highlands, historic wooden sanctuaries, and celebrated street kitchens.',
        overview:
          'Malaysia pairs lush tropical greenery and cool misty highlands with vibrant multicultural heritage streets, fragrant morning markets, and serene forest walkways.\n\nUpdate this editable sample category in the Admin Dashboard as confirmed trips are added.',
        bestTimeToVisit: 'March – October',
        highlights: [
          'Early morning walks beneath towering emerald canopy groves',
          'Misty highland trails and historic timber architecture',
          'Vibrant culinary heritage and morning spice markets',
          'Tranquil coastal coves and island retreats',
        ],
        coverImage: ASSET_IMAGES.kyotoBamboo,
        imageAlt:
          'Serene stone path through towering emerald green forest groves illuminated by morning light',
        latitude: 4.4721,
        longitude: 101.3801,
        published: true,
        isSamplePlaceholder: true,
      },
      {
        id: 'maldives',
        slug: 'maldives',
        name: 'Coral Atolls',
        country: 'Maldives',
        region: 'Asia',
        summary:
          'Sample category capturing luminous turquoise lagoons, quiet coastal horizons, golden-hour sea breezes, and unhurried island calm.',
        overview:
          'Surrounded by clear turquoise waters and powdery coral sands, the Maldives is a serene canvas of shifting ocean blues, warm sunrise light, and unhurried coastal rhythms.\n\nThis sample destination card can be edited, published, or replaced anytime from the Admin Dashboard.',
        bestTimeToVisit: 'November – April',
        highlights: [
          'Luminous turquoise lagoon horizons at sunrise',
          'Quiet coastal boardwalks and palm-lined beaches',
          'Minimalist island light ideal for coastal photography',
          'Peaceful sunset views over the Indian Ocean',
        ],
        coverImage: ASSET_IMAGES.amalfiCoast,
        imageAlt: 'Clear emerald-turquoise coastal waters glowing beneath warm afternoon sunlight',
        latitude: 5.1128,
        longitude: 72.99,
        published: true,
        isSamplePlaceholder: true,
      },
    ],
    stories: [
      {
        id: 'golden-hour-over-northern-valleys',
        slug: 'golden-hour-over-northern-valleys',
        title: 'Golden Hour Above the Glacial Valley: Notes on Alpine Light',
        subtitle:
          'An editorial sample dispatch on waking early along mountain overlooks, shifting ridge mists, and framing wide natural landscapes.',
        destinationId: 'pakistan',
        destinationName: 'Northern Valleys',
        country: 'Pakistan',
        category: 'Mountain Trails',
        publishedDate: 'November 14, 2026',
        readTime: '6 min read',
        coverImage: ASSET_IMAGES.heroAlpine,
        imageAlt:
          'Golden hour sunlight illuminating snow-dusted peaks and winding turquoise glacial river',
        galleryImages: [ASSET_IMAGES.heroAlpine, ASSET_IMAGES.icelandHighlands],
        youtubeUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
        excerpt:
          'High above timber villages and winding pine trails, the final twenty minutes of daylight transform snow peaks into warm ivory and amber.',
        content:
          'Editorial Sample Notice: The narrative below is realistic sample travel writing created to showcase Travel Amjad’s long-form magazine layout. Replace it in the Admin Dashboard with Amjad’s own confirmed stories and photographs.\n\nAlpine light moves quickly. One moment a deep valley lies in cool forest shadow; minutes later, warm golden rays spill over the western pass, igniting glacial waters in luminous turquoise.\n\nCarrying a single prime lens encourages a slower pace of observation. Finding a quiet wooden overlook along the ridge allows the eye to trace the full geometry of the landscape—steep cliff walls, meandering roads, clusters of hillside homes, and distant snowfields catching the last warmth of day.\n\nAs dusk settles, woodsmoke rises gently from valley hearths and tea is poured in warm glasses—a reminder that every destination has a story and every journey creates a memory.',
        published: true,
        isSamplePlaceholder: true,
      },
      {
        id: 'sunlit-steps-along-the-aegean',
        slug: 'sunlit-steps-along-the-aegean',
        title: 'Limestone Steps & Coastal Terraces in Late Afternoon Light',
        subtitle:
          'An editorial sample feature exploring slow coastal walking trails, sun-warmed stone villages, and tranquil sea views.',
        destinationId: 'turkey',
        destinationName: 'Istanbul & Aegean Coast',
        country: 'Turkey',
        category: 'Coastal Journeys',
        publishedDate: 'October 28, 2026',
        readTime: '5 min read',
        coverImage: ASSET_IMAGES.amalfiCoast,
        imageAlt: 'Sunlit limestone steps descending past greenery toward calm turquoise harbor waters',
        galleryImages: [ASSET_IMAGES.amalfiCoast, ASSET_IMAGES.portraitPhotographer],
        youtubeUrl: '',
        excerpt:
          'Away from busy coastal roads, stone stairways link terraced hillsides, artisan workshops, and sunlit balconies suspended above emerald water.',
        content:
          'Editorial Sample Notice: This article serves as editable sample editorial copy illustrating long-form story presentation on Travel Amjad.\n\nAlong steeper coastal hillsides, quiet stone footpaths are the true arteries of daily life. Worn limestone steps wind past whitewashed garden walls, citrus trees, and doorways framed by hand-painted ceramics.\n\nLate afternoon brings a golden softness across the bay. Small boats settle along calm piers far below while swifts trace arcs over tiled roofs. Slow travel along the coast is measured not in kilometers covered, but in unhurried conversations and salt breezes at dusk.',
        published: true,
        isSamplePlaceholder: true,
      },
      {
        id: 'courtyards-of-warm-stone-and-shadow',
        slug: 'courtyards-of-warm-stone-and-shadow',
        title: 'Inside Quiet Courtyards, Carved Doors & Amber Afternoon Light',
        subtitle:
          'An editorial sample essay on heritage courtyard craftsmanship, geometric shadows, and calm architectural sanctuaries.',
        destinationId: 'uae',
        destinationName: 'Dubai & Heritage Oases',
        country: 'UAE',
        category: 'Architecture & Heritage',
        publishedDate: 'October 09, 2026',
        readTime: '6 min read',
        coverImage: ASSET_IMAGES.moroccoMedina,
        imageAlt: 'Sunlit courtyard archway with carved cedar doors, potted olive tree, and brass lantern',
        galleryImages: [ASSET_IMAGES.moroccoMedina],
        youtubeUrl: '',
        excerpt:
          'Through arched plaster doorways and hammered brass lanterns, traditional courtyards transform warm sunlight into shifting patterns across stone and cedar.',
        content:
          'Editorial Sample Notice: Sample editorial travel story provided as editable placeholder content for Travel Amjad.\n\nTraditional courtyard architecture understands sunlight as a living material. Thick earthen walls shield interior rooms from midday heat, while open-sky gardens draw gentle breezes across tiled walkways and potted olive trees.\n\nEvery surface reflects human patience: geometric plaster reliefs, carved timber doors, and warm terracotta floors softened by afternoon shadows—an enduring study in balance, hospitality, and craft.',
        published: true,
        isSamplePlaceholder: true,
      },
      {
        id: 'emerald-highlands-and-cascading-waters',
        slug: 'emerald-highlands-and-cascading-waters',
        title: 'Where Glacial Rivers Meet Basalt Cliffs in the Alpine Highlands',
        subtitle:
          'An editorial sample field journal exploring dramatic mountain weather, misty valleys, and patient landscape photography.',
        destinationId: 'switzerland',
        destinationName: 'Alpine Valleys',
        country: 'Switzerland',
        category: 'Wilderness & Landscape',
        publishedDate: 'September 21, 2026',
        readTime: '7 min read',
        coverImage: ASSET_IMAGES.icelandHighlands,
        imageAlt: 'Green mossy volcanic and alpine ridges with a silver waterfall cascading toward a river',
        galleryImages: [ASSET_IMAGES.icelandHighlands, ASSET_IMAGES.heroAlpine],
        youtubeUrl: '',
        excerpt:
          'Under soft silver clouds, verdant ridges glow in deep velvet green while meltwater threads through dark stone canyons.',
        content:
          'Editorial Sample Notice: Editable sample story demonstrating photography-first storytelling on Travel Amjad.\n\nIn the high valleys, scale resets itself within minutes. Clouds drift across lush plateaus, revealing and concealing slender waterfalls that tumble down sheer rock faces.\n\nSoft overcast skies—often overlooked in travel photography—become an extraordinary gift here, allowing every shade of pine green, moss, and wet stone to register with quiet richness.',
        published: true,
        isSamplePlaceholder: true,
      },
      {
        id: 'morning-mist-through-emerald-groves',
        slug: 'morning-mist-through-emerald-groves',
        title: 'First Light Through Emerald Forest Paths & Quiet Heritage Lanes',
        subtitle:
          'An editorial sample notebook on waking before sunrise to photograph dappled forest light and peaceful stone walkways.',
        destinationId: 'malaysia',
        destinationName: 'Highlands & Heritage Lanes',
        country: 'Malaysia',
        category: 'Nature & Culture',
        publishedDate: 'August 30, 2026',
        readTime: '5 min read',
        coverImage: ASSET_IMAGES.kyotoBamboo,
        imageAlt: 'Morning sunbeams filtering through tall green forest canopy along a stone pathway',
        galleryImages: [ASSET_IMAGES.kyotoBamboo],
        youtubeUrl: '',
        excerpt:
          'When early morning mist still rests on hillside groves, narrow stone lanes invite unhurried footsteps and quiet observation.',
        content:
          'Editorial Sample Notice: Editable sample travel narrative ready to personalize in the Admin Dashboard.\n\nBefore morning traffic begins, hillside pathways sit in a serene hush. Rising sunlight slices diagonally through tall green groves, turning shadowed leaves into luminous gold.\n\nTaking time to linger with a notebook and camera reveals the subtle details that make every journey unforgettable.',
        published: true,
        isSamplePlaceholder: true,
      },
      {
        id: 'desert-heritage-and-oasis-light',
        slug: 'desert-heritage-and-oasis-light',
        title: 'Warm Shadows & Oasis Quiet: Notes from Sandstone Heritage Trails',
        subtitle:
          'An editorial sample reflection on golden-hour sandstone architecture, tranquil courtyards, and desert hospitality.',
        destinationId: 'saudi-arabia',
        destinationName: 'AlUla & Historic Quarters',
        country: 'Saudi Arabia',
        category: 'Heritage & Light',
        publishedDate: 'August 12, 2026',
        readTime: '5 min read',
        coverImage: ASSET_IMAGES.moroccoMedina,
        imageAlt: 'Warm sunlit archway and historic courtyard garden in golden hour light',
        galleryImages: [ASSET_IMAGES.moroccoMedina, ASSET_IMAGES.heroAlpine],
        youtubeUrl: '',
        excerpt:
          'In the golden hour before evening settles over oasis palms, warm plaster walls and carved doorways glow softly with centuries of craft.',
        content:
          'Editorial Sample Notice: Editable sample story ready for Amjad’s confirmed reflections in the Admin Dashboard.\n\nDesert light transforms everything it touches during the final hour before sunset. Sandstone tones deepen into warm sand gold while shaded archways invite quiet pause over cardamom coffee.',
        published: true,
        isSamplePlaceholder: true,
      },
      {
        id: 'turquoise-horizons-at-sunrise',
        slug: 'turquoise-horizons-at-sunrise',
        title: 'Turquoise Horizons & Calm Tides: Slow Mornings by the Sea',
        subtitle:
          'An editorial sample coastal diary on minimalist seascape photography and unhurried island mornings.',
        destinationId: 'maldives',
        destinationName: 'Coral Atolls',
        country: 'Maldives',
        category: 'Island Escape',
        publishedDate: 'July 24, 2026',
        readTime: '4 min read',
        coverImage: ASSET_IMAGES.amalfiCoast,
        imageAlt: 'Luminous emerald-turquoise waters beneath warm coastal skies',
        galleryImages: [ASSET_IMAGES.amalfiCoast],
        youtubeUrl: '',
        excerpt:
          'Soft sunrise light across clear turquoise water turns simple coastal walks into meditative studies in color and calm.',
        content:
          'Editorial Sample Notice: Editable sample island journal ready to personalize inside the Admin Dashboard.\n\nBeside calm island waters, time slows to the rhythm of the tide. Morning light sketches gentle ripples across turquoise lagoons while warm sea air carries the quiet promise of an unhurried day.',
        published: true,
        isSamplePlaceholder: true,
      },
    ],
    photos: [
      {
        id: 'photo-alpine-dawn',
        title: 'Glacial River at Golden Hour',
        album: 'Mountain Horizons',
        category: 'Landscapes',
        location: 'Northern Valleys, Pakistan (Sample)',
        caption:
          'Sample gallery plate: Warm sunlight spilling over snow-dusted peaks and winding turquoise valley waters.',
        cameraSettings: '35mm · f/5.6 · 1/500s · ISO 100',
        imageUrl: ASSET_IMAGES.heroAlpine,
        imageAlt: 'Golden hour sunlight across an alpine valley and turquoise glacial river',
        aspectRatio: 'wide',
        published: true,
      },
      {
        id: 'photo-emerald-grove',
        title: 'Morning Walk in Emerald Light',
        album: 'Green Trails',
        category: 'Nature',
        location: 'Highlands, Malaysia (Sample)',
        caption:
          'Sample gallery plate: Early morning sunbeams tracing stone paving beneath tall forest groves.',
        cameraSettings: '35mm · f/2.8 · 1/250s · ISO 200',
        imageUrl: ASSET_IMAGES.kyotoBamboo,
        imageAlt: 'Stone pathway winding through towering green forest groves in morning light',
        aspectRatio: 'landscape',
        published: true,
      },
      {
        id: 'photo-coastal-portrait',
        title: 'Golden Light Along the Cliff Trail',
        album: 'On The Road',
        category: 'Portraits',
        location: 'Coastal Overlook (Sample)',
        caption:
          'Sample gallery plate: Pausing with a rangefinder camera as late-day sunlight warms coastal headlands.',
        cameraSettings: '50mm · f/2.0 · 1/1000s · ISO 100',
        imageUrl: ASSET_IMAGES.portraitPhotographer,
        imageAlt: 'Travel photographer holding a classic rangefinder camera on a sunlit coastal cliff',
        aspectRatio: 'portrait',
        published: true,
      },
      {
        id: 'photo-coastal-steps',
        title: 'Terraces Above Turquoise Waters',
        album: 'Coastal Light',
        category: 'Coastal',
        location: 'Aegean Coast, Turkey (Sample)',
        caption:
          'Sample gallery plate: Limestone staircases descending toward calm emerald harbor waters.',
        cameraSettings: '28mm · f/4.0 · 1/640s · ISO 100',
        imageUrl: ASSET_IMAGES.amalfiCoast,
        imageAlt: 'Cliffside houses and limestone stairs overlooking turquoise waters',
        aspectRatio: 'landscape',
        published: true,
      },
      {
        id: 'photo-heritage-arch',
        title: 'Cedar Doors & Courtyard Shadows',
        album: 'Architecture of Light',
        category: 'Architecture',
        location: 'Heritage Quarter, UAE / Saudi Arabia (Sample)',
        caption:
          'Sample gallery plate: Intricate plaster archways and handcrafted cedar framing a tranquil courtyard.',
        cameraSettings: '35mm · f/4.0 · 1/160s · ISO 400',
        imageUrl: ASSET_IMAGES.moroccoMedina,
        imageAlt: 'Carved wooden doors and arched courtyard in warm golden hour light',
        aspectRatio: 'landscape',
        published: true,
      },
      {
        id: 'photo-alpine-falls',
        title: 'Silver Falls Over Basalt',
        album: 'Alpine Silence',
        category: 'Landscapes',
        location: 'Alpine Valleys, Switzerland (Sample)',
        caption:
          'Sample gallery plate: Soft mist wrapping lush highland ridges and a braided glacial river valley.',
        cameraSettings: '24mm · f/8.0 · 1/125s · ISO 200',
        imageUrl: ASSET_IMAGES.icelandHighlands,
        imageAlt: 'Lush green highland ridges and slender waterfall cascading down cliffs',
        aspectRatio: 'landscape',
        published: true,
      },
    ],
    videos: [
      {
        id: 'video-alpine-symphony',
        title: 'Dawn Across the Alpine Valley (Sample Film)',
        location: 'Northern Valleys, Pakistan',
        duration: '04:18',
        category: 'Mountain Films',
        description:
          'Sample video entry demonstrating Travel Amjad’s embedded YouTube cinema player. Replace the YouTube ID and details in the Admin Dashboard.',
        youtubeId: 'LXb3EKWsInQ',
        thumbnailUrl: ASSET_IMAGES.heroAlpine,
        thumbnailAlt: 'Video thumbnail of golden hour light over an alpine river valley',
        publishedDate: 'November 2026',
        published: true,
      },
      {
        id: 'video-forest-morning',
        title: 'Quiet Mornings in Emerald Groves (Sample Film)',
        location: 'Highlands, Malaysia',
        duration: '05:42',
        category: 'Cultural Diaries',
        description:
          'Sample atmospheric travel reel highlighting ambient sounds, morning light, and slow cultural filmmaking.',
        youtubeId: 'ysz5S6PUM-U',
        thumbnailUrl: ASSET_IMAGES.kyotoBamboo,
        thumbnailAlt: 'Video thumbnail of a serene forest stone path in morning sunlight',
        publishedDate: 'October 2026',
        published: true,
      },
      {
        id: 'video-coastal-steps',
        title: 'Sunlit Steps Along the Coast (Sample Film)',
        location: 'Aegean Coast, Turkey',
        duration: '03:55',
        category: 'Coastal Stories',
        description:
          'Sample coastal short film template ready to connect with Travel Amjad’s YouTube channel videos.',
        youtubeId: 'aqz-KE-bpKQ',
        thumbnailUrl: ASSET_IMAGES.amalfiCoast,
        thumbnailAlt: 'Video thumbnail of sunlit coastal terraces and turquoise water',
        publishedDate: 'September 2026',
        published: true,
      },
      {
        id: 'video-highland-waterfalls',
        title: 'Mist, Moss & Highland Waterfalls (Sample Film)',
        location: 'Alpine Valleys, Switzerland',
        duration: '06:10',
        category: 'Wilderness',
        description:
          'Sample highland visual journal showcasing cinematic YouTube playback and structured metadata.',
        youtubeId: 'ScMzIvxBSi4',
        thumbnailUrl: ASSET_IMAGES.icelandHighlands,
        thumbnailAlt: 'Video thumbnail of green highland ridges and cascading waterfall',
        publishedDate: 'August 2026',
        published: true,
      },
    ],
    experiences: [
      {
        id: 'exp-culinary-tables',
        title: 'Regional Flavors & Morning Market Tables',
        category: 'Food',
        location: 'Editable Sample Journal',
        summary:
          'Template for sharing memorable local meals, street market ingredients, and culinary traditions encountered along the road.',
        reflection:
          'Editorial Sample Template: Use this space in the Admin Dashboard to document Amjad’s real culinary memories—from family-run kitchens and fresh spice markets to hand-brewed morning tea and regional dishes that tell the history of a place.',
        imageUrl: ASSET_IMAGES.amalfiCoast,
        imageAlt: 'Sunlit coastal terrace overlooking turquoise waters',
        published: true,
      },
      {
        id: 'exp-living-craft',
        title: 'Architecture, Craftsmanship & Living Heritage',
        category: 'Culture',
        location: 'Editable Sample Journal',
        summary:
          'Template for reflections on historic architecture, artisan workshops, music, and local traditions preserved across generations.',
        reflection:
          'Editorial Sample Template: Customize this cultural entry in the Admin Dashboard with confirmed visits to workshops, historic quarters, architectural sanctuaries, and seasonal traditions.',
        imageUrl: ASSET_IMAGES.moroccoMedina,
        imageAlt: 'Handcrafted plaster archway, carved wooden doors, and courtyard lantern',
        published: true,
      },
      {
        id: 'exp-portraits-encounters',
        title: 'Unscripted Conversations & Human Warmth',
        category: 'People',
        location: 'Editable Sample Journal',
        summary:
          'Template for honoring the hosts, artisans, guides, and everyday encounters that turn unfamiliar cities into welcoming memories.',
        reflection:
          'Editorial Sample Template: Replace with Amjad’s confirmed stories of hospitality, portraits captured with permission, and quiet exchanges that left a lasting impression.',
        imageUrl: ASSET_IMAGES.portraitPhotographer,
        imageAlt: 'Travel photographer smiling along a sunlit coastal path with a vintage camera',
        published: true,
      },
      {
        id: 'exp-high-trails',
        title: 'Mountain Ridges, Footpaths & Open Horizons',
        category: 'Adventure',
        location: 'Editable Sample Journal',
        summary:
          'Template for alpine hikes, sunrise climbs, winding scenic drives, and immersive outdoor journeys.',
        reflection:
          'Editorial Sample Template: Edit inside the Admin Dashboard to record confirmed trails, elevations, packing notes, and wilderness adventures.',
        imageUrl: ASSET_IMAGES.icelandHighlands,
        imageAlt: 'Expansive green highland trails and cascading waterfall',
        published: true,
      },
    ],
  };

  const JOURNEY_CHAPTERS = [
    {
      index: '01',
      title: 'Discovering Quiet Light & Landscapes',
      detail:
        'Editable journey chapter: Early travels sparked a lasting devotion to sunrise landscapes, mountain valleys, and patient documentary photography.',
    },
    {
      index: '02',
      title: 'Documenting Architecture, Food & Culture',
      detail:
        'Editable journey chapter: Moving slowly through historic quarters, neighborhood markets, and coastal villages to record authentic local stories.',
    },
    {
      index: '03',
      title: 'Visual Storytelling & Travel Cinema',
      detail:
        'Editable journey chapter: Combining written essays, curated photo albums, and short travel films into one cohesive editorial archive.',
    },
  ];

  const FAQ_ITEMS = [
    {
      q: 'What is Travel Amjad?',
      a: 'Travel Amjad is a personal travel magazine, documentary photography portfolio, experience journal, and visual video gallery centered on slow, respectful global travel.',
    },
    {
      q: 'How can I collaborate or license photography from Travel Amjad?',
      a: 'Editorial assignments, print licensing, and tourism storytelling inquiries can be sent directly through the Contact page.',
    },
    {
      q: 'Are the sample guides editable?',
      a: 'Yes. All destinations, travel stories, photo albums, videos, and biography copy can be edited in the built-in Admin Dashboard and exported as JSON for your static repository.',
    },
  ];

  /* ========================================================================
     2. Inline SVG Icons (Zero External Dependencies)
     ======================================================================== */
  const ICONS = {
    arrowRight:
      '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    arrowLeft:
      '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    play:
      '<svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    playLg:
      '<svg class="icon-lg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="margin-left:2px;"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    chevronDown:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
    compass:
      '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    mapPin:
      '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    calendar:
      '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    bookOpen:
      '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    camera:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    film:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>',
    globe:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    instagram:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
    facebook:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    youtube:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>',
    mail:
      '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    lock:
      '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    search:
      '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    share:
      '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
    link2:
      '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 7h3a5 5 0 0 1 5 5 5 5 0 0 1-5 5h-3m-6 0H6a5 5 0 0 1-5-5 5 5 0 0 1 5-5h3"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',
    send:
      '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    checkCircle:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="width:3rem;height:3rem;color:#28665A;margin:0 auto;" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  };

  /* ========================================================================
     3. State & Persistence Helpers
     ======================================================================== */
  function cloneDefaultData() {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  function loadCatalog() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.catalog);
      if (!raw) return cloneDefaultData();
      const parsed = JSON.parse(raw);
      return {
        settings: Object.assign({}, DEFAULT_DATA.settings, parsed.settings || {}),
        destinations: Array.isArray(parsed.destinations)
          ? parsed.destinations
          : DEFAULT_DATA.destinations,
        stories: Array.isArray(parsed.stories) ? parsed.stories : DEFAULT_DATA.stories,
        photos: Array.isArray(parsed.photos) ? parsed.photos : DEFAULT_DATA.photos,
        videos: Array.isArray(parsed.videos) ? parsed.videos : DEFAULT_DATA.videos,
        experiences: Array.isArray(parsed.experiences)
          ? parsed.experiences
          : DEFAULT_DATA.experiences,
      };
    } catch (_) {
      return cloneDefaultData();
    }
  }

  function saveCatalog() {
    try {
      localStorage.setItem(STORAGE_KEYS.catalog, JSON.stringify(state.data));
    } catch (_) {
      // Ignore storage quota errors in private browsing modes
    }
  }

  function loadMessages() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.messages);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveMessages() {
    try {
      localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(state.messages));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  const state = {
    data: loadCatalog(),
    messages: loadMessages(),
    route: { path: '/', section: '' },
    ui: {
      homeGalleryCategory: 'All',
      homeBlogCategory: 'All',
      mapRegion: 'All',
      mapSelectedId: '',
      destRegion: 'All',
      destSearch: '',
      storyCategory: 'All',
      storySearch: '',
      galleryCategory: 'All',
      galleryAlbum: 'All',
      galleryVisible: 9,
      videoCategory: 'All',
      expCategory: 'All',
      contactSubmitted: false,
      adminTab: 'settings',
      adminNotice: '',
    },
    lightbox: {
      photos: [],
      index: -1,
    },
    hero: {
      index: 0,
      timerId: null,
    },
  };

  function getHeroSlides() {
    const customHero = state.data.settings.heroImage;
    const slides = DEFAULT_HERO_SLIDES.slice();
    if (
      customHero &&
      customHero !== ASSET_IMAGES.heroAlpine &&
      !slides.some((item) => item.src === customHero)
    ) {
      slides.unshift({
        src: customHero,
        alt: state.data.settings.heroHeading || 'Travel Amjad featured landscape',
      });
    }
    return slides;
  }

  function applyHeroSlide(nextIndex) {
    const slideEls = document.querySelectorAll('#hero-slideshow .hero-slide');
    const indicatorEls = document.querySelectorAll('#hero-indicators .hero-indicator');
    if (!slideEls.length) return;
    const total = slideEls.length;
    state.hero.index = ((nextIndex % total) + total) % total;

    slideEls.forEach(function (el, idx) {
      el.classList.toggle('is-active', idx === state.hero.index);
    });
    indicatorEls.forEach(function (btn, idx) {
      const isCurrent = idx === state.hero.index;
      btn.classList.toggle('is-active', isCurrent);
      if (isCurrent) {
        btn.setAttribute('aria-current', 'true');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  }

  function stopHeroSlideshow() {
    if (state.hero.timerId !== null) {
      window.clearInterval(state.hero.timerId);
      state.hero.timerId = null;
    }
  }

  function startHeroSlideshow() {
    stopHeroSlideshow();
    const slideEls = document.querySelectorAll('#hero-slideshow .hero-slide');
    if (slideEls.length <= 1) return;
    state.hero.timerId = window.setInterval(function () {
      applyHeroSlide(state.hero.index + 1);
    }, 5200);
  }

  /* ========================================================================
     4. Security & Formatting Utilities
     ======================================================================== */
  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url, fallback) {
    const val = String(url || '').trim();
    if (!val) return fallback || '#';
    if (
      val.startsWith('./') ||
      val.startsWith('../') ||
      val.startsWith('/') ||
      val.startsWith('#') ||
      val.startsWith('https://') ||
      val.startsWith('http://') ||
      val.startsWith('mailto:')
    ) {
      return val;
    }
    return fallback || '#';
  }

  function extractYouTubeId(input) {
    const trimmed = String(input || '').trim();
    if (!trimmed) return '';
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    const match = trimmed.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    return match ? match[1] : '';
  }

  function slugify(str) {
    return (
      String(str || '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'entry-' + Date.now()
    );
  }

  function uniqueList(items) {
    return Array.from(new Set(items.filter(Boolean)));
  }

  function publishedDestinations() {
    return state.data.destinations.filter((d) => d.published !== false);
  }

  function publishedStories() {
    return state.data.stories.filter((s) => s.published !== false);
  }

  function publishedPhotos() {
    return state.data.photos.filter((p) => p.published !== false);
  }

  function publishedVideos() {
    return state.data.videos.filter((v) => v.published !== false);
  }

  function publishedExperiences() {
    return state.data.experiences.filter((e) => e.published !== false);
  }

  function updateSeo(title, description) {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) metaDesc.setAttribute('content', description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
  }

  /* ========================================================================
     5. Hash Router (GitHub Pages & Local Static Compatible)
     ======================================================================== */
  function parseHash() {
    const raw = window.location.hash || '#/';
    if (raw === '#blog-section' || raw === '#/#blog-section') {
      return { path: '/', section: 'blog-section' };
    }
    if (raw === '#welcome-section' || raw === '#/#welcome-section') {
      return { path: '/', section: 'welcome-section' };
    }
    if (raw === '#travel-map' || raw === '#/#travel-map') {
      return { path: '/', section: 'travel-map' };
    }

    const stripped = raw.replace(/^#/, '');
    if (!stripped || stripped === '/') {
      return { path: '/', section: '' };
    }
    if (stripped.startsWith('/')) {
      const parts = stripped.split('#');
      return {
        path: parts[0].replace(/\/+$/, '') || '/',
        section: parts[1] || '',
      };
    }
    return { path: '/', section: stripped };
  }

  function navigateTo(target) {
    closeMobileDrawer();
    if (target === '/#blog-section' || target === '#blog-section') {
      if (window.location.hash === '#blog-section') {
        scrollToSection('blog-section');
        updateNavActiveStates();
      } else {
        window.location.hash = '#blog-section';
      }
      return;
    }

    if (target.startsWith('#')) {
      window.location.hash = target;
      return;
    }

    const normalized = target.startsWith('/') ? target : '/' + target;
    const nextHash = '#' + normalized;
    if (window.location.hash === nextHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = nextHash;
  }

  function scrollToSection(id) {
    if (!id) return;
    let attempts = 0;
    function tryScroll() {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (attempts < 6) {
        attempts += 1;
        window.setTimeout(tryScroll, 50);
      }
    }
    window.setTimeout(tryScroll, 40);
  }

  function updateNavActiveStates() {
    const { path, section } = state.route;
    const headerBrand = document.getElementById('header-site-name');
    if (headerBrand) headerBrand.textContent = state.data.settings.siteName || 'TRAVEL AMJAD';

    document.querySelectorAll('[data-nav]').forEach((link) => {
      const target = link.getAttribute('data-nav');
      let active = false;
      if (target === '/') {
        active = path === '/' && section !== 'blog-section';
      } else if (target === '/#blog-section') {
        active = path === '/' && section === 'blog-section';
      } else if (target) {
        active = path === target || path.startsWith(target + '/');
      }
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  /* ========================================================================
     6. Reusable Partial Renderers (Breadcrumbs, Map, Footer)
     ======================================================================== */
  function renderBreadcrumbs(items) {
    return (
      '<nav class="breadcrumbs" aria-label="Breadcrumb">' +
      items
        .map((item, idx) => {
          const sep = idx > 0 ? '<span aria-hidden="true">/</span>' : '';
          if (item.path) {
            return (
              sep +
              '<a href="#' +
              escapeHtml(item.path) +
              '" data-nav="' +
              escapeHtml(item.path) +
              '">' +
              escapeHtml(item.label) +
              '</a>'
            );
          }
          return sep + '<span class="crumb-current">' + escapeHtml(item.label) + '</span>';
        })
        .join('') +
      '</nav>'
    );
  }

  function projectCoord(lat, lng) {
    return {
      x: ((lng + 180) / 360) * 1000,
      y: ((90 - lat) / 180) * 500,
    };
  }

  function renderInteractiveMapHtml() {
    const allDest = publishedDestinations();
    const regions = ['All'].concat(uniqueList(allDest.map((d) => d.region)));
    if (!regions.includes(state.ui.mapRegion)) state.ui.mapRegion = 'All';

    const visible =
      state.ui.mapRegion === 'All'
        ? allDest
        : allDest.filter((d) => d.region === state.ui.mapRegion);

    let active = visible.find((d) => d.id === state.ui.mapSelectedId) || visible[0] || null;
    if (active) state.ui.mapSelectedId = active.id;

    const linkedStory = active
      ? publishedStories().find(
          (s) =>
            s.destinationId === active.id ||
            s.country.toLowerCase() === active.country.toLowerCase() ||
            s.destinationName.toLowerCase() === active.name.toLowerCase()
        )
      : null;

    const latLines = [100, 200, 250, 300, 400]
      .map((y) => '<line x1="0" y1="' + y + '" x2="1000" y2="' + y + '"></line>')
      .join('');
    const lngLines = [125, 250, 375, 500, 625, 750, 875]
      .map((x) => '<line x1="' + x + '" y1="0" x2="' + x + '" y2="500"></line>')
      .join('');

    let arcsHtml = '';
    if (visible.length > 1) {
      arcsHtml =
        '<g fill="none" stroke="#D5A66D" stroke-width="1.25" stroke-dasharray="4 4" stroke-opacity="0.65">' +
        visible
          .slice(0, -1)
          .map((dest, idx) => {
            const p1 = projectCoord(dest.latitude, dest.longitude);
            const p2 = projectCoord(visible[idx + 1].latitude, visible[idx + 1].longitude);
            const midX = (p1.x + p2.x) / 2;
            const midY = Math.min(p1.y, p2.y) - 24;
            return (
              '<path d="M ' +
              p1.x.toFixed(1) +
              ' ' +
              p1.y.toFixed(1) +
              ' Q ' +
              midX.toFixed(1) +
              ' ' +
              midY.toFixed(1) +
              ' ' +
              p2.x.toFixed(1) +
              ' ' +
              p2.y.toFixed(1) +
              '"></path>'
            );
          })
          .join('') +
        '</g>';
    }

    const pinsHtml = visible
      .map((dest) => {
        const pt = projectCoord(dest.latitude, dest.longitude);
        const selected = active && active.id === dest.id;
        return (
          '<g class="map-pin-group" transform="translate(' +
          pt.x.toFixed(1) +
          ', ' +
          pt.y.toFixed(1) +
          ')" role="button" tabindex="0" data-map-pin="' +
          escapeHtml(dest.id) +
          '" aria-label="Select ' +
          escapeHtml(dest.name) +
          ', ' +
          escapeHtml(dest.country) +
          '">' +
          (selected ? '<circle r="16" fill="#D5A66D" fill-opacity="0.28"></circle>' : '') +
          '<circle r="' +
          (selected ? 8 : 6) +
          '" fill="' +
          (selected ? '#28665A' : '#FFFFFF') +
          '" stroke="#28665A" stroke-width="2.5"></circle>' +
          '<circle r="' +
          (selected ? 3 : 2) +
          '" fill="' +
          (selected ? '#D5A66D' : '#28665A') +
          '"></circle>' +
          '<text y="' +
          (selected ? -16 : -12) +
          '" text-anchor="middle" class="map-pin-label">' +
          escapeHtml(dest.name) +
          '</text>' +
          '</g>'
        );
      })
      .join('');

    const regionButtonsHtml = regions
      .map(
        (r) =>
          '<button type="button" class="filter-btn' +
          (state.ui.mapRegion === r ? ' is-active' : '') +
          '" data-map-region="' +
          escapeHtml(r) +
          '">' +
          escapeHtml(r) +
          '</button>'
      )
      .join('');

    const quickPinsHtml = visible
      .map(
        (dest) =>
          '<button type="button" class="map-quick-btn' +
          (active && active.id === dest.id ? ' is-active' : '') +
          '" data-map-pin="' +
          escapeHtml(dest.id) +
          '">' +
          '<span style="color:#28665A;display:inline-flex;">' +
          ICONS.mapPin +
          '</span><span>' +
          escapeHtml(dest.name) +
          '</span></button>'
      )
      .join('');

    const previewHtml = active
      ? '<div class="card-media"><img src="' +
        escapeHtml(safeUrl(active.coverImage, ASSET_IMAGES.heroAlpine)) +
        '" alt="' +
        escapeHtml(active.imageAlt) +
        '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
        '<div class="card-body">' +
        '<div class="card-copy">' +
        '<p class="meta-line tabular-nums">' +
        escapeHtml(active.country) +
        ' · ' +
        escapeHtml(active.region) +
        ' · ' +
        Number(active.latitude).toFixed(2) +
        '°, ' +
        Number(active.longitude).toFixed(2) +
        '°</p>' +
        '<h3 class="card-title card-title-lg">' +
        escapeHtml(active.name) +
        '</h3>' +
        '<p class="card-text">' +
        escapeHtml(active.summary) +
        '</p>' +
        (active.isSamplePlaceholder
          ? '<p class="meta-bronze">Editable sample pin · Update with confirmed travels in Admin</p>'
          : '') +
        '</div>' +
        '<div class="map-preview-actions">' +
        '<button type="button" class="btn btn-primary btn-full" data-nav="/destinations/' +
        escapeHtml(active.slug) +
        '"><span>Explore Destination</span>' +
        ICONS.arrowRight +
        '</button>' +
        (linkedStory
          ? '<button type="button" class="btn btn-soft btn-full" data-nav="/stories/' +
            escapeHtml(linkedStory.slug) +
            '">' +
            '<span style="color:#28665A;display:inline-flex;">' +
            ICONS.bookOpen +
            '</span><span style="overflow:hidden;text-overflow:ellipsis;">Read Story: ' +
            escapeHtml(linkedStory.title) +
            '</span></button>'
          : '') +
        '</div></div>'
      : '<div class="card-body"><p class="meta-line">Select a destination pin on the map to explore photography and travel stories.</p></div>';

    return (
      '<div class="interactive-map-root">' +
      '<div class="map-toolbar">' +
      '<div class="filter-bar filter-bar-white">' +
      regionButtonsHtml +
      '</div>' +
      '<p class="meta-line tabular-nums">' +
      visible.length +
      ' mapped ' +
      (visible.length === 1 ? 'destination' : 'destinations') +
      ' · Click any marker to preview</p>' +
      '</div>' +
      '<div class="map-layout">' +
      '<div class="map-panel">' +
      '<div class="map-canvas">' +
      '<svg viewBox="0 0 1000 500" role="img" aria-label="Interactive travel map showing featured destinations">' +
      '<g stroke="#263B36" stroke-opacity="0.06" stroke-width="1">' +
      latLines +
      lngLines +
      '</g>' +
      '<g fill="#DCECE7" stroke="#28665A" stroke-opacity="0.22" stroke-width="1.2">' +
      '<path d="M90,95 L165,70 L245,82 L292,115 L278,162 L238,195 L208,238 L182,258 L162,226 L132,196 L104,155 Z"></path>' +
      '<path d="M320,45 L385,38 L405,78 L362,102 L322,82 Z"></path>' +
      '<path d="M235,270 L288,284 L334,322 L318,382 L286,442 L262,455 L246,396 L228,332 Z"></path>' +
      '<path d="M448,88 L508,72 L566,85 L588,125 L562,158 L525,168 L486,166 L454,152 L442,124 Z"></path>' +
      '<path d="M432,74 L452,72 L456,84 L436,86 Z"></path>' +
      '<path d="M454,182 L526,178 L585,204 L608,266 L584,335 L546,394 L510,396 L486,336 L456,282 L440,224 Z"></path>' +
      '<path d="M578,80 L688,68 L805,82 L884,116 L868,165 L828,202 L780,236 L728,256 L685,240 L645,260 L608,220 L585,170 Z"></path>' +
      '<path d="M862,148 L880,142 L888,166 L870,180 L858,168 Z"></path>' +
      '<path d="M775,272 L836,278 L866,296 L812,302 L768,288 Z"></path>' +
      '<path d="M792,334 L868,328 L908,365 L892,414 L832,420 L786,386 Z"></path>' +
      '<path d="M936,418 L954,406 L962,434 L942,446 Z"></path>' +
      '</g>' +
      arcsHtml +
      pinsHtml +
      '</svg>' +
      '</div>' +
      '<div class="map-quick-pins">' +
      quickPinsHtml +
      '</div>' +
      '</div>' +
      '<div class="map-preview-card">' +
      previewHtml +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function renderFooter() {
    const footerEl = document.getElementById('site-footer');
    if (!footerEl) return;
    const s = state.data.settings;
    const dests = publishedDestinations().slice(0, 7);
    const recent = publishedStories().slice(0, 4);

    footerEl.innerHTML =
      '<div class="container footer-inner">' +
      '<div class="footer-grid">' +
      '<div style="display:flex;flex-direction:column;gap:0.9rem;">' +
      '<a href="#/" class="brand-link" data-nav="/">' +
      '<span style="color:#28665A;display:inline-flex;">' +
      ICONS.compass +
      '</span><span class="font-serif" style="font-size:1.5rem;font-weight:600;letter-spacing:-0.015em;">' +
      escapeHtml(s.siteName) +
      '</span></a>' +
      '<p style="font-size:0.875rem;font-weight:500;color:#8C6D3F;">' +
      escapeHtml(s.tagline) +
      '</p>' +
      '<p style="font-size:0.875rem;color:#4F635E;line-height:1.65;">' +
      escapeHtml(s.aboutPhilosophy) +
      '</p>' +
      '<div style="padding-top:0.25rem;display:flex;flex-direction:column;gap:0.6rem;">' +
      '<a href="mailto:' +
      escapeHtml(s.contactEmail) +
      '" style="display:inline-flex;align-items:center;gap:0.5rem;font-size:0.875rem;color:#263B36;">' +
      '<span style="color:#28665A;display:inline-flex;">' +
      ICONS.mail +
      '</span><span>' +
      escapeHtml(s.contactEmail) +
      '</span></a>' +
      '<div class="footer-social-row">' +
      '<a href="' +
      escapeHtml(safeUrl(s.instagramUrl, 'https://instagram.com')) +
      '" target="_blank" rel="noopener noreferrer" aria-label="Travel Amjad on Instagram" class="social-icon-btn">' +
      ICONS.instagram +
      '</a>' +
      '<a href="' +
      escapeHtml(safeUrl(s.facebookUrl, 'https://facebook.com')) +
      '" target="_blank" rel="noopener noreferrer" aria-label="Travel Amjad on Facebook" class="social-icon-btn">' +
      ICONS.facebook +
      '</a>' +
      '<a href="' +
      escapeHtml(safeUrl(s.youtubeUrl, 'https://youtube.com')) +
      '" target="_blank" rel="noopener noreferrer" aria-label="Travel Amjad on YouTube" class="social-icon-btn">' +
      ICONS.youtube +
      '</a>' +
      '</div></div></div>' +
      '<div>' +
      '<h3 class="footer-heading">Quick Links</h3>' +
      '<ul class="footer-links">' +
      [
        { label: 'Home', path: '/' },
        { label: 'Destinations', path: '/destinations' },
        { label: 'Travel Stories', path: '/stories' },
        { label: 'Photo Gallery', path: '/gallery' },
        { label: 'Videos', path: '/videos' },
        { label: 'Experiences', path: '/experiences' },
        { label: 'About Amjad', path: '/about' },
        { label: 'Blog', path: '/#blog-section' },
        { label: 'Contact', path: '/contact' },
      ]
        .map(
          (l) =>
            '<li><a href="#' +
            escapeHtml(l.path.replace(/^\/#/, '')) +
            '" data-nav="' +
            escapeHtml(l.path) +
            '">' +
            escapeHtml(l.label) +
            '</a></li>'
        )
        .join('') +
      '</ul></div>' +
      '<div>' +
      '<h3 class="footer-heading">Destinations</h3>' +
      '<ul class="footer-links">' +
      dests
        .map(
          (d) =>
            '<li><a href="#/destinations/' +
            escapeHtml(d.slug) +
            '" data-nav="/destinations/' +
            escapeHtml(d.slug) +
            '">' +
            escapeHtml(d.country) +
            '</a></li>'
        )
        .join('') +
      '</ul></div>' +
      '<div>' +
      '<h3 class="footer-heading">Recent Travel Stories</h3>' +
      '<ul class="footer-links" style="gap:0.85rem;">' +
      recent
        .map(
          (st) =>
            '<li><a href="#/stories/' +
            escapeHtml(st.slug) +
            '" data-nav="/stories/' +
            escapeHtml(st.slug) +
            '">' +
            '<span class="footer-story-title">' +
            escapeHtml(st.title) +
            '</span>' +
            '<span class="meta-line" style="display:block;margin-top:0.15rem;">' +
            escapeHtml(st.country) +
            ' · ' +
            escapeHtml(st.publishedDate) +
            '</span></a></li>'
        )
        .join('') +
      '</ul></div>' +
      '<div>' +
      '<h3 class="footer-heading">Information</h3>' +
      '<ul class="footer-links">' +
      '<li><a href="#/privacy" data-nav="/privacy">Privacy Policy</a></li>' +
      '<li><a href="#/terms" data-nav="/terms">Terms &amp; Conditions</a></li>' +
      '<li><a href="#/contact" data-nav="/contact">Contact Form</a></li>' +
      '<li style="padding-top:0.5rem;"><a href="#/admin" data-nav="/admin" style="display:inline-flex;align-items:center;gap:0.4rem;color:#28665A;font-weight:500;">' +
      ICONS.lock +
      '<span>Admin Dashboard</span></a></li>' +
      '</ul></div>' +
      '</div>' +
      '<div class="footer-bottom">' +
      '<p>© ' +
      new Date().getFullYear() +
      ' ' +
      escapeHtml(s.footerCopyright) +
      '</p>' +
      '<p>Sample destination categories and stories are editable templates managed in the built-in Admin Dashboard.</p>' +
      '</div>' +
      '</div>';
  }

  /* ========================================================================
     7. Page Renderers
     ======================================================================== */
  function renderHomePage() {
    const s = state.data.settings;
    const dests = publishedDestinations();
    const stories = publishedStories();
    const photos = publishedPhotos();
    const videos = publishedVideos();
    const exps = publishedExperiences();

    updateSeo(s.siteName + ' – ' + s.tagline, s.seoDescription);

    const leadStory = stories[0];
    const secondaryStories = stories.slice(1, 4);

    const galleryCats = ['All'].concat(uniqueList(photos.map((p) => p.category)));
    if (!galleryCats.includes(state.ui.homeGalleryCategory)) state.ui.homeGalleryCategory = 'All';
    const filteredGallery = (
      state.ui.homeGalleryCategory === 'All'
        ? photos
        : photos.filter((p) => p.category === state.ui.homeGalleryCategory)
    ).slice(0, 6);

    const blogCats = ['All'].concat(uniqueList(stories.map((st) => st.category)).slice(0, 4));
    if (!blogCats.includes(state.ui.homeBlogCategory)) state.ui.homeBlogCategory = 'All';
    const filteredBlogPosts = (
      state.ui.homeBlogCategory === 'All'
        ? stories
        : stories.filter((st) => st.category === state.ui.homeBlogCategory)
    ).slice(0, 4);

    // Store current gallery list for lightbox indexing
    window.__homeGalleryList = filteredGallery;

    const heroSlides = getHeroSlides();
    if (state.hero.index >= heroSlides.length) state.hero.index = 0;

    return (
      '<main>' +
      /* 1. HERO BANNER (Smooth Continuous Dissolve Slideshow) */
      '<section class="hero">' +
      '<div class="hero-slideshow" id="hero-slideshow">' +
      heroSlides
        .map(
          (slide, idx) =>
            '<img src="' +
            escapeHtml(safeUrl(slide.src, ASSET_IMAGES.heroSlide1)) +
            '" alt="' +
            escapeHtml(slide.alt) +
            '" class="hero-slide' +
            (idx === state.hero.index ? ' is-active' : '') +
            '" referrerpolicy="no-referrer" />'
        )
        .join('') +
      '</div>' +
      '<div class="hero-scrim" aria-hidden="true"></div>' +
      '<div class="container hero-content">' +
      '<div class="hero-copy">' +
      '<p class="hero-tagline">' +
      escapeHtml(s.tagline) +
      '</p>' +
      '<h1 class="hero-title">' +
      escapeHtml(s.heroHeading) +
      '</h1>' +
      '<p class="hero-subtitle">' +
      escapeHtml(s.heroSubtitle) +
      '</p>' +
      '<div class="hero-actions">' +
      '<button type="button" class="btn btn-primary btn-lg" data-nav="/destinations"><span>Explore Destinations</span>' +
      ICONS.arrowRight +
      '</button>' +
      '<button type="button" class="btn btn-glass btn-lg" data-nav="/videos">' +
      ICONS.play +
      '<span>Watch Travel Videos</span></button>' +
      '</div></div></div>' +
      '<a href="#welcome-section" class="scroll-indicator" data-scroll="welcome-section" aria-label="Scroll to Welcome section">' +
      '<span>Scroll</span>' +
      ICONS.chevronDown +
      '</a>' +
      '<div class="hero-indicators" id="hero-indicators" role="tablist" aria-label="Hero slideshow controls">' +
      heroSlides
        .map(
          (_, idx) =>
            '<button type="button" class="hero-indicator' +
            (idx === state.hero.index ? ' is-active' : '') +
            '" data-hero-slide="' +
            idx +
            '" aria-label="Show hero image ' +
            (idx + 1) +
            '"' +
            (idx === state.hero.index ? ' aria-current="true"' : '') +
            '></button>'
        )
        .join('') +
      '</div>' +
      '</section>' +
      /* 2. WELCOME TO TRAVEL AMJAD */
      '<section id="welcome-section" class="section bg-ivory">' +
      '<div class="container">' +
      '<div class="welcome-grid">' +
      '<div class="portrait-frame">' +
      '<img src="' +
      escapeHtml(safeUrl(s.aboutImage, ASSET_IMAGES.portraitPhotographer)) +
      '" alt="Editorial portrait of a travel photographer holding a film camera overlooking coastal cliffs" loading="lazy" referrerpolicy="no-referrer" />' +
      '</div>' +
      '<div class="welcome-copy">' +
      '<p class="kicker">Personal Travel Journal &amp; Photography Portfolio</p>' +
      '<h2 class="welcome-title">' +
      escapeHtml(s.welcomeTitle) +
      '</h2>' +
      '<p class="welcome-body">' +
      escapeHtml(s.welcomeBody) +
      '</p>' +
      '<p class="welcome-quote">“' +
      escapeHtml(s.aboutPhilosophy) +
      '”</p>' +
      '<div class="stats-strip">' +
      '<div><p class="stat-value tabular-nums">' +
      dests.length +
      '</p><p class="stat-label">Destination Guides</p></div>' +
      '<div><p class="stat-value tabular-nums">' +
      stories.length +
      '</p><p class="stat-label">Editorial Stories</p></div>' +
      '<div><p class="stat-value tabular-nums">' +
      photos.length +
      '</p><p class="stat-label">Curated Plates</p></div>' +
      '</div>' +
      '<div><button type="button" class="btn btn-primary" data-nav="/about"><span>More About Me</span>' +
      ICONS.arrowRight +
      '</button></div>' +
      '</div></div></div>' +
      '</section>' +
      /* 3. EXPLORE DESTINATIONS */
      '<section class="section bg-white border-y">' +
      '<div class="container">' +
      '<div class="section-head">' +
      '<div class="section-head-copy">' +
      '<p class="kicker">Curated Guides</p>' +
      '<h2 class="section-title">Explore Destinations</h2>' +
      '<p class="section-desc">Thoughtfully researched sample destination notebooks featuring timing notes, visual essays, and highlights—fully customizable in the Admin Dashboard.</p>' +
      '</div>' +
      '<button type="button" class="text-link" data-nav="/destinations"><span>View All Destinations</span>' +
      ICONS.arrowRight +
      '</button>' +
      '</div>' +
      '<div class="grid-4">' +
      dests
        .slice(0, 4)
        .map((dest) => {
          const count = stories.filter(
            (st) =>
              st.destinationId === dest.id ||
              st.country.toLowerCase() === dest.country.toLowerCase()
          ).length;
          return (
            '<article class="card card-ivory card-lift">' +
            '<div class="card-media"><img src="' +
            escapeHtml(safeUrl(dest.coverImage, ASSET_IMAGES.heroAlpine)) +
            '" alt="' +
            escapeHtml(dest.imageAlt) +
            '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
            '<div class="card-body">' +
            '<div class="card-copy">' +
            '<p class="meta-line tabular-nums">' +
            escapeHtml(dest.country) +
            ' · ' +
            count +
            ' ' +
            (count === 1 ? 'Travel Story' : 'Travel Stories') +
            (dest.isSamplePlaceholder ? ' · Sample' : '') +
            '</p>' +
            '<h3 class="card-title card-title-lg">' +
            escapeHtml(dest.name) +
            '</h3>' +
            '<p class="card-text line-clamp-3">' +
            escapeHtml(dest.summary) +
            '</p>' +
            '</div>' +
            '<button type="button" class="text-link" data-nav="/destinations/' +
            escapeHtml(dest.slug) +
            '"><span>Explore Destination</span>' +
            ICONS.arrowRight +
            '</button>' +
            '</div></article>'
          );
        })
        .join('') +
      '</div>' +
      '<div class="section-footer-cta">' +
      '<button type="button" class="btn btn-outline-ivory" data-nav="/destinations"><span>View All Destinations</span><span style="color:#28665A;display:inline-flex;">' +
      ICONS.arrowRight +
      '</span></button>' +
      '</div></div></section>' +
      /* 4. LATEST TRAVEL STORIES */
      '<section class="section bg-ivory">' +
      '<div class="container">' +
      '<div class="section-head">' +
      '<div class="section-head-copy">' +
      '<p class="kicker">Editorial Dispatches</p>' +
      '<h2 class="section-title">Latest Travel Stories</h2>' +
      '<p class="section-desc">Long-form travel writing, photography notes, and quiet moments from around the world.</p>' +
      '</div>' +
      '<button type="button" class="text-link" data-nav="/stories"><span>View All Stories</span>' +
      ICONS.arrowRight +
      '</button>' +
      '</div>' +
      (leadStory
        ? '<article class="lead-story">' +
          '<div class="lead-story-media"><img src="' +
          escapeHtml(safeUrl(leadStory.coverImage, ASSET_IMAGES.heroAlpine)) +
          '" alt="' +
          escapeHtml(leadStory.imageAlt) +
          '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
          '<div class="lead-story-body">' +
          '<div class="card-copy" style="gap:0.75rem;">' +
          '<p class="meta-line">' +
          escapeHtml(leadStory.destinationName) +
          ', ' +
          escapeHtml(leadStory.country) +
          ' · ' +
          escapeHtml(leadStory.publishedDate) +
          ' · ' +
          escapeHtml(leadStory.readTime) +
          '</p>' +
          '<h3 class="lead-story-title">' +
          escapeHtml(leadStory.title) +
          '</h3>' +
          '<p class="card-text" style="font-size:0.95rem;">' +
          escapeHtml(leadStory.excerpt) +
          '</p>' +
          '</div>' +
          '<div><button type="button" class="btn btn-primary" data-nav="/stories/' +
          escapeHtml(leadStory.slug) +
          '"><span>Read More</span>' +
          ICONS.arrowRight +
          '</button></div>' +
          '</div></article>'
        : '') +
      '<div class="grid-3">' +
      secondaryStories
        .map(
          (st) =>
            '<article class="card card-white">' +
            '<div class="card-media"><img src="' +
            escapeHtml(safeUrl(st.coverImage, ASSET_IMAGES.heroAlpine)) +
            '" alt="' +
            escapeHtml(st.imageAlt) +
            '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
            '<div class="card-body">' +
            '<div class="card-copy">' +
            '<p class="meta-line">' +
            escapeHtml(st.destinationName) +
            ', ' +
            escapeHtml(st.country) +
            ' · ' +
            escapeHtml(st.publishedDate) +
            '</p>' +
            '<h3 class="card-title">' +
            escapeHtml(st.title) +
            '</h3>' +
            '<p class="card-text line-clamp-3">' +
            escapeHtml(st.excerpt) +
            '</p>' +
            '</div>' +
            '<button type="button" class="text-link" data-nav="/stories/' +
            escapeHtml(st.slug) +
            '"><span>Read More</span>' +
            ICONS.arrowRight +
            '</button>' +
            '</div></article>'
        )
        .join('') +
      '</div>' +
      '<div class="section-footer-cta">' +
      '<button type="button" class="btn btn-outline-white" data-nav="/stories"><span>View All Stories</span><span style="color:#28665A;display:inline-flex;">' +
      ICONS.arrowRight +
      '</span></button>' +
      '</div></div></section>' +
      /* 5. TRAVEL PHOTOGRAPHY GALLERY */
      '<section class="section bg-white border-y">' +
      '<div class="container">' +
      '<div class="section-head">' +
      '<div class="section-head-copy">' +
      '<p class="kicker">Visual Archive</p>' +
      '<h2 class="section-title">Travel Photography Gallery</h2>' +
      '<p class="section-desc">Select any plate to inspect it in the full-screen lightbox with location notes and camera exposure details.</p>' +
      '</div>' +
      '<div class="filter-bar filter-bar-ivory">' +
      galleryCats
        .map(
          (cat) =>
            '<button type="button" class="filter-btn' +
            (state.ui.homeGalleryCategory === cat ? ' is-active' : '') +
            '" data-home-gallery-cat="' +
            escapeHtml(cat) +
            '">' +
            escapeHtml(cat) +
            '</button>'
        )
        .join('') +
      '</div>' +
      '</div>' +
      '<div class="masonry-grid">' +
      filteredGallery
        .map((photo, idx) => {
          const ratioClass =
            photo.aspectRatio === 'portrait'
              ? 'ratio-portrait'
              : photo.aspectRatio === 'wide'
              ? 'ratio-wide'
              : 'ratio-landscape';
          return (
            '<figure class="masonry-item card-ivory" tabindex="0" role="button" data-lightbox-source="home" data-lightbox-idx="' +
            idx +
            '">' +
            '<div class="masonry-media"><img src="' +
            escapeHtml(safeUrl(photo.imageUrl, ASSET_IMAGES.heroAlpine)) +
            '" alt="' +
            escapeHtml(photo.imageAlt) +
            '" class="' +
            ratioClass +
            '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
            '<figcaption class="masonry-caption">' +
            '<div class="masonry-caption-row">' +
            '<h3 class="masonry-title">' +
            escapeHtml(photo.title) +
            '</h3>' +
            '<span class="meta-line" style="flex-shrink:0;">' +
            escapeHtml(photo.category) +
            '</span>' +
            '</div>' +
            '<p class="masonry-desc">' +
            escapeHtml(photo.caption) +
            '</p>' +
            '</figcaption></figure>'
          );
        })
        .join('') +
      '</div>' +
      '<div class="section-footer-cta">' +
      '<button type="button" class="btn btn-primary" data-nav="/gallery"><span>Explore Full Gallery</span>' +
      ICONS.arrowRight +
      '</button>' +
      '</div></div></section>' +
      /* 6. TRAVEL VIDEOS */
      '<section class="section bg-sage-soft">' +
      '<div class="container">' +
      '<div class="section-head">' +
      '<div class="section-head-copy">' +
      '<p class="kicker">Motion &amp; Sound</p>' +
      '<h2 class="section-title">Travel Videos</h2>' +
      '<p class="section-desc">Short cinematic travel films and YouTube dispatches capturing atmosphere, movement, and natural soundscapes.</p>' +
      '</div>' +
      '<button type="button" class="text-link" data-nav="/videos"><span>Watch All Videos</span>' +
      ICONS.arrowRight +
      '</button>' +
      '</div>' +
      '<div class="grid-2">' +
      videos
        .slice(0, 2)
        .map(
          (video) =>
            '<article class="card card-white">' +
            '<button type="button" class="video-trigger" data-play-video="' +
            escapeHtml(video.id) +
            '" aria-label="Play video: ' +
            escapeHtml(video.title) +
            '">' +
            '<img src="' +
            escapeHtml(safeUrl(video.thumbnailUrl, ASSET_IMAGES.heroAlpine)) +
            '" alt="' +
            escapeHtml(video.thumbnailAlt) +
            '" loading="lazy" referrerpolicy="no-referrer" />' +
            '<span class="video-overlay" aria-hidden="true"><span class="play-circle">' +
            ICONS.playLg +
            '</span></span></button>' +
            '<div class="card-body">' +
            '<div class="card-copy">' +
            '<p class="meta-line tabular-nums">' +
            escapeHtml(video.location) +
            ' · ' +
            escapeHtml(video.duration) +
            ' · ' +
            escapeHtml(video.category) +
            '</p>' +
            '<h3 class="card-title">' +
            escapeHtml(video.title) +
            '</h3>' +
            '<p class="card-text">' +
            escapeHtml(video.description) +
            '</p>' +
            '</div></div></article>'
        )
        .join('') +
      '</div>' +
      '<div class="section-footer-cta">' +
      '<button type="button" class="btn btn-outline-white" data-nav="/videos"><span>Watch All Videos</span><span style="color:#28665A;display:inline-flex;">' +
      ICONS.arrowRight +
      '</span></button>' +
      '</div></div></section>' +
      /* 7. TRAVEL BLOG (Directly under Videos, linked from Top Nav Blog menu) */
      '<section id="blog-section" class="section bg-white border-y">' +
      '<div class="container">' +
      '<div class="section-head">' +
      '<div class="section-head-copy">' +
      '<p class="kicker">Travel Journal &amp; Essays</p>' +
      '<h2 class="section-title">Travel Blog</h2>' +
      '<p class="section-desc">Destination guides, photography dispatches, and personal essays written on the road—filter by topic or open any article to read in full.</p>' +
      '</div>' +
      '<div class="filter-bar filter-bar-ivory">' +
      blogCats
        .map(
          (cat) =>
            '<button type="button" class="filter-btn' +
            (state.ui.homeBlogCategory === cat ? ' is-active' : '') +
            '" data-home-blog-cat="' +
            escapeHtml(cat) +
            '">' +
            escapeHtml(cat) +
            '</button>'
        )
        .join('') +
      '</div>' +
      '</div>' +
      '<div class="grid-2">' +
      filteredBlogPosts
        .map(
          (post) =>
            '<article class="blog-card">' +
            '<div class="blog-card-media"><img src="' +
            escapeHtml(safeUrl(post.coverImage, ASSET_IMAGES.heroAlpine)) +
            '" alt="' +
            escapeHtml(post.imageAlt) +
            '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
            '<div class="blog-card-body">' +
            '<div class="card-copy">' +
            '<p class="meta-line tabular-nums">' +
            escapeHtml(post.category) +
            ' · ' +
            escapeHtml(post.publishedDate) +
            ' · ' +
            escapeHtml(post.readTime) +
            '</p>' +
            '<h3 class="card-title">' +
            escapeHtml(post.title) +
            '</h3>' +
            '<p class="card-text line-clamp-3">' +
            escapeHtml(post.excerpt) +
            '</p>' +
            '</div>' +
            '<div class="blog-card-footer">' +
            '<span class="meta-bronze">' +
            escapeHtml(post.destinationName) +
            ', ' +
            escapeHtml(post.country) +
            '</span>' +
            '<button type="button" class="text-link" data-nav="/stories/' +
            escapeHtml(post.slug) +
            '"><span>Read Post</span>' +
            ICONS.arrowRight +
            '</button>' +
            '</div></div></article>'
        )
        .join('') +
      '</div>' +
      '<div class="section-footer-cta">' +
      '<button type="button" class="btn btn-primary" data-nav="/stories"><span>Explore All Blog Posts</span>' +
      ICONS.arrowRight +
      '</button>' +
      '</div></div></section>' +
      /* 8. MY TRAVEL EXPERIENCES */
      '<section class="section bg-ivory">' +
      '<div class="container">' +
      '<div class="section-head">' +
      '<div class="section-head-copy">' +
      '<p class="kicker">Field Journal</p>' +
      '<h2 class="section-title">My Travel Experiences</h2>' +
      '<p class="section-desc">Editable journal chapters organized around food, culture, people, and outdoor adventure—ready to be personalized with Amjad’s confirmed memories.</p>' +
      '</div>' +
      '<button type="button" class="text-link" data-nav="/experiences"><span>More Experiences</span>' +
      ICONS.arrowRight +
      '</button>' +
      '</div>' +
      '<div class="grid-4">' +
      exps
        .slice(0, 4)
        .map(
          (exp) =>
            '<article class="card card-white">' +
            '<div class="card-media"><img src="' +
            escapeHtml(safeUrl(exp.imageUrl, ASSET_IMAGES.heroAlpine)) +
            '" alt="' +
            escapeHtml(exp.imageAlt) +
            '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
            '<div class="card-body">' +
            '<div class="card-copy">' +
            '<p class="meta-bronze">' +
            escapeHtml(exp.category) +
            ' · ' +
            escapeHtml(exp.location) +
            '</p>' +
            '<h3 class="card-title">' +
            escapeHtml(exp.title) +
            '</h3>' +
            '<p class="card-text">' +
            escapeHtml(exp.summary) +
            '</p>' +
            '</div>' +
            '<button type="button" class="text-link" data-open-exp="' +
            escapeHtml(exp.id) +
            '"><span>Read Reflection</span>' +
            ICONS.arrowRight +
            '</button>' +
            '</div></article>'
        )
        .join('') +
      '</div>' +
      '<div class="section-footer-cta">' +
      '<button type="button" class="btn btn-outline-white" data-nav="/experiences"><span>More Experiences</span><span style="color:#28665A;display:inline-flex;">' +
      ICONS.arrowRight +
      '</span></button>' +
      '</div></div></section>' +
      /* 9. INTERACTIVE TRAVEL MAP */
      '<section id="travel-map" class="section bg-white border-y">' +
      '<div class="container">' +
      '<div class="section-head-copy" style="margin-bottom:2.5rem;">' +
      '<p class="kicker">Global Atlas</p>' +
      '<h2 class="section-title">Interactive Travel Map</h2>' +
      '<p class="section-desc">Explore mapped destinations by clicking any pin to view photographs, coordinates, and connected travel stories. Update pin coordinates anytime in the Admin Dashboard.</p>' +
      '</div>' +
      renderInteractiveMapHtml() +
      '</div></section>' +
      /* 10. FOLLOW MY JOURNEY */
      '<section class="section bg-ivory">' +
      '<div class="container">' +
      '<div class="social-banner">' +
      '<div class="social-banner-grid">' +
      '<div class="section-head-copy">' +
      '<p class="kicker">Follow My Journey</p>' +
      '<h2 class="section-title">Let&apos;s Explore The World Together</h2>' +
      '<p class="section-desc">Join Travel Amjad on Instagram, Facebook, and YouTube for behind-the-scenes photography notes, film releases, and real-time travel updates.</p>' +
      '<div style="padding-top:0.5rem;">' +
      '<a href="' +
      escapeHtml(safeUrl(s.instagramUrl, 'https://instagram.com')) +
      '" target="_blank" rel="noopener noreferrer" class="btn btn-primary">' +
      ICONS.compass +
      '<span>Follow My Journey</span></a>' +
      '</div></div>' +
      '<div class="social-cards">' +
      [
        {
          name: 'Instagram',
          handle: '@travelamjad',
          detail: 'Daily frames & light studies',
          url: safeUrl(s.instagramUrl, 'https://instagram.com'),
          icon: ICONS.instagram,
        },
        {
          name: 'Facebook',
          handle: 'Travel Amjad',
          detail: 'Stories & travel notes',
          url: safeUrl(s.facebookUrl, 'https://facebook.com'),
          icon: ICONS.facebook,
        },
        {
          name: 'YouTube',
          handle: 'Travel Amjad Films',
          detail: '4K travel cinema & guides',
          url: safeUrl(s.youtubeUrl, 'https://youtube.com'),
          icon: ICONS.youtube,
        },
      ]
        .map(
          (item) =>
            '<a href="' +
            escapeHtml(item.url) +
            '" target="_blank" rel="noopener noreferrer" class="social-card">' +
            '<span style="color:#28665A;display:inline-flex;">' +
            item.icon +
            '</span>' +
            '<div><h3 class="font-serif" style="font-size:1.125rem;font-weight:500;">' +
            escapeHtml(item.name) +
            '</h3><p class="social-card-handle">' +
            escapeHtml(item.handle) +
            '</p><p class="social-card-detail">' +
            escapeHtml(item.detail) +
            '</p></div></a>'
        )
        .join('') +
      '</div></div></div></div></section>' +
      '</main>'
    );
  }

  function renderAboutPage() {
    const s = state.data.settings;
    updateSeo(
      'About Amjad – ' + s.siteName,
      'Meet the creator behind Travel Amjad—personal introduction, travel journey, documentary photography approach, and storytelling vision.'
    );
    const paragraphs = String(s.aboutBio || '')
      .split(/\n+/)
      .filter(Boolean);

    return (
      '<main class="section-page bg-ivory"><div class="container">' +
      renderBreadcrumbs([{ label: 'Home', path: '/' }, { label: 'About Amjad' }]) +
      '<section class="about-split">' +
      '<div>' +
      '<div class="portrait-frame" style="aspect-ratio:3/4;border:1px solid rgba(38,59,54,0.1);">' +
      '<img src="' +
      escapeHtml(safeUrl(s.aboutImage, ASSET_IMAGES.portraitPhotographer)) +
      '" alt="Editorial portrait of travel photographer Amjad outdoors at golden hour" referrerpolicy="no-referrer" />' +
      '</div>' +
      '<p class="meta-line font-serif" style="font-style:italic;margin-top:0.75rem;">Editorial portrait placeholder — customizable from the Admin Dashboard.</p>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:1.35rem;">' +
      '<p class="kicker">About Travel Amjad</p>' +
      '<h1 class="page-title">' +
      escapeHtml(s.aboutTitle) +
      '</h1>' +
      '<div class="prose">' +
      paragraphs
        .map(
          (p, i) =>
            '<p class="' + (i === 0 ? 'editorial-dropcap' : '') + '">' + escapeHtml(p) + '</p>'
        )
        .join('') +
      '</div>' +
      '<blockquote class="pull-quote">' +
      '<p>“' +
      escapeHtml(s.aboutPhilosophy) +
      '”</p>' +
      '<footer>— ' +
      escapeHtml(s.siteName) +
      ' · ' +
      escapeHtml(s.tagline) +
      '</footer></blockquote>' +
      '<div class="grid-2">' +
      [
        {
          icon: ICONS.camera,
          title: 'Documentary Photography',
          desc: 'Natural-light frames focused on landscape texture, architectural craft, and authentic atmosphere.',
        },
        {
          icon: ICONS.compass,
          title: 'Slow Travel Guides',
          desc: 'Practical, unhurried destination notebooks highlighting timing, trails, and quiet neighborhoods.',
        },
        {
          icon: ICONS.film,
          title: 'Visual Travel Films',
          desc: 'Ambient short-form travel cinema paired with embedded YouTube storytelling.',
        },
        {
          icon: ICONS.globe,
          title: 'Cultural Respect',
          desc: 'Thoughtful curiosity for regional kitchens, living heritage, and human hospitality.',
        },
      ]
        .map(
          (pillar) =>
            '<div class="panel-card" style="display:flex;flex-direction:column;gap:0.6rem;">' +
            '<span style="color:#28665A;display:inline-flex;">' +
            pillar.icon +
            '</span>' +
            '<h2 class="font-serif" style="font-size:1.125rem;font-weight:500;">' +
            escapeHtml(pillar.title) +
            '</h2>' +
            '<p class="card-text">' +
            escapeHtml(pillar.desc) +
            '</p></div>'
        )
        .join('') +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:1rem;padding-top:0.5rem;">' +
      '<button type="button" class="btn btn-primary" data-nav="/contact"><span>Get In Touch</span>' +
      ICONS.arrowRight +
      '</button>' +
      '<button type="button" class="btn btn-outline-white" data-nav="/gallery"><span>View Photography Portfolio</span></button>' +
      '</div></div></section>' +
      '<section class="section-divider">' +
      '<div class="section-head-copy" style="margin-bottom:2.25rem;">' +
      '<p class="kicker">The Travel Journey</p>' +
      '<h2 class="section-title">Chapters of Exploration</h2>' +
      '</div>' +
      '<div class="grid-3">' +
      JOURNEY_CHAPTERS.map(
        (ch) =>
          '<div class="panel-card" style="display:flex;flex-direction:column;gap:0.65rem;padding:1.75rem;">' +
          '<p class="font-serif tabular-nums" style="font-size:1.5rem;color:#D5A66D;font-weight:500;">' +
          escapeHtml(ch.index) +
          '.</p>' +
          '<h3 class="card-title">' +
          escapeHtml(ch.title) +
          '</h3>' +
          '<p class="card-text">' +
          escapeHtml(ch.detail) +
          '</p></div>'
      ).join('') +
      '</div></section>' +
      '<section class="section-divider" style="max-width:52rem;">' +
      '<p class="kicker" style="margin-bottom:0.5rem;">Frequently Asked</p>' +
      '<h2 class="section-title" style="margin-bottom:2rem;">About This Travel Journal</h2>' +
      '<dl style="display:flex;flex-direction:column;gap:1.25rem;">' +
      FAQ_ITEMS.map(
        (item) =>
          '<div class="panel-card" style="display:flex;flex-direction:column;gap:0.5rem;">' +
          '<dt class="card-title">' +
          escapeHtml(item.q) +
          '</dt>' +
          '<dd class="card-text">' +
          escapeHtml(item.a) +
          '</dd></div>'
      ).join('') +
      '</dl></section>' +
      '</div></main>'
    );
  }

  function renderDestinationsPage() {
    const s = state.data.settings;
    const allDest = publishedDestinations();
    const stories = publishedStories();
    updateSeo(
      'Destinations – ' + s.siteName,
      'Explore countries, cities, travel stories, and destination photography across the globe.'
    );

    const regions = ['All'].concat(uniqueList(allDest.map((d) => d.region)));
    if (!regions.includes(state.ui.destRegion)) state.ui.destRegion = 'All';
    const q = state.ui.destSearch.trim().toLowerCase();

    const filtered = allDest.filter((d) => {
      const regionMatch = state.ui.destRegion === 'All' || d.region === state.ui.destRegion;
      const searchMatch =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q);
      return regionMatch && searchMatch;
    });

    return (
      '<main class="section-page bg-ivory"><div class="container">' +
      renderBreadcrumbs([{ label: 'Home', path: '/' }, { label: 'Destinations' }]) +
      '<div class="section-head-copy" style="margin-bottom:2.5rem;">' +
      '<p class="kicker">World Directory</p>' +
      '<h1 class="page-title">Explore Destinations</h1>' +
      '<p class="section-desc">Browse countries and regions, inspect timing notes, and open each destination guide for connected photography, videos, and travel stories.</p>' +
      '</div>' +
      '<div class="toolbar-row">' +
      '<div class="filter-bar filter-bar-white">' +
      regions
        .map(
          (r) =>
            '<button type="button" class="filter-btn' +
            (state.ui.destRegion === r ? ' is-active' : '') +
            '" data-dest-region="' +
            escapeHtml(r) +
            '">' +
            escapeHtml(r) +
            '</button>'
        )
        .join('') +
      '</div>' +
      '<div class="search-wrap">' +
      ICONS.search +
      '<input type="search" id="dest-search-input" class="input input-white search-input" placeholder="Search countries or cities..." value="' +
      escapeHtml(state.ui.destSearch) +
      '" />' +
      '</div></div>' +
      (filtered.length
        ? '<div class="grid-3">' +
          filtered
            .map((dest) => {
              const count = stories.filter(
                (st) =>
                  st.destinationId === dest.id ||
                  st.country.toLowerCase() === dest.country.toLowerCase()
              ).length;
              return (
                '<article class="card card-white card-lift">' +
                '<div class="card-media"><img src="' +
                escapeHtml(safeUrl(dest.coverImage, ASSET_IMAGES.heroAlpine)) +
                '" alt="' +
                escapeHtml(dest.imageAlt) +
                '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
                '<div class="card-body">' +
                '<div class="card-copy">' +
                '<p class="meta-line tabular-nums">' +
                escapeHtml(dest.country) +
                ' · ' +
                escapeHtml(dest.region) +
                ' · ' +
                count +
                ' ' +
                (count === 1 ? 'Story' : 'Stories') +
                '</p>' +
                '<h2 class="card-title card-title-lg">' +
                escapeHtml(dest.name) +
                '</h2>' +
                '<p class="card-text line-clamp-3">' +
                escapeHtml(dest.summary) +
                '</p>' +
                '</div>' +
                '<button type="button" class="text-link" data-nav="/destinations/' +
                escapeHtml(dest.slug) +
                '"><span>Explore Destination</span>' +
                ICONS.arrowRight +
                '</button>' +
                '</div></article>'
              );
            })
            .join('') +
          '</div>'
        : '<div class="panel-card" style="text-align:center;padding:3rem;"><h2 class="card-title">No destinations match your filter</h2><button type="button" class="btn btn-primary" style="margin-top:1rem;" data-reset-dest="1">Reset Filters</button></div>') +
      '<section class="section-divider">' +
      '<div class="section-head-copy" style="margin-bottom:2rem;">' +
      '<p class="kicker">Interactive Atlas</p>' +
      '<h2 class="section-title">Explore on the World Map</h2>' +
      '</div>' +
      renderInteractiveMapHtml() +
      '</section>' +
      '</div></main>'
    );
  }

  function renderDestinationDetailPage(slug) {
    const dest = state.data.destinations.find((d) => d.slug === slug || d.id === slug);
    if (!dest) {
      return (
        '<main class="section-page bg-ivory"><div class="container" style="text-align:center;padding-block:4rem;">' +
        '<h1 class="section-title">Destination Not Found</h1>' +
        '<p class="section-desc" style="margin:0.75rem auto 1.5rem;">The destination guide you requested could not be located.</p>' +
        '<button type="button" class="btn btn-primary" data-nav="/destinations">' +
        ICONS.arrowLeft +
        '<span>Back to All Destinations</span></button></div></main>'
      );
    }

    updateSeo(dest.name + ', ' + dest.country + ' – ' + state.data.settings.siteName, dest.summary);

    const relatedStories = publishedStories().filter(
      (s) =>
        s.destinationId === dest.id ||
        s.country.toLowerCase() === dest.country.toLowerCase() ||
        s.destinationName.toLowerCase() === dest.name.toLowerCase()
    );
    const relatedPhotos = publishedPhotos().filter(
      (p) =>
        p.location.toLowerCase().includes(dest.name.toLowerCase()) ||
        p.location.toLowerCase().includes(dest.country.toLowerCase())
    );
    const relatedVideos = publishedVideos().filter(
      (v) =>
        v.location.toLowerCase().includes(dest.name.toLowerCase()) ||
        v.location.toLowerCase().includes(dest.country.toLowerCase())
    );
    window.__detailPhotosList = relatedPhotos;

    const paragraphs = String(dest.overview || '')
      .split(/\n+/)
      .filter(Boolean);

    return (
      '<main class="section-page bg-ivory"><div class="container">' +
      renderBreadcrumbs([
        { label: 'Home', path: '/' },
        { label: 'Destinations', path: '/destinations' },
        { label: dest.name + ', ' + dest.country },
      ]) +
      '<div class="detail-hero">' +
      '<img src="' +
      escapeHtml(safeUrl(dest.coverImage, ASSET_IMAGES.heroAlpine)) +
      '" alt="' +
      escapeHtml(dest.imageAlt) +
      '" referrerpolicy="no-referrer" />' +
      '<div class="hero-scrim" aria-hidden="true"></div>' +
      '<div class="detail-hero-caption">' +
      '<p class="hero-tagline">' +
      escapeHtml(dest.country) +
      ' · ' +
      escapeHtml(dest.region) +
      (dest.isSamplePlaceholder ? ' · Editable Sample Guide' : '') +
      '</p>' +
      '<h1 class="hero-title">' +
      escapeHtml(dest.name) +
      '</h1></div></div>' +
      '<div class="editorial-split">' +
      '<div style="display:flex;flex-direction:column;gap:1.5rem;">' +
      '<p class="font-serif" style="font-size:1.35rem;line-height:1.55;color:#263B36;">' +
      escapeHtml(dest.summary) +
      '</p>' +
      '<div class="prose">' +
      paragraphs
        .map(
          (p, i) =>
            '<p class="' + (i === 0 ? 'editorial-dropcap' : '') + '">' + escapeHtml(p) + '</p>'
        )
        .join('') +
      '</div>' +
      (dest.highlights && dest.highlights.length
        ? '<div class="section-divider" style="margin-top:1.5rem;padding-top:2rem;">' +
          '<h2 class="section-title" style="font-size:1.65rem;margin-bottom:1.25rem;">Notable Highlights</h2>' +
          '<ul class="highlights-grid">' +
          dest.highlights
            .map(
              (item, i) =>
                '<li class="highlight-item"><span class="highlight-num tabular-nums">0' +
                (i + 1) +
                '.</span><span>' +
                escapeHtml(item) +
                '</span></li>'
            )
            .join('') +
          '</ul></div>'
        : '') +
      '</div>' +
      '<aside>' +
      '<div class="panel-card" style="display:flex;flex-direction:column;gap:1.25rem;">' +
      '<h2 class="card-title">Travel Information</h2>' +
      '<dl class="info-list">' +
      '<div class="info-row"><span style="color:#28665A;">' +
      ICONS.mapPin +
      '</span><div><dt>Location</dt><dd>' +
      escapeHtml(dest.name) +
      ', ' +
      escapeHtml(dest.country) +
      ' (' +
      escapeHtml(dest.region) +
      ')</dd></div></div>' +
      '<div class="info-row"><span style="color:#28665A;">' +
      ICONS.calendar +
      '</span><div><dt>Best Time to Visit</dt><dd>' +
      escapeHtml(dest.bestTimeToVisit) +
      '</dd></div></div>' +
      '<div class="info-row"><span style="color:#28665A;">' +
      ICONS.compass +
      '</span><div><dt>Coordinates</dt><dd class="tabular-nums">' +
      Number(dest.latitude).toFixed(4) +
      '° N, ' +
      Number(dest.longitude).toFixed(4) +
      '° E</dd></div></div>' +
      '<div style="display:flex;justify-content:space-between;font-size:0.75rem;color:#5E726D;" class="tabular-nums">' +
      '<span>Stories · Photos · Videos</span>' +
      '<span style="color:#263B36;font-weight:500;">' +
      relatedStories.length +
      ' · ' +
      relatedPhotos.length +
      ' · ' +
      relatedVideos.length +
      '</span></div>' +
      '</dl>' +
      '<button type="button" class="btn btn-soft btn-full" data-nav="/destinations">' +
      ICONS.arrowLeft +
      '<span>All Destinations</span></button>' +
      '</div></aside></div>' +
      (relatedStories.length
        ? '<section class="section-divider">' +
          '<h2 class="section-title" style="margin-bottom:2rem;">Travel Stories from ' +
          escapeHtml(dest.country) +
          '</h2><div class="grid-3">' +
          relatedStories
            .map(
              (st) =>
                '<article class="card card-white"><div class="card-media"><img src="' +
                escapeHtml(safeUrl(st.coverImage, ASSET_IMAGES.heroAlpine)) +
                '" alt="' +
                escapeHtml(st.imageAlt) +
                '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
                '<div class="card-body"><div class="card-copy">' +
                '<p class="meta-line">' +
                escapeHtml(st.publishedDate) +
                ' · ' +
                escapeHtml(st.readTime) +
                '</p><h3 class="card-title">' +
                escapeHtml(st.title) +
                '</h3><p class="card-text line-clamp-3">' +
                escapeHtml(st.excerpt) +
                '</p></div>' +
                '<button type="button" class="text-link" data-nav="/stories/' +
                escapeHtml(st.slug) +
                '"><span>Read Story</span>' +
                ICONS.arrowRight +
                '</button></div></article>'
            )
            .join('') +
          '</div></section>'
        : '') +
      (relatedPhotos.length
        ? '<section class="section-divider">' +
          '<h2 class="section-title" style="margin-bottom:2rem;">Photographs from ' +
          escapeHtml(dest.country) +
          '</h2><div class="grid-3">' +
          relatedPhotos
            .map(
              (p, idx) =>
                '<figure class="card card-white" style="cursor:pointer;" tabindex="0" role="button" data-lightbox-source="detail" data-lightbox-idx="' +
                idx +
                '"><div class="card-media"><img src="' +
                escapeHtml(safeUrl(p.imageUrl, ASSET_IMAGES.heroAlpine)) +
                '" alt="' +
                escapeHtml(p.imageAlt) +
                '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
                '<figcaption class="masonry-caption"><p class="masonry-title">' +
                escapeHtml(p.title) +
                '</p><p class="masonry-desc">' +
                escapeHtml(p.caption) +
                '</p></figcaption></figure>'
            )
            .join('') +
          '</div></section>'
        : '') +
      (relatedVideos.length
        ? '<section class="section-divider">' +
          '<h2 class="section-title" style="margin-bottom:2rem;">Travel Videos from ' +
          escapeHtml(dest.country) +
          '</h2><div class="grid-2">' +
          relatedVideos
            .map(
              (v) =>
                '<article class="card card-white">' +
                '<button type="button" class="video-trigger" data-play-video="' +
                escapeHtml(v.id) +
                '" aria-label="Play video: ' +
                escapeHtml(v.title) +
                '"><img src="' +
                escapeHtml(safeUrl(v.thumbnailUrl, ASSET_IMAGES.heroAlpine)) +
                '" alt="' +
                escapeHtml(v.thumbnailAlt) +
                '" loading="lazy" referrerpolicy="no-referrer" />' +
                '<span class="video-overlay" aria-hidden="true"><span class="play-circle">' +
                ICONS.playLg +
                '</span></span></button>' +
                '<div class="card-body"><div class="card-copy">' +
                '<p class="meta-line tabular-nums">' +
                escapeHtml(v.location) +
                ' · ' +
                escapeHtml(v.duration) +
                ' · ' +
                escapeHtml(v.category) +
                '</p><h3 class="card-title">' +
                escapeHtml(v.title) +
                '</h3><p class="card-text">' +
                escapeHtml(v.description) +
                '</p></div></div></article>'
            )
            .join('') +
          '</div></section>'
        : '') +
      '</div></main>'
    );
  }

  function renderStoriesPage() {
    const allStories = publishedStories();
    updateSeo(
      'Travel Stories & Blog – ' + state.data.settings.siteName,
      'Read long-form travel stories, essays, and photography journals from destinations around the world.'
    );

    const categories = ['All'].concat(uniqueList(allStories.map((s) => s.category)));
    if (!categories.includes(state.ui.storyCategory)) state.ui.storyCategory = 'All';
    const q = state.ui.storySearch.trim().toLowerCase();

    const filtered = allStories.filter((s) => {
      const catMatch = state.ui.storyCategory === 'All' || s.category === state.ui.storyCategory;
      const searchMatch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.country.toLowerCase().includes(q) ||
        s.excerpt.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });

    return (
      '<main class="section-page bg-ivory"><div class="container">' +
      renderBreadcrumbs([{ label: 'Home', path: '/' }, { label: 'Travel Stories' }]) +
      '<div class="section-head-copy" style="margin-bottom:2.5rem;">' +
      '<p class="kicker">Editorial Journal &amp; Blog</p>' +
      '<h1 class="page-title">Travel Stories</h1>' +
      '<p class="section-desc">Explore destination narratives, photography notes, and unhurried dispatches organized by category.</p>' +
      '</div>' +
      '<div class="toolbar-row">' +
      '<div class="filter-bar filter-bar-white">' +
      categories
        .map(
          (cat) =>
            '<button type="button" class="filter-btn' +
            (state.ui.storyCategory === cat ? ' is-active' : '') +
            '" data-story-cat="' +
            escapeHtml(cat) +
            '">' +
            escapeHtml(cat) +
            '</button>'
        )
        .join('') +
      '</div>' +
      '<div class="search-wrap">' +
      ICONS.search +
      '<input type="search" id="story-search-input" class="input input-white search-input" placeholder="Search stories or countries..." value="' +
      escapeHtml(state.ui.storySearch) +
      '" />' +
      '</div></div>' +
      (filtered.length
        ? '<div class="grid-3">' +
          filtered
            .map(
              (st) =>
                '<article class="card card-white card-lift">' +
                '<div class="card-media"><img src="' +
                escapeHtml(safeUrl(st.coverImage, ASSET_IMAGES.heroAlpine)) +
                '" alt="' +
                escapeHtml(st.imageAlt) +
                '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
                '<div class="card-body"><div class="card-copy">' +
                '<p class="meta-line">' +
                escapeHtml(st.destinationName) +
                ', ' +
                escapeHtml(st.country) +
                ' · ' +
                escapeHtml(st.publishedDate) +
                ' · ' +
                escapeHtml(st.readTime) +
                '</p>' +
                '<h2 class="card-title">' +
                escapeHtml(st.title) +
                '</h2>' +
                '<p class="card-text line-clamp-3">' +
                escapeHtml(st.excerpt) +
                '</p></div>' +
                '<button type="button" class="text-link" data-nav="/stories/' +
                escapeHtml(st.slug) +
                '"><span>Read Full Story</span>' +
                ICONS.arrowRight +
                '</button></div></article>'
            )
            .join('') +
          '</div>'
        : '<div class="panel-card" style="text-align:center;padding:3rem;"><h2 class="card-title">No stories found</h2><button type="button" class="btn btn-primary" style="margin-top:1rem;" data-reset-story="1">Reset Filters</button></div>') +
      '</div></main>'
    );
  }

  function renderStoryDetailPage(slug) {
    const story = state.data.stories.find((s) => s.slug === slug || s.id === slug);
    if (!story) {
      return (
        '<main class="section-page bg-ivory"><div class="container" style="text-align:center;padding-block:4rem;">' +
        '<h1 class="section-title">Story Not Found</h1>' +
        '<p class="section-desc" style="margin:0.75rem auto 1.5rem;">The travel story you are looking for is unavailable.</p>' +
        '<button type="button" class="btn btn-primary" data-nav="/stories">' +
        ICONS.arrowLeft +
        '<span>Back to All Stories</span></button></div></main>'
      );
    }

    updateSeo(story.title + ' – ' + state.data.settings.siteName, story.excerpt);

    const linkedDest = state.data.destinations.find(
      (d) =>
        d.id === story.destinationId ||
        d.country.toLowerCase() === story.country.toLowerCase() ||
        d.name.toLowerCase() === story.destinationName.toLowerCase()
    );
    const moreStories = publishedStories()
      .filter((s) => s.id !== story.id)
      .slice(0, 3);
    const paragraphs = String(story.content || '')
      .split(/\n+/)
      .filter(Boolean);
    const ytId = extractYouTubeId(story.youtubeUrl);
    const shareUrl = window.location.href;

    const storyPlates = (story.galleryImages || []).map((u, i) => ({
      id: 'story-plate-' + i,
      title: story.title + ' — Plate ' + (i + 1),
      album: story.destinationName,
      category: story.category,
      location: story.destinationName + ', ' + story.country,
      caption: story.subtitle || story.excerpt,
      cameraSettings: '',
      imageUrl: u,
      imageAlt: story.title + ' photograph ' + (i + 1),
    }));
    window.__storyGalleryList = storyPlates;

    return (
      '<main class="section-page bg-ivory"><article class="container">' +
      renderBreadcrumbs([
        { label: 'Home', path: '/' },
        { label: 'Travel Stories', path: '/stories' },
        { label: story.title },
      ]) +
      '<header style="max-width:52rem;display:flex;flex-direction:column;gap:0.95rem;margin-bottom:2.5rem;">' +
      '<p class="meta-line" style="color:#28665A;font-weight:500;">' +
      escapeHtml(story.destinationName) +
      ', ' +
      escapeHtml(story.country) +
      ' · ' +
      escapeHtml(story.category) +
      ' · ' +
      escapeHtml(story.publishedDate) +
      ' · ' +
      escapeHtml(story.readTime) +
      '</p>' +
      '<h1 class="page-title">' +
      escapeHtml(story.title) +
      '</h1>' +
      (story.subtitle
        ? '<p class="section-desc" style="font-size:1.125rem;">' +
          escapeHtml(story.subtitle) +
          '</p>'
        : '') +
      '</header>' +
      '<figure style="margin-bottom:3rem;">' +
      '<div style="aspect-ratio:16/9;border-radius:1.5rem;overflow:hidden;background:rgba(220,236,231,0.35);">' +
      '<img src="' +
      escapeHtml(safeUrl(story.coverImage, ASSET_IMAGES.heroAlpine)) +
      '" alt="' +
      escapeHtml(story.imageAlt) +
      '" style="width:100%;height:100%;object-fit:cover;" referrerpolicy="no-referrer" /></div>' +
      '<figcaption class="meta-line font-serif" style="font-style:italic;margin-top:0.75rem;">' +
      escapeHtml(story.imageAlt) +
      '</figcaption></figure>' +
      '<div class="editorial-split">' +
      '<div style="display:flex;flex-direction:column;gap:2rem;">' +
      '<div class="prose">' +
      paragraphs
        .map(
          (p, i) =>
            '<p class="' + (i === 0 ? 'editorial-dropcap' : '') + '">' + escapeHtml(p) + '</p>'
        )
        .join('') +
      '</div>' +
      (storyPlates.length
        ? '<section class="section-divider" style="margin-top:0.5rem;padding-top:2rem;">' +
          '<h2 class="section-title" style="font-size:1.65rem;margin-bottom:1.25rem;">Field Photographs</h2>' +
          '<div class="grid-2">' +
          storyPlates
            .map(
              (pl, idx) =>
                '<button type="button" class="card-media" style="border-radius:1rem;cursor:pointer;" data-lightbox-source="story" data-lightbox-idx="' +
                idx +
                '"><img src="' +
                escapeHtml(safeUrl(pl.imageUrl, ASSET_IMAGES.heroAlpine)) +
                '" alt="' +
                escapeHtml(pl.imageAlt) +
                '" loading="lazy" referrerpolicy="no-referrer" /></button>'
            )
            .join('') +
          '</div></section>'
        : '') +
      (ytId
        ? '<section class="section-divider" style="margin-top:0.5rem;padding-top:2rem;">' +
          '<h2 class="section-title" style="font-size:1.65rem;margin-bottom:1.25rem;">Companion Travel Film</h2>' +
          '<div class="video-embed-frame"><iframe src="https://www.youtube-nocookie.com/embed/' +
          escapeHtml(ytId) +
          '?rel=0" title="Video for ' +
          escapeHtml(story.title) +
          '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div></section>'
        : '') +
      '<div class="share-strip">' +
      '<div style="display:inline-flex;align-items:center;gap:0.5rem;font-size:0.875rem;font-weight:500;">' +
      '<span style="color:#28665A;display:inline-flex;">' +
      ICONS.share +
      '</span><span>Share This Story</span></div>' +
      '<div class="share-actions">' +
      '<button type="button" id="copy-story-link-btn" class="btn btn-outline-white btn-sm">' +
      ICONS.link2 +
      '<span>Copy Link</span></button>' +
      '<a href="https://twitter.com/intent/tweet?text=' +
      encodeURIComponent(story.title) +
      '&url=' +
      encodeURIComponent(shareUrl) +
      '" target="_blank" rel="noopener noreferrer" class="btn btn-outline-white btn-sm">X / Twitter</a>' +
      '<a href="https://www.facebook.com/sharer/sharer.php?u=' +
      encodeURIComponent(shareUrl) +
      '" target="_blank" rel="noopener noreferrer" class="btn btn-outline-white btn-sm">Facebook</a>' +
      '<a href="https://wa.me/?text=' +
      encodeURIComponent(story.title + ' — ' + shareUrl) +
      '" target="_blank" rel="noopener noreferrer" class="btn btn-outline-white btn-sm">WhatsApp</a>' +
      '</div></div></div>' +
      '<aside style="display:flex;flex-direction:column;gap:1.5rem;">' +
      (linkedDest
        ? '<div class="card card-white"><div class="card-media"><img src="' +
          escapeHtml(safeUrl(linkedDest.coverImage, ASSET_IMAGES.heroAlpine)) +
          '" alt="' +
          escapeHtml(linkedDest.imageAlt) +
          '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
          '<div class="card-body"><div class="card-copy">' +
          '<p class="meta-line" style="color:#28665A;font-weight:500;display:inline-flex;align-items:center;gap:0.35rem;">' +
          ICONS.mapPin +
          '<span>Featured Destination</span></p>' +
          '<h2 class="card-title">' +
          escapeHtml(linkedDest.name) +
          ', ' +
          escapeHtml(linkedDest.country) +
          '</h2><p class="card-text">' +
          escapeHtml(linkedDest.summary) +
          '</p></div>' +
          '<button type="button" class="text-link" data-nav="/destinations/' +
          escapeHtml(linkedDest.slug) +
          '"><span>Explore Destination Guide</span>' +
          ICONS.arrowRight +
          '</button></div></div>'
        : '') +
      '<div class="panel-card" style="display:flex;flex-direction:column;gap:0.85rem;">' +
      '<p class="kicker" style="color:#5E726D;">Story Details</p>' +
      '<dl style="display:flex;flex-direction:column;gap:0.65rem;font-size:0.875rem;">' +
      '<div style="display:flex;justify-content:space-between;padding-bottom:0.5rem;border-bottom:1px solid rgba(38,59,54,0.08);"><dt style="color:#5E726D;">Published</dt><dd style="font-weight:500;">' +
      escapeHtml(story.publishedDate) +
      '</dd></div>' +
      '<div style="display:flex;justify-content:space-between;padding-bottom:0.5rem;border-bottom:1px solid rgba(38,59,54,0.08);"><dt style="color:#5E726D;">Reading Time</dt><dd style="font-weight:500;">' +
      escapeHtml(story.readTime) +
      '</dd></div>' +
      '<div style="display:flex;justify-content:space-between;"><dt style="color:#5E726D;">Category</dt><dd style="font-weight:500;">' +
      escapeHtml(story.category) +
      '</dd></div>' +
      '</dl></div></aside></div>' +
      (moreStories.length
        ? '<section class="section-divider">' +
          '<h2 class="section-title" style="margin-bottom:2rem;">Continue Reading</h2>' +
          '<div class="grid-3">' +
          moreStories
            .map(
              (item) =>
                '<article class="card card-white"><div class="card-media"><img src="' +
                escapeHtml(safeUrl(item.coverImage, ASSET_IMAGES.heroAlpine)) +
                '" alt="' +
                escapeHtml(item.imageAlt) +
                '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
                '<div class="card-body"><div class="card-copy">' +
                '<p class="meta-line">' +
                escapeHtml(item.country) +
                ' · ' +
                escapeHtml(item.publishedDate) +
                '</p><h3 class="card-title">' +
                escapeHtml(item.title) +
                '</h3></div>' +
                '<button type="button" class="text-link" data-nav="/stories/' +
                escapeHtml(item.slug) +
                '"><span>Read More</span>' +
                ICONS.arrowRight +
                '</button></div></article>'
            )
            .join('') +
          '</div></section>'
        : '') +
      '</article></main>'
    );
  }

  function renderGalleryPage() {
    const allPhotos = publishedPhotos();
    updateSeo(
      'Photo Gallery – ' + state.data.settings.siteName,
      'Explore Travel Amjad photo albums, curated travel images, and full-screen lightbox viewing.'
    );

    const categories = ['All'].concat(uniqueList(allPhotos.map((p) => p.category)));
    const albums = ['All'].concat(uniqueList(allPhotos.map((p) => p.album)));
    if (!categories.includes(state.ui.galleryCategory)) state.ui.galleryCategory = 'All';
    if (!albums.includes(state.ui.galleryAlbum)) state.ui.galleryAlbum = 'All';

    const filtered = allPhotos.filter(
      (p) =>
        (state.ui.galleryCategory === 'All' || p.category === state.ui.galleryCategory) &&
        (state.ui.galleryAlbum === 'All' || p.album === state.ui.galleryAlbum)
    );
    const shown = filtered.slice(0, state.ui.galleryVisible);
    window.__fullGalleryList = filtered;

    return (
      '<main class="section-page bg-ivory"><div class="container">' +
      renderBreadcrumbs([{ label: 'Home', path: '/' }, { label: 'Photo Gallery' }]) +
      '<div class="section-head-copy" style="margin-bottom:2.5rem;">' +
      '<p class="kicker">Photography Portfolio</p>' +
      '<h1 class="page-title">Travel Photography Gallery</h1>' +
      '<p class="section-desc">Filter by visual theme or album. Click any photograph to open the full-screen lightbox viewer with captions and camera metadata.</p>' +
      '</div>' +
      '<div class="toolbar-row">' +
      '<div class="filter-bar filter-bar-white">' +
      categories
        .map(
          (cat) =>
            '<button type="button" class="filter-btn' +
            (state.ui.galleryCategory === cat ? ' is-active' : '') +
            '" data-gallery-cat="' +
            escapeHtml(cat) +
            '">' +
            escapeHtml(cat) +
            '</button>'
        )
        .join('') +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:0.6rem;">' +
      '<label for="gallery-album-select" class="meta-line">Album:</label>' +
      '<select id="gallery-album-select" class="select select-white" style="width:auto;min-width:11rem;">' +
      albums
        .map(
          (a) =>
            '<option value="' +
            escapeHtml(a) +
            '"' +
            (state.ui.galleryAlbum === a ? ' selected' : '') +
            '>' +
            escapeHtml(a) +
            '</option>'
        )
        .join('') +
      '</select></div></div>' +
      (shown.length
        ? '<div class="masonry-grid">' +
          shown
            .map((photo, idx) => {
              const ratioClass =
                photo.aspectRatio === 'portrait'
                  ? 'ratio-portrait'
                  : photo.aspectRatio === 'wide'
                  ? 'ratio-wide'
                  : 'ratio-landscape';
              return (
                '<figure class="masonry-item card-white" tabindex="0" role="button" data-lightbox-source="full" data-lightbox-idx="' +
                idx +
                '">' +
                '<div class="masonry-media"><img src="' +
                escapeHtml(safeUrl(photo.imageUrl, ASSET_IMAGES.heroAlpine)) +
                '" alt="' +
                escapeHtml(photo.imageAlt) +
                '" class="' +
                ratioClass +
                '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
                '<figcaption class="masonry-caption">' +
                '<p class="meta-line">' +
                escapeHtml(photo.album) +
                ' · ' +
                escapeHtml(photo.category) +
                ' · ' +
                escapeHtml(photo.location) +
                '</p>' +
                '<h2 class="masonry-title" style="font-size:1.125rem;">' +
                escapeHtml(photo.title) +
                '</h2>' +
                '<p class="masonry-desc">' +
                escapeHtml(photo.caption) +
                '</p>' +
                (photo.cameraSettings
                  ? '<p class="meta-bronze tabular-nums" style="padding-top:0.2rem;">' +
                    escapeHtml(photo.cameraSettings) +
                    '</p>'
                  : '') +
                '</figcaption></figure>'
              );
            })
            .join('') +
          '</div>' +
          (state.ui.galleryVisible < filtered.length
            ? '<div class="section-footer-cta"><button type="button" class="btn btn-outline-white" data-gallery-more="1">Load More Photographs</button></div>'
            : '')
        : '<div class="panel-card" style="text-align:center;padding:3rem;"><h2 class="card-title">No photographs in this filter</h2><button type="button" class="btn btn-primary" style="margin-top:1rem;" data-reset-gallery="1">Reset Gallery Filters</button></div>') +
      '</div></main>'
    );
  }

  function renderVideosPage() {
    const allVideos = publishedVideos();
    updateSeo(
      'Video Gallery – ' + state.data.settings.siteName,
      'Watch cinematic travel films, ambient dispatches, and YouTube stories from Travel Amjad.'
    );
    const categories = ['All'].concat(uniqueList(allVideos.map((v) => v.category)));
    if (!categories.includes(state.ui.videoCategory)) state.ui.videoCategory = 'All';
    const filtered =
      state.ui.videoCategory === 'All'
        ? allVideos
        : allVideos.filter((v) => v.category === state.ui.videoCategory);

    return (
      '<main class="section-page bg-ivory"><div class="container">' +
      renderBreadcrumbs([{ label: 'Home', path: '/' }, { label: 'Video Gallery' }]) +
      '<div class="section-head-copy" style="margin-bottom:2.25rem;">' +
      '<p class="kicker">Motion &amp; Sound</p>' +
      '<h1 class="page-title">Travel Video Gallery</h1>' +
      '<p class="section-desc">Watch embedded YouTube travel films capturing light, landscape, and atmosphere across destinations.</p>' +
      '</div>' +
      '<div style="margin-bottom:2.5rem;"><div class="filter-bar filter-bar-white">' +
      categories
        .map(
          (cat) =>
            '<button type="button" class="filter-btn' +
            (state.ui.videoCategory === cat ? ' is-active' : '') +
            '" data-video-cat="' +
            escapeHtml(cat) +
            '">' +
            escapeHtml(cat) +
            '</button>'
        )
        .join('') +
      '</div></div>' +
      '<div class="grid-2">' +
      filtered
        .map(
          (v) =>
            '<article class="card card-white">' +
            '<button type="button" class="video-trigger" data-play-video="' +
            escapeHtml(v.id) +
            '" aria-label="Play video: ' +
            escapeHtml(v.title) +
            '"><img src="' +
            escapeHtml(safeUrl(v.thumbnailUrl, ASSET_IMAGES.heroAlpine)) +
            '" alt="' +
            escapeHtml(v.thumbnailAlt) +
            '" loading="lazy" referrerpolicy="no-referrer" />' +
            '<span class="video-overlay" aria-hidden="true"><span class="play-circle">' +
            ICONS.playLg +
            '</span></span></button>' +
            '<div class="card-body"><div class="card-copy">' +
            '<p class="meta-line tabular-nums">' +
            escapeHtml(v.location) +
            ' · ' +
            escapeHtml(v.duration) +
            ' · ' +
            escapeHtml(v.category) +
            ' · ' +
            escapeHtml(v.publishedDate) +
            '</p>' +
            '<h2 class="card-title">' +
            escapeHtml(v.title) +
            '</h2>' +
            '<p class="card-text">' +
            escapeHtml(v.description) +
            '</p></div></div></article>'
        )
        .join('') +
      '</div></div></main>'
    );
  }

  function renderExperiencesPage() {
    const allExps = publishedExperiences();
    updateSeo(
      'My Travel Experiences – ' + state.data.settings.siteName,
      'Personal memories organized around food, culture, people, and outdoor adventure.'
    );
    const categories = ['All'].concat(uniqueList(allExps.map((e) => e.category)));
    if (!categories.includes(state.ui.expCategory)) state.ui.expCategory = 'All';
    const filtered =
      state.ui.expCategory === 'All'
        ? allExps
        : allExps.filter((e) => e.category === state.ui.expCategory);

    return (
      '<main class="section-page bg-ivory"><div class="container">' +
      renderBreadcrumbs([{ label: 'Home', path: '/' }, { label: 'My Travel Experiences' }]) +
      '<div class="section-head-copy" style="margin-bottom:2.25rem;">' +
      '<p class="kicker">Field Journal</p>' +
      '<h1 class="page-title">My Travel Experiences</h1>' +
      '<p class="section-desc">Food, culture, people, and adventure reflections—editable sample templates ready for Amjad’s personal notes.</p>' +
      '</div>' +
      '<div style="margin-bottom:2.5rem;"><div class="filter-bar filter-bar-white">' +
      categories
        .map(
          (cat) =>
            '<button type="button" class="filter-btn' +
            (state.ui.expCategory === cat ? ' is-active' : '') +
            '" data-exp-cat="' +
            escapeHtml(cat) +
            '">' +
            escapeHtml(cat) +
            '</button>'
        )
        .join('') +
      '</div></div>' +
      '<div class="grid-2">' +
      filtered
        .map(
          (exp) =>
            '<article class="card card-white">' +
            '<div class="card-media"><img src="' +
            escapeHtml(safeUrl(exp.imageUrl, ASSET_IMAGES.heroAlpine)) +
            '" alt="' +
            escapeHtml(exp.imageAlt) +
            '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
            '<div class="card-body"><div class="card-copy">' +
            '<p class="meta-bronze">' +
            escapeHtml(exp.category) +
            ' · ' +
            escapeHtml(exp.location) +
            '</p>' +
            '<h2 class="card-title card-title-lg">' +
            escapeHtml(exp.title) +
            '</h2>' +
            '<p class="card-text">' +
            escapeHtml(exp.summary) +
            '</p></div>' +
            '<button type="button" class="text-link" data-open-exp="' +
            escapeHtml(exp.id) +
            '"><span>Read Full Reflection</span>' +
            ICONS.arrowRight +
            '</button></div></article>'
        )
        .join('') +
      '</div></div></main>'
    );
  }

  function renderContactPage() {
    const s = state.data.settings;
    updateSeo(
      'Contact – ' + s.siteName,
      'Connect with Travel Amjad for editorial collaborations, travel photography licensing, or journey inquiries.'
    );

    return (
      '<main class="section-page bg-ivory"><div class="container">' +
      renderBreadcrumbs([{ label: 'Home', path: '/' }, { label: 'Contact' }]) +
      '<div class="contact-split">' +
      '<div style="display:flex;flex-direction:column;gap:1.35rem;">' +
      '<p class="kicker">Correspondence</p>' +
      '<h1 class="page-title">Start a Conversation</h1>' +
      '<p class="section-desc">Whether you have a question about a destination, want to inquire about documentary photography licensing, or simply wish to share a travel note, send a message directly below.</p>' +
      '<div class="panel-card" style="display:flex;flex-direction:column;gap:1.15rem;">' +
      '<div style="display:flex;align-items:flex-start;gap:0.75rem;">' +
      '<span style="color:#28665A;margin-top:2px;">' +
      ICONS.mail +
      '</span><div><p class="meta-line">Editorial Inquiries</p>' +
      '<a href="mailto:' +
      escapeHtml(s.contactEmail) +
      '" style="font-size:0.875rem;font-weight:500;">' +
      escapeHtml(s.contactEmail) +
      '</a></div></div>' +
      '<div style="padding-top:1rem;border-top:1px solid rgba(38,59,54,0.08);">' +
      '<p class="meta-line" style="margin-bottom:0.75rem;">Social Channels</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.6rem;">' +
      '<a href="' +
      escapeHtml(safeUrl(s.instagramUrl, 'https://instagram.com')) +
      '" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm"><span style="color:#28665A;display:inline-flex;">' +
      ICONS.instagram +
      '</span><span>Instagram</span></a>' +
      '<a href="' +
      escapeHtml(safeUrl(s.facebookUrl, 'https://facebook.com')) +
      '" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm"><span style="color:#28665A;display:inline-flex;">' +
      ICONS.facebook +
      '</span><span>Facebook</span></a>' +
      '<a href="' +
      escapeHtml(safeUrl(s.youtubeUrl, 'https://youtube.com')) +
      '" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm"><span style="color:#28665A;display:inline-flex;">' +
      ICONS.youtube +
      '</span><span>YouTube</span></a>' +
      '</div></div></div></div>' +
      '<div class="panel-card-lg">' +
      (state.ui.contactSubmitted
        ? '<div style="text-align:center;padding-block:2.25rem;display:flex;flex-direction:column;gap:1rem;align-items:center;">' +
          ICONS.checkCircle +
          '<h2 class="section-title">Message Received</h2>' +
          '<p class="section-desc" style="max-width:28rem;">Thank you for writing to Travel Amjad. Your inquiry has been recorded in the Admin Dashboard inbox and you can also email us directly anytime.</p>' +
          '<button type="button" class="btn btn-primary" data-contact-reset="1">Send Another Message</button>' +
          '</div>'
        : '<form id="contact-form" class="form-grid">' +
          '<div class="form-row-2">' +
          '<div><label for="contact-name" class="field-label">Your Name</label><input id="contact-name" name="senderName" type="text" required maxlength="120" placeholder="Full name" class="input" /></div>' +
          '<div><label for="contact-email" class="field-label">Email Address</label><input id="contact-email" name="senderEmail" type="email" required maxlength="180" placeholder="you@example.com" class="input" /></div>' +
          '</div>' +
          '<div><label for="contact-subject" class="field-label">Subject</label><input id="contact-subject" name="subject" type="text" required maxlength="160" placeholder="Editorial collaboration, photography print, or travel question" class="input" /></div>' +
          '<div><label for="contact-message" class="field-label">Message</label><textarea id="contact-message" name="message" required minlength="5" maxLength="3000" rows="6" placeholder="Share your message or inquiry..." class="textarea"></textarea></div>' +
          '<div id="contact-error" class="alert-error hidden" role="alert"></div>' +
          '<div><button type="submit" class="btn btn-primary btn-lg">' +
          ICONS.send +
          '<span>Send Message</span></button></div>' +
          '</form>') +
      '</div></div></div></main>'
    );
  }

  function renderLegalPage(type) {
    const isPrivacy = type === 'privacy';
    const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
    updateSeo(title + ' – ' + state.data.settings.siteName, title + ' for Travel Amjad.');

    return (
      '<main class="section-page bg-ivory"><div class="container" style="max-width:52rem;">' +
      renderBreadcrumbs([{ label: 'Home', path: '/' }, { label: title }]) +
      '<p class="kicker" style="margin-bottom:0.5rem;">Legal Information</p>' +
      '<h1 class="page-title" style="margin-bottom:1.75rem;">' +
      escapeHtml(title) +
      '</h1>' +
      '<div class="panel-card-lg prose">' +
      (isPrivacy
        ? '<p>Travel Amjad respects your privacy. This static travel publication does not collect personal tracking profiles or sell visitor information to third parties.</p>' +
          '<p>When you submit the Contact form or customize content inside the built-in Admin Dashboard, data is stored locally in your browser via localStorage unless you explicitly export or email it.</p>' +
          '<p>Embedded YouTube travel films use YouTube’s privacy-enhanced mode (youtube-nocookie.com) and only load video streams when you choose to play them.</p>'
        : '<p>All original editorial copy, travel photography, and visual design elements published on Travel Amjad are protected for personal viewing and editorial reference.</p>' +
          '<p>Sample destination categories, stories, and gallery plates included in the template are editable placeholders intended to be replaced with confirmed travel journeys by the site owner.</p>' +
          '<p>For photography licensing, collaborations, or republication requests, please reach out via the Contact page.</p>') +
      '</div></div></main>'
    );
  }

  function renderAdminPage() {
    const s = state.data.settings;
    updateSeo('Admin Dashboard – ' + s.siteName, 'Static CMS Dashboard for Travel Amjad.');

    const tab = state.ui.adminTab;
    const tabs = [
      { id: 'settings', label: 'Site & Hero Settings' },
      { id: 'destinations', label: 'Destinations (' + state.data.destinations.length + ')' },
      { id: 'stories', label: 'Stories & Blog (' + state.data.stories.length + ')' },
      { id: 'photos', label: 'Photos (' + state.data.photos.length + ')' },
      { id: 'videos', label: 'Videos (' + state.data.videos.length + ')' },
      { id: 'messages', label: 'Inbox (' + state.messages.length + ')' },
    ];

    let tabBody = '';
    if (tab === 'settings') {
      tabBody =
        '<form id="admin-settings-form" class="panel-card-lg form-grid">' +
        '<h2 class="card-title">Branding, Hero &amp; About Settings</h2>' +
        '<div class="form-row-2">' +
        '<div><label class="field-label" for="adm-siteName">Website Name</label><input id="adm-siteName" name="siteName" class="input" value="' +
        escapeHtml(s.siteName) +
        '" required /></div>' +
        '<div><label class="field-label" for="adm-tagline">Tagline</label><input id="adm-tagline" name="tagline" class="input" value="' +
        escapeHtml(s.tagline) +
        '" required /></div>' +
        '</div>' +
        '<div class="form-row-2">' +
        '<div><label class="field-label" for="adm-heroHeading">Hero Heading</label><input id="adm-heroHeading" name="heroHeading" class="input" value="' +
        escapeHtml(s.heroHeading) +
        '" required /></div>' +
        '<div><label class="field-label" for="adm-heroImage">Hero Image Path / URL</label><input id="adm-heroImage" name="heroImage" class="input" value="' +
        escapeHtml(s.heroImage) +
        '" required /></div>' +
        '</div>' +
        '<div><label class="field-label" for="adm-heroSubtitle">Hero Subtitle</label><textarea id="adm-heroSubtitle" name="heroSubtitle" rows="2" class="textarea">' +
        escapeHtml(s.heroSubtitle) +
        '</textarea></div>' +
        '<div class="form-row-2">' +
        '<div><label class="field-label" for="adm-welcomeTitle">Welcome Heading</label><input id="adm-welcomeTitle" name="welcomeTitle" class="input" value="' +
        escapeHtml(s.welcomeTitle) +
        '" /></div>' +
        '<div><label class="field-label" for="adm-contactEmail">Contact Email</label><input id="adm-contactEmail" name="contactEmail" type="email" class="input" value="' +
        escapeHtml(s.contactEmail) +
        '" /></div>' +
        '</div>' +
        '<div><label class="field-label" for="adm-welcomeBody">Welcome Introduction</label><textarea id="adm-welcomeBody" name="welcomeBody" rows="3" class="textarea">' +
        escapeHtml(s.welcomeBody) +
        '</textarea></div>' +
        '<div class="form-row-2">' +
        '<div><label class="field-label" for="adm-instagram">Instagram URL</label><input id="adm-instagram" name="instagramUrl" class="input" value="' +
        escapeHtml(s.instagramUrl) +
        '" /></div>' +
        '<div><label class="field-label" for="adm-youtube">YouTube URL</label><input id="adm-youtube" name="youtubeUrl" class="input" value="' +
        escapeHtml(s.youtubeUrl) +
        '" /></div>' +
        '</div>' +
        '<div><button type="submit" class="btn btn-primary">Save Settings</button></div>' +
        '</form>';
    } else if (tab === 'destinations') {
      tabBody =
        '<div class="form-grid">' +
        '<form id="admin-add-dest-form" class="panel-card form-grid">' +
        '<h2 class="card-title">Add New Destination</h2>' +
        '<div class="form-row-2">' +
        '<div><label class="field-label">Destination Name</label><input name="name" required placeholder="e.g., Skardu Valley" class="input" /></div>' +
        '<div><label class="field-label">Country</label><input name="country" required placeholder="e.g., Pakistan" class="input" /></div>' +
        '</div>' +
        '<div class="form-row-2">' +
        '<div><label class="field-label">Region</label><input name="region" required value="Asia" class="input" /></div>' +
        '<div><label class="field-label">Cover Image Path</label><input name="coverImage" required value="./assets/images/hero-alpine-valley.jpg" class="input" /></div>' +
        '</div>' +
        '<div><label class="field-label">Summary</label><textarea name="summary" rows="2" required placeholder="Short destination description..." class="textarea"></textarea></div>' +
        '<div><button type="submit" class="btn btn-primary btn-sm">Add Destination</button></div>' +
        '</form>' +
        '<div class="admin-list">' +
        state.data.destinations
          .map(
            (d) =>
              '<div class="admin-row"><div><strong>' +
              escapeHtml(d.name) +
              '</strong> <span class="meta-line">· ' +
              escapeHtml(d.country) +
              ' (' +
              escapeHtml(d.region) +
              ')</span></div>' +
              '<div class="admin-row-actions">' +
              '<button type="button" class="btn btn-outline-white btn-sm" data-nav="/destinations/' +
              escapeHtml(d.slug) +
              '">View</button>' +
              '<button type="button" class="btn btn-danger btn-sm" data-admin-del-dest="' +
              escapeHtml(d.id) +
              '">Delete</button></div></div>'
          )
          .join('') +
        '</div></div>';
    } else if (tab === 'stories') {
      tabBody =
        '<div class="form-grid">' +
        '<form id="admin-add-story-form" class="panel-card form-grid">' +
        '<h2 class="card-title">Publish New Blog Post / Story</h2>' +
        '<div class="form-row-2">' +
        '<div><label class="field-label">Title</label><input name="title" required placeholder="Article headline" class="input" /></div>' +
        '<div><label class="field-label">Category</label><input name="category" required value="Travel Notes" class="input" /></div>' +
        '</div>' +
        '<div class="form-row-2">' +
        '<div><label class="field-label">Destination Name</label><input name="destinationName" required placeholder="e.g., Northern Valleys" class="input" /></div>' +
        '<div><label class="field-label">Country</label><input name="country" required placeholder="e.g., Pakistan" class="input" /></div>' +
        '</div>' +
        '<div><label class="field-label">Excerpt</label><textarea name="excerpt" rows="2" required placeholder="Short summary..." class="textarea"></textarea></div>' +
        '<div><label class="field-label">Story Body</label><textarea name="content" rows="4" required placeholder="Full travel story..." class="textarea"></textarea></div>' +
        '<div><button type="submit" class="btn btn-primary btn-sm">Publish Post</button></div>' +
        '</form>' +
        '<div class="admin-list">' +
        state.data.stories
          .map(
            (st) =>
              '<div class="admin-row"><div><strong>' +
              escapeHtml(st.title) +
              '</strong> <span class="meta-line">· ' +
              escapeHtml(st.country) +
              ' · ' +
              escapeHtml(st.publishedDate) +
              '</span></div>' +
              '<div class="admin-row-actions">' +
              '<button type="button" class="btn btn-outline-white btn-sm" data-nav="/stories/' +
              escapeHtml(st.slug) +
              '">Read</button>' +
              '<button type="button" class="btn btn-danger btn-sm" data-admin-del-story="' +
              escapeHtml(st.id) +
              '">Delete</button></div></div>'
          )
          .join('') +
        '</div></div>';
    } else if (tab === 'photos') {
      tabBody =
        '<div class="admin-list">' +
        state.data.photos
          .map(
            (p) =>
              '<div class="admin-row"><div><strong>' +
              escapeHtml(p.title) +
              '</strong> <span class="meta-line">· ' +
              escapeHtml(p.album) +
              ' · ' +
              escapeHtml(p.category) +
              '</span></div>' +
              '<button type="button" class="btn btn-danger btn-sm" data-admin-del-photo="' +
              escapeHtml(p.id) +
              '">Delete</button></div>'
          )
          .join('') +
        '</div>';
    } else if (tab === 'videos') {
      tabBody =
        '<div class="admin-list">' +
        state.data.videos
          .map(
            (v) =>
              '<div class="admin-row"><div><strong>' +
              escapeHtml(v.title) +
              '</strong> <span class="meta-line">· ' +
              escapeHtml(v.location) +
              ' · YouTube ID: ' +
              escapeHtml(v.youtubeId) +
              '</span></div>' +
              '<button type="button" class="btn btn-danger btn-sm" data-admin-del-video="' +
              escapeHtml(v.id) +
              '">Delete</button></div>'
          )
          .join('') +
        '</div>';
    } else if (tab === 'messages') {
      tabBody = state.messages.length
        ? '<div class="admin-list">' +
          state.messages
            .map(
              (m) =>
                '<div class="panel-card" style="display:flex;flex-direction:column;gap:0.4rem;">' +
                '<div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;">' +
                '<strong>' +
                escapeHtml(m.subject) +
                '</strong><span class="meta-line">' +
                escapeHtml(m.createdAt) +
                '</span></div>' +
                '<p class="meta-bronze">' +
                escapeHtml(m.senderName) +
                ' · ' +
                escapeHtml(m.senderEmail) +
                '</p>' +
                '<p class="card-text">' +
                escapeHtml(m.message) +
                '</p></div>'
            )
            .join('') +
          '</div>'
        : '<div class="panel-card" style="text-align:center;padding:2.5rem;"><p class="meta-line">No contact form submissions recorded yet.</p></div>';
    }

    return (
      '<main class="section-page bg-ivory"><div class="container">' +
      renderBreadcrumbs([{ label: 'Home', path: '/' }, { label: 'Admin Dashboard' }]) +
      '<div class="section-head">' +
      '<div class="section-head-copy">' +
      '<p class="kicker">Static Content Manager</p>' +
      '<h1 class="page-title">Admin Dashboard</h1>' +
      '<p class="section-desc">Customize Travel Amjad right in your browser (saved via localStorage), export a JSON backup anytime, or restore default sample templates.</p>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.6rem;">' +
      '<button type="button" class="btn btn-outline-white btn-sm" data-admin-export="1">Export JSON</button>' +
      '<button type="button" class="btn btn-danger btn-sm" data-admin-reset="1">Reset Defaults</button>' +
      '</div></div>' +
      (state.ui.adminNotice
        ? '<div class="alert-success" style="margin-bottom:1.5rem;">' +
          escapeHtml(state.ui.adminNotice) +
          '</div>'
        : '') +
      '<div class="admin-tabs"><div class="filter-bar filter-bar-white">' +
      tabs
        .map(
          (t) =>
            '<button type="button" class="filter-btn' +
            (tab === t.id ? ' is-active' : '') +
            '" data-admin-tab="' +
            escapeHtml(t.id) +
            '">' +
            escapeHtml(t.label) +
            '</button>'
        )
        .join('') +
      '</div></div>' +
      tabBody +
      '</div></main>'
    );
  }

  /* ========================================================================
     8. Main Render Dispatcher
     ======================================================================== */
  function renderCurrentRoute() {
    state.route = parseHash();
    const { path, section } = state.route;
    const appMain = document.getElementById('app-main');
    const progressTrack = document.getElementById('read-progress-track');
    if (!appMain) return;

    const isStoryDetail = path.startsWith('/stories/') && path.length > '/stories/'.length;
    if (progressTrack) {
      progressTrack.classList.toggle('hidden', !isStoryDetail);
    }

    let html = '';
    if (path === '/' || path === '/home') {
      html = renderHomePage();
    } else if (path === '/about') {
      html = renderAboutPage();
    } else if (path === '/destinations') {
      html = renderDestinationsPage();
    } else if (path.startsWith('/destinations/')) {
      html = renderDestinationDetailPage(decodeURIComponent(path.slice('/destinations/'.length)));
    } else if (path === '/stories') {
      html = renderStoriesPage();
    } else if (isStoryDetail) {
      html = renderStoryDetailPage(decodeURIComponent(path.slice('/stories/'.length)));
    } else if (path === '/gallery') {
      html = renderGalleryPage();
    } else if (path === '/videos') {
      html = renderVideosPage();
    } else if (path === '/experiences') {
      html = renderExperiencesPage();
    } else if (path === '/contact') {
      html = renderContactPage();
    } else if (path === '/privacy') {
      html = renderLegalPage('privacy');
    } else if (path === '/terms') {
      html = renderLegalPage('terms');
    } else if (path === '/admin') {
      html = renderAdminPage();
    } else {
      html = renderHomePage();
    }

    appMain.innerHTML = html;
    renderFooter();
    updateNavActiveStates();

    if (path === '/' || path === '/home') {
      startHeroSlideshow();
    } else {
      stopHeroSlideshow();
    }

    if (section) {
      scrollToSection(section);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  /* ========================================================================
     9. Modals (Lightbox, Video Cinema, Experience Reflection) & Mobile Drawer
     ======================================================================== */
  function closeMobileDrawer() {
    const drawer = document.getElementById('mobile-drawer');
    const toggle = document.getElementById('mobile-menu-toggle');
    const iconMenu = document.getElementById('mobile-icon-menu');
    const iconClose = document.getElementById('mobile-icon-close');
    if (!drawer) return;
    drawer.classList.add('hidden');
    drawer.setAttribute('aria-hidden', 'true');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation menu');
    }
    if (iconMenu) iconMenu.classList.remove('hidden');
    if (iconClose) iconClose.classList.add('hidden');
  }

  function toggleMobileDrawer() {
    const drawer = document.getElementById('mobile-drawer');
    const toggle = document.getElementById('mobile-menu-toggle');
    const iconMenu = document.getElementById('mobile-icon-menu');
    const iconClose = document.getElementById('mobile-icon-close');
    if (!drawer) return;
    const isHidden = drawer.classList.toggle('hidden');
    drawer.setAttribute('aria-hidden', isHidden ? 'true' : 'false');
    if (toggle) {
      toggle.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
      toggle.setAttribute('aria-label', isHidden ? 'Open navigation menu' : 'Close navigation menu');
    }
    if (iconMenu) iconMenu.classList.toggle('hidden', !isHidden);
    if (iconClose) iconClose.classList.toggle('hidden', isHidden);
  }

  function openLightbox(photos, idx) {
    if (!photos || !photos.length) return;
    state.lightbox.photos = photos;
    state.lightbox.index = ((idx % photos.length) + photos.length) % photos.length;
    updateLightboxView();
    const modal = document.getElementById('lightbox-modal');
    if (modal) modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function updateLightboxView() {
    const photos = state.lightbox.photos;
    const photo = photos[state.lightbox.index];
    if (!photo) return;
    document.getElementById('lightbox-counter').textContent =
      state.lightbox.index + 1 + ' / ' + photos.length;
    const img = document.getElementById('lightbox-img');
    img.src = safeUrl(photo.imageUrl, ASSET_IMAGES.heroAlpine);
    img.alt = photo.imageAlt || photo.title || '';
    document.getElementById('lightbox-meta').textContent =
      [photo.album, photo.category, photo.location].filter(Boolean).join(' · ');
    document.getElementById('lightbox-title').textContent = photo.title || '';
    document.getElementById('lightbox-desc').textContent = photo.caption || '';
    document.getElementById('lightbox-exif').textContent = photo.cameraSettings || '';

    const showArrows = photos.length > 1;
    document.getElementById('lightbox-prev').classList.toggle('hidden', !showArrows);
    document.getElementById('lightbox-next').classList.toggle('hidden', !showArrows);
  }

  function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (modal) modal.classList.add('hidden');
    state.lightbox.index = -1;
    document.body.style.overflow = '';
  }

  function openVideoModal(videoId) {
    const video = state.data.videos.find((v) => v.id === videoId);
    if (!video) return;
    const ytId = extractYouTubeId(video.youtubeId);
    document.getElementById('video-modal-meta').textContent =
      [video.location, video.duration, video.category].filter(Boolean).join(' · ');
    document.getElementById('video-modal-title').textContent = video.title;
    document.getElementById('video-modal-desc').textContent = video.description;
    const iframe = document.getElementById('video-modal-iframe');
    iframe.src = ytId
      ? 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(ytId) + '?autoplay=1&rel=0'
      : '';
    document.getElementById('video-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeVideoModal() {
    const modal = document.getElementById('video-modal');
    const iframe = document.getElementById('video-modal-iframe');
    if (iframe) iframe.src = '';
    if (modal) modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function openExperienceModal(expId) {
    const exp = state.data.experiences.find((e) => e.id === expId);
    if (!exp) return;
    const img = document.getElementById('exp-modal-img');
    img.src = safeUrl(exp.imageUrl, ASSET_IMAGES.heroAlpine);
    img.alt = exp.imageAlt || exp.title;
    document.getElementById('exp-modal-meta').textContent = exp.category + ' · ' + exp.location;
    document.getElementById('exp-modal-title').textContent = exp.title;
    document.getElementById('exp-modal-reflection').textContent = exp.reflection;
    document.getElementById('experience-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeExperienceModal() {
    const modal = document.getElementById('experience-modal');
    if (modal) modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  /* ========================================================================
     10. Delegated Event Wiring
     ======================================================================== */
  document.addEventListener('click', function (e) {
    const target = e.target;
    if (!(target instanceof Element)) return;

    // Navigation links & buttons
    const navEl = target.closest('[data-nav]');
    if (navEl) {
      e.preventDefault();
      navigateTo(navEl.getAttribute('data-nav'));
      return;
    }

    // In-page scroll anchor
    const scrollEl = target.closest('[data-scroll]');
    if (scrollEl) {
      e.preventDefault();
      scrollToSection(scrollEl.getAttribute('data-scroll'));
      return;
    }

    // Hero Slideshow Indicator Click
    const heroSlideBtn = target.closest('[data-hero-slide]');
    if (heroSlideBtn) {
      const idx = parseInt(heroSlideBtn.getAttribute('data-hero-slide') || '0', 10);
      applyHeroSlide(idx);
      startHeroSlideshow();
      return;
    }

    // Home Gallery Category Filter
    const homeGalCat = target.closest('[data-home-gallery-cat]');
    if (homeGalCat) {
      state.ui.homeGalleryCategory = homeGalCat.getAttribute('data-home-gallery-cat');
      renderCurrentRoute();
      return;
    }

    // Home Blog Category Filter
    const homeBlogCat = target.closest('[data-home-blog-cat]');
    if (homeBlogCat) {
      state.ui.homeBlogCategory = homeBlogCat.getAttribute('data-home-blog-cat');
      renderCurrentRoute();
      return;
    }

    // Interactive World Map Region Filter
    const mapRegionBtn = target.closest('[data-map-region]');
    if (mapRegionBtn) {
      state.ui.mapRegion = mapRegionBtn.getAttribute('data-map-region');
      state.ui.mapSelectedId = '';
      renderCurrentRoute();
      return;
    }

    // Interactive World Map Pin Click
    const mapPinBtn = target.closest('[data-map-pin]');
    if (mapPinBtn) {
      state.ui.mapSelectedId = mapPinBtn.getAttribute('data-map-pin');
      renderCurrentRoute();
      return;
    }

    // Destinations Page Filters
    const destRegionBtn = target.closest('[data-dest-region]');
    if (destRegionBtn) {
      state.ui.destRegion = destRegionBtn.getAttribute('data-dest-region');
      renderCurrentRoute();
      return;
    }
    if (target.closest('[data-reset-dest]')) {
      state.ui.destRegion = 'All';
      state.ui.destSearch = '';
      renderCurrentRoute();
      return;
    }

    // Stories Page Filters
    const storyCatBtn = target.closest('[data-story-cat]');
    if (storyCatBtn) {
      state.ui.storyCategory = storyCatBtn.getAttribute('data-story-cat');
      renderCurrentRoute();
      return;
    }
    if (target.closest('[data-reset-story]')) {
      state.ui.storyCategory = 'All';
      state.ui.storySearch = '';
      renderCurrentRoute();
      return;
    }

    // Gallery Page Filters & Load More
    const galCatBtn = target.closest('[data-gallery-cat]');
    if (galCatBtn) {
      state.ui.galleryCategory = galCatBtn.getAttribute('data-gallery-cat');
      state.ui.galleryVisible = 9;
      renderCurrentRoute();
      return;
    }
    if (target.closest('[data-gallery-more]')) {
      state.ui.galleryVisible += 9;
      renderCurrentRoute();
      return;
    }
    if (target.closest('[data-reset-gallery]')) {
      state.ui.galleryCategory = 'All';
      state.ui.galleryAlbum = 'All';
      state.ui.galleryVisible = 9;
      renderCurrentRoute();
      return;
    }

    // Videos & Experiences Filters
    const vidCatBtn = target.closest('[data-video-cat]');
    if (vidCatBtn) {
      state.ui.videoCategory = vidCatBtn.getAttribute('data-video-cat');
      renderCurrentRoute();
      return;
    }
    const expCatBtn = target.closest('[data-exp-cat]');
    if (expCatBtn) {
      state.ui.expCategory = expCatBtn.getAttribute('data-exp-cat');
      renderCurrentRoute();
      return;
    }

    // Open Photo Lightbox
    const lbTrigger = target.closest('[data-lightbox-source]');
    if (lbTrigger) {
      const src = lbTrigger.getAttribute('data-lightbox-source');
      const idx = parseInt(lbTrigger.getAttribute('data-lightbox-idx') || '0', 10);
      const list =
        src === 'home'
          ? window.__homeGalleryList
          : src === 'full'
          ? window.__fullGalleryList
          : src === 'detail'
          ? window.__detailPhotosList
          : window.__storyGalleryList;
      openLightbox(list || publishedPhotos(), idx);
      return;
    }

    // Open Video Cinema Modal
    const videoBtn = target.closest('[data-play-video]');
    if (videoBtn) {
      openVideoModal(videoBtn.getAttribute('data-play-video'));
      return;
    }

    // Open Experience Reflection Modal
    const expBtn = target.closest('[data-open-exp]');
    if (expBtn) {
      openExperienceModal(expBtn.getAttribute('data-open-exp'));
      return;
    }

    // Copy Story Link
    if (target.closest('#copy-story-link-btn')) {
      const btn = document.getElementById('copy-story-link-btn');
      if (navigator.clipboard && btn) {
        navigator.clipboard.writeText(window.location.href).then(function () {
          btn.innerHTML = ICONS.link2 + '<span>Link Copied</span>';
          window.setTimeout(function () {
            btn.innerHTML = ICONS.link2 + '<span>Copy Link</span>';
          }, 2200);
        });
      }
      return;
    }

    // Contact Form Reset
    if (target.closest('[data-contact-reset]')) {
      state.ui.contactSubmitted = false;
      renderCurrentRoute();
      return;
    }

    // Admin Tabs & Actions
    const adminTabBtn = target.closest('[data-admin-tab]');
    if (adminTabBtn) {
      state.ui.adminTab = adminTabBtn.getAttribute('data-admin-tab');
      state.ui.adminNotice = '';
      renderCurrentRoute();
      return;
    }

    const delDest = target.closest('[data-admin-del-dest]');
    if (delDest) {
      const id = delDest.getAttribute('data-admin-del-dest');
      state.data.destinations = state.data.destinations.filter((d) => d.id !== id);
      saveCatalog();
      state.ui.adminNotice = 'Destination removed.';
      renderCurrentRoute();
      return;
    }

    const delStory = target.closest('[data-admin-del-story]');
    if (delStory) {
      const id = delStory.getAttribute('data-admin-del-story');
      state.data.stories = state.data.stories.filter((s) => s.id !== id);
      saveCatalog();
      state.ui.adminNotice = 'Story removed.';
      renderCurrentRoute();
      return;
    }

    const delPhoto = target.closest('[data-admin-del-photo]');
    if (delPhoto) {
      const id = delPhoto.getAttribute('data-admin-del-photo');
      state.data.photos = state.data.photos.filter((p) => p.id !== id);
      saveCatalog();
      state.ui.adminNotice = 'Photo removed.';
      renderCurrentRoute();
      return;
    }

    const delVideo = target.closest('[data-admin-del-video]');
    if (delVideo) {
      const id = delVideo.getAttribute('data-admin-del-video');
      state.data.videos = state.data.videos.filter((v) => v.id !== id);
      saveCatalog();
      state.ui.adminNotice = 'Video removed.';
      renderCurrentRoute();
      return;
    }

    if (target.closest('[data-admin-export]')) {
      const blob = new Blob([JSON.stringify(state.data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'travel-amjad-content.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      state.ui.adminNotice = 'Exported travel-amjad-content.json.';
      renderCurrentRoute();
      return;
    }

    if (target.closest('[data-admin-reset]')) {
      state.data = cloneDefaultData();
      saveCatalog();
      state.ui.adminNotice = 'Restored default sample Travel Amjad content.';
      renderCurrentRoute();
    }
  });

  // Search Inputs & Album Select
  document.addEventListener('input', function (e) {
    const t = e.target;
    if (!(t instanceof HTMLInputElement)) return;
    if (t.id === 'dest-search-input') {
      state.ui.destSearch = t.value;
      renderCurrentRoute();
      const restored = document.getElementById('dest-search-input');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(restored.value.length, restored.value.length);
      }
    } else if (t.id === 'story-search-input') {
      state.ui.storySearch = t.value;
      renderCurrentRoute();
      const restored = document.getElementById('story-search-input');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(restored.value.length, restored.value.length);
      }
    }
  });

  document.addEventListener('change', function (e) {
    const t = e.target;
    if (t instanceof HTMLSelectElement && t.id === 'gallery-album-select') {
      state.ui.galleryAlbum = t.value;
      state.ui.galleryVisible = 9;
      renderCurrentRoute();
    }
  });

  // Form Submissions (Contact + Admin)
  document.addEventListener('submit', function (e) {
    const form = e.target;
    if (!(form instanceof HTMLFormElement)) return;

    if (form.id === 'contact-form') {
      e.preventDefault();
      const fd = new FormData(form);
      const senderName = String(fd.get('senderName') || '').trim();
      const senderEmail = String(fd.get('senderEmail') || '').trim();
      const subject = String(fd.get('subject') || '').trim();
      const message = String(fd.get('message') || '').trim();

      if (!senderName || !senderEmail || !subject || message.length < 5) {
        const errEl = document.getElementById('contact-error');
        if (errEl) {
          errEl.textContent = 'Please complete all fields with a valid message.';
          errEl.classList.remove('hidden');
        }
        return;
      }

      state.messages.unshift({
        id: 'msg-' + Date.now(),
        senderName: senderName,
        senderEmail: senderEmail,
        subject: subject,
        message: message,
        createdAt: new Date().toLocaleString(),
      });
      saveMessages();
      state.ui.contactSubmitted = true;
      renderCurrentRoute();
      return;
    }

    if (form.id === 'admin-settings-form') {
      e.preventDefault();
      const fd = new FormData(form);
      fd.forEach(function (val, key) {
        state.data.settings[key] = String(val).trim();
      });
      saveCatalog();
      state.ui.adminNotice = 'Website settings saved.';
      renderCurrentRoute();
      return;
    }

    if (form.id === 'admin-add-dest-form') {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const country = String(fd.get('country') || '').trim();
      const slug = slugify(country + '-' + name);
      state.data.destinations.unshift({
        id: slug,
        slug: slug,
        name: name,
        country: country,
        region: String(fd.get('region') || 'Asia').trim(),
        summary: String(fd.get('summary') || '').trim(),
        overview: String(fd.get('summary') || '').trim(),
        bestTimeToVisit: 'Spring & Autumn',
        highlights: ['Curated highlight'],
        coverImage: String(fd.get('coverImage') || ASSET_IMAGES.heroAlpine).trim(),
        imageAlt: name + ', ' + country,
        latitude: 30,
        longitude: 60,
        published: true,
        isSamplePlaceholder: false,
      });
      saveCatalog();
      state.ui.adminNotice = 'Added destination "' + name + '".';
      renderCurrentRoute();
      return;
    }

    if (form.id === 'admin-add-story-form') {
      e.preventDefault();
      const fd = new FormData(form);
      const title = String(fd.get('title') || '').trim();
      const slug = slugify(title);
      state.data.stories.unshift({
        id: slug,
        slug: slug,
        title: title,
        subtitle: String(fd.get('excerpt') || '').trim(),
        destinationId: '',
        destinationName: String(fd.get('destinationName') || '').trim(),
        country: String(fd.get('country') || '').trim(),
        category: String(fd.get('category') || 'Travel Notes').trim(),
        publishedDate: new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        readTime: '5 min read',
        coverImage: ASSET_IMAGES.heroAlpine,
        imageAlt: title,
        galleryImages: [ASSET_IMAGES.heroAlpine],
        youtubeUrl: '',
        excerpt: String(fd.get('excerpt') || '').trim(),
        content: String(fd.get('content') || '').trim(),
        published: true,
        isSamplePlaceholder: false,
      });
      saveCatalog();
      state.ui.adminNotice = 'Published story "' + title + '".';
      renderCurrentRoute();
    }
  });

  // Keyboard Accessibility (Modals, Lightbox Arrows, Map Pins & Gallery Cards)
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeLightbox();
      closeVideoModal();
      closeExperienceModal();
      closeMobileDrawer();
      return;
    }

    if (state.lightbox.index >= 0) {
      if (e.key === 'ArrowLeft') {
        openLightbox(state.lightbox.photos, state.lightbox.index - 1);
      } else if (e.key === 'ArrowRight') {
        openLightbox(state.lightbox.photos, state.lightbox.index + 1);
      }
      return;
    }

    if (e.key === 'Enter' || e.key === ' ') {
      const active = document.activeElement;
      if (active instanceof Element) {
        if (active.hasAttribute('data-map-pin') || active.hasAttribute('data-lightbox-source')) {
          e.preventDefault();
          active.click();
        }
      }
    }
  });

  // Reading Progress Bar on Story Details
  window.addEventListener(
    'scroll',
    function () {
      const fill = document.getElementById('read-progress-fill');
      const track = document.getElementById('read-progress-track');
      if (!fill || !track || track.classList.contains('hidden')) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      fill.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    },
    { passive: true }
  );

  /* ========================================================================
     11. Boot & Static Modal Button Bindings
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    const mobileBtn = document.getElementById('mobile-menu-toggle');
    if (mobileBtn) mobileBtn.addEventListener('click', toggleMobileDrawer);

    const lbModal = document.getElementById('lightbox-modal');
    if (lbModal) {
      lbModal.addEventListener('click', function (e) {
        if (e.target === lbModal) closeLightbox();
      });
    }
    const lbClose = document.getElementById('lightbox-close');
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    const lbPrev = document.getElementById('lightbox-prev');
    if (lbPrev) {
      lbPrev.addEventListener('click', function () {
        openLightbox(state.lightbox.photos, state.lightbox.index - 1);
      });
    }
    const lbNext = document.getElementById('lightbox-next');
    if (lbNext) {
      lbNext.addEventListener('click', function () {
        openLightbox(state.lightbox.photos, state.lightbox.index + 1);
      });
    }

    const vidModal = document.getElementById('video-modal');
    if (vidModal) {
      vidModal.addEventListener('click', function (e) {
        if (e.target === vidModal) closeVideoModal();
      });
    }
    const vidClose = document.getElementById('video-modal-close');
    if (vidClose) vidClose.addEventListener('click', closeVideoModal);

    const expModal = document.getElementById('experience-modal');
    if (expModal) {
      expModal.addEventListener('click', function (e) {
        if (e.target === expModal) closeExperienceModal();
      });
    }
    const expClose = document.getElementById('exp-modal-close');
    if (expClose) expClose.addEventListener('click', closeExperienceModal);

    window.addEventListener('hashchange', renderCurrentRoute);
    renderCurrentRoute();
  });
})();
