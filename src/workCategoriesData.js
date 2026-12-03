import { FEATURED_WORKS, ARCHIVE_WORKS } from './worksData.js';

const byId = Object.fromEntries([...FEATURED_WORKS, ...ARCHIVE_WORKS].map((w) => [w.id, w]));

/**
 * Work Section — 4 Cinematography Subcategories
 * Reuses exact client Vimeo embeds from worksData.js alongside curated cinema stills
 * (ready to expand with additional Vimeo films per discipline at any time).
 */
export const WORK_CATEGORIES = [
  {
    id: 'commercials',
    href: '/work/commercials/',
    index: '01',
    name: 'Commercials',
    shortLabel: 'COMMERCIALS',
    unitLabel: 'films',
    subtitle: 'Brand campaigns & tabletop films.',
    tagline: 'Brand campaigns, hospitality spots, and tabletop commercials.',
    coverImage:
      'https://i.vimeocdn.com/video/2232589384-05345fd8befc42a04a96ce71545e37bbcf18c792f605aa57e4403f066c9a2500-d_1280?region=us',
    coverAlt: 'Commercial cinematography — Who is Amelia brand film',
    items: [
      {
        id: 'who-is-amelia',
        index: '01',
        type: 'video',
        title: 'WHO IS AMELIA',
        shortTitle: 'WHO IS AMELIA',
        category: 'COMMERCIALS',
        subLabel: 'BRAND STORY',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:37',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251662234',
        embedBase:
          'https://player.vimeo.com/video/1251662234?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Who is Amelia',
        thumbnail:
          'https://i.vimeocdn.com/video/2232589384-05345fd8befc42a04a96ce71545e37bbcf18c792f605aa57e4403f066c9a2500-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Atmospheric brand introduction unveiling the personality, lighting, and world of Amelia.'
      },
      {
        id: 'enjoying-a-speakeasy',
        index: '02',
        type: 'video',
        title: 'ENJOYING A SPEAKEASY',
        shortTitle: 'SPEAKEASY GUIDE',
        category: 'COMMERCIALS',
        subLabel: 'BRAND SERIES',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:51',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251661971',
        embedBase:
          'https://player.vimeo.com/video/1251661971?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Video 1_ Enjoying A Speakeasy Without Looking Like An Idiot (1)',
        thumbnail:
          'https://i.vimeocdn.com/video/2232589452-e672fc3e39631872ba26bc1901183a7bc9032eb5bf928a8ec6feadeac58e784e-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Moody tungsten speakeasy spot pairing crisp comedic pacing with cocktail craft.'
      },
      {
        id: 'how-not-to-look-like-an-idiot-at-a-bar',
        index: '03',
        type: 'video',
        title: 'HOW NOT TO LOOK LIKE AN IDIOT AT A BAR',
        shortTitle: 'BAR ETIQUETTE',
        category: 'COMMERCIALS',
        subLabel: 'BRAND SERIES',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:40',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251662220',
        embedBase:
          'https://player.vimeo.com/video/1251662220?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Video 3 - How Not To Look Like An Idiot At A Bar',
        thumbnail:
          'https://i.vimeocdn.com/video/2232589436-b5ec70c51a7259d5f49028b27c2145d537780c3b73291183eda2f8f150f116bb-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Sharp editorial bar-side commercial framed in intimate warm night-lounge light.'
      },
      {
        id: 'tanjore-tiffin-room-brand',
        index: '04',
        type: 'video',
        title: 'TANJORE TIFFIN ROOM',
        shortTitle: 'TANJORE TIFFIN ROOM',
        category: 'COMMERCIALS',
        subLabel: 'BRAND VIDEO',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:25',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251661874',
        embedBase:
          'https://player.vimeo.com/video/1251661874?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Tanjore Tiffin Room - Brand Video',
        thumbnail:
          'https://i.vimeocdn.com/video/2232588770-9f54683f8a6401a2f24c19a94ba98f4175eb1cdd6fed40397eb6969e2511bffb-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Rich heritage culinary textures and warm hospitality craft for Tanjore Tiffin Room.'
      },
      {
        id: 'supa-san-food',
        index: '05',
        type: 'video',
        title: 'SUPA SAN — FOOD',
        shortTitle: 'SUPA SAN',
        category: 'COMMERCIALS',
        subLabel: 'CULINARY COMMERCIAL',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:18',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251661555',
        embedBase:
          'https://player.vimeo.com/video/1251661555?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Supa San - Food',
        thumbnail:
          'https://i.vimeocdn.com/video/2232588044-440adb3717465c03d6a516e479f9388c30f82ce981531fac55607f17936e49bc-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Punchy Japanese tabletop cinematography spotlighting plating precision and gloss.'
      },
      {
        id: 'silver-train-interiors',
        index: '06',
        type: 'video',
        title: 'SILVER TRAIN — INTERIORS',
        shortTitle: 'SILVER TRAIN',
        category: 'COMMERCIALS',
        subLabel: 'INTERIORS FILM',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:29',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251661438',
        embedBase:
          'https://player.vimeo.com/video/1251661438?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Silver Train - Interiors',
        thumbnail:
          'https://i.vimeocdn.com/video/2232588377-d79a8bfa35b1abf741bffd7a4730f007450fdbb0f9d2612d60565aaa118f3806-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Architectural glides revealing metallic detail, ambient glow, and spatial elegance.'
      },
      {
        id: 'royal-china-a-day',
        index: '07',
        type: 'video',
        title: 'A DAY AT ROYAL CHINA',
        shortTitle: 'ROYAL CHINA',
        category: 'COMMERCIALS',
        subLabel: 'HOSPITALITY COMMERCIAL',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:19',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251661397',
        embedBase:
          'https://player.vimeo.com/video/1251661397?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Royal China - A Day at Royal China - February 2025',
        thumbnail:
          'https://i.vimeocdn.com/video/2232587938-981fa92ddffa673328a4dd8ef14658cf9b7ae06b8df0a82c44cef7921c8384b4-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'From morning dim-sum prep to evening service energy inside Royal China.'
      },
      {
        id: 'reel-6-ambience',
        index: '08',
        type: 'video',
        title: 'AMBIENCE — REEL 06',
        shortTitle: 'AMBIENCE REEL 06',
        category: 'COMMERCIALS',
        subLabel: 'AMBIENCE FILM',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:16',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251661091',
        embedBase:
          'https://player.vimeo.com/video/1251661091?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Reel 6 - Ambience',
        thumbnail:
          'https://i.vimeocdn.com/video/2232587522-b795587ecaa87142466b8fda7c70f12371b2fd17bd2c3a744af93b9f9c6b766e-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Tactile spatial storytelling capturing natural light, shadow, and dining room warmth.'
      },
      {
        id: 'pomodoro-staff-centric',
        index: '09',
        type: 'video',
        title: 'POMODORO — TEAM & CRAFT',
        shortTitle: 'POMODORO CRAFT',
        category: 'COMMERCIALS',
        subLabel: 'BRAND FILM',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:22',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251660803',
        embedBase:
          'https://player.vimeo.com/video/1251660803?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Pomodoro - Staff-centric - Option 2',
        thumbnail:
          'https://i.vimeocdn.com/video/2232587295-1161bb910a5fe1577821d0414e34a9b96c773dfcd7e7a317845332900643ba3d-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Human-first portrait of the chefs and kitchen craft behind Pomodoro.'
      },
      {
        id: 'pomodoro-neighbourhood-pasta-bar-comm',
        index: '10',
        type: 'video',
        title: 'POMODORO — NEIGHBOURHOOD PASTA BAR',
        shortTitle: 'POMODORO',
        category: 'COMMERCIALS',
        subLabel: 'BRAND COMMERCIAL',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:12',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251660764',
        embedBase:
          'https://player.vimeo.com/video/1251660764?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Pomodoro - Neighbourhood Pasta Bar',
        thumbnail:
          'https://i.vimeocdn.com/video/2232586864-b1bf12518c70610f609b5c14893ae63a42890efef6c652a0e3def9703fb0056e-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Crisp 12-second neighbourhood brand spot highlighting fresh pasta and golden light.'
      },
      {
        id: 'nav-chaitanya-experience',
        index: '11',
        type: 'video',
        title: 'NAV CHAITANYA — EXPERIENCE & MENU',
        shortTitle: 'NAV CHAITANYA',
        category: 'COMMERCIALS',
        subLabel: 'CULINARY COMMERCIAL',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:55',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251660759',
        embedBase:
          'https://player.vimeo.com/video/1251660759?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Nav Chaitanya - Experience and Menu',
        thumbnail:
          'https://i.vimeocdn.com/video/2232588388-9bca00f2dc540a135e5e822e1a6a7ad699e077cf1294a10a64ea041c3b0b6eac-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Vibrant coastal seafood showcase capturing bold spice, sizzle, and table experience.'
      },
      {
        id: 'ministry-of-naan-food',
        index: '12',
        type: 'video',
        title: 'MINISTRY OF NAAN — FOOD',
        shortTitle: 'MINISTRY OF NAAN',
        category: 'COMMERCIALS',
        subLabel: 'CULINARY COMMERCIAL',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:31',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251660622',
        embedBase:
          'https://player.vimeo.com/video/1251660622?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Ministry Of Naan  - Food video',
        thumbnail:
          'https://i.vimeocdn.com/video/2232587378-922b6a356bf003e27b1117587afeb440f0c9fbef84fc08db7cb59219eaf42dab-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Rich macro flame, tandoor texture, and sensory food storytelling for Ministry of Naan.'
      },
      {
        id: 'juliana-ambience',
        index: '13',
        type: 'video',
        title: 'JULIANA — AMBIENCE',
        shortTitle: 'JULIANA AMBIENCE',
        category: 'COMMERCIALS',
        subLabel: 'AMBIENCE FILM',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:14',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251660432',
        embedBase:
          'https://player.vimeo.com/video/1251660432?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Juliana - Reel 8 - Ambience',
        thumbnail:
          'https://i.vimeocdn.com/video/2232586544-1179c92d89a6e89539530a4d17f751325108164581bfbc82d14a50874757b839-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Sunlit interior choreography and refined architectural atmosphere at Juliana.'
      },
      {
        id: 'juliana-culinary-mix',
        index: '14',
        type: 'video',
        title: 'JULIANA — CULINARY MIX',
        shortTitle: 'JULIANA FOOD',
        category: 'COMMERCIALS',
        subLabel: 'CULINARY COMMERCIAL',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:23',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251660130',
        embedBase:
          'https://player.vimeo.com/video/1251660130?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Juliana - Reel 7 - Generic mix of food',
        thumbnail:
          'https://i.vimeocdn.com/video/2232586485-44e98d7a95983ccb78e645a1be8168f20bad73a38334d93eb75277e104943a6d-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Rhythmic menu showcase celebrating fresh pours, plating motion, and color.'
      },
      {
        id: 'inka-food',
        index: '15',
        type: 'video',
        title: 'INKA — FOOD',
        shortTitle: 'INKA FOOD',
        category: 'COMMERCIALS',
        subLabel: 'CULINARY COMMERCIAL',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:20',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251660079',
        embedBase:
          'https://player.vimeo.com/video/1251660079?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Inka -  Reel 1 - Food',
        thumbnail:
          'https://i.vimeocdn.com/video/2232586314-07db57e2f9ec014d90c3f2725810c9d33b24b6228fed2ed3682eaa9dd02f6a08-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'High-contrast Nikkei culinary commercial sculpted with crisp studio highlights.'
      },
      {
        id: 'inka-dario',
        index: '16',
        type: 'video',
        title: 'INKA — DARIO',
        shortTitle: 'INKA DARIO',
        category: 'COMMERCIALS',
        subLabel: 'BRAND FILM',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:37',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251660117',
        embedBase:
          'https://player.vimeo.com/video/1251660117?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Inka - Reel 5 - Dario',
        thumbnail:
          'https://i.vimeocdn.com/video/2232586492-df184e4a0d68a1405caaf2e1049cfefe41af308b504b0c3bac6cbf8c69c0b53e-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Intimate character-driven culinary profile featuring Dario inside Inka.'
      },
      {
        id: 'cray-craft-reel-1',
        index: '17',
        type: 'video',
        title: 'CRAY CRAFT',
        shortTitle: 'CRAY CRAFT',
        category: 'COMMERCIALS',
        subLabel: 'BRAND COMMERCIAL',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:16',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251659584',
        embedBase:
          'https://player.vimeo.com/video/1251659584?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Cray Craft - Reel 1',
        thumbnail:
          'https://i.vimeocdn.com/video/2232585779-f339ec31b171e471f5e62eebe5975b58299a983d6a449e097bf17d8f1ee93bca-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Fast-cut contemporary cocktail and culinary commercial crafted for Cray Craft.'
      },
      {
        id: 'chings-chilli-oil-crunchy-comm',
        index: '18',
        type: 'video',
        title: 'CHINGS — CHILLI OIL CRUNCHY',
        shortTitle: 'CHINGS CHILLI OIL',
        category: 'COMMERCIALS',
        subLabel: 'COMMERCIAL SPOT',
        format: '16:9 WIDESCREEN • FULL HD',
        runtime: '00:22',
        width: 1920,
        height: 1080,
        orientation: 'landscape',
        vimeoId: '1251659116',
        embedBase:
          'https://player.vimeo.com/video/1251659116?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Chings - Chilli Oil Crunchy Video',
        thumbnail:
          'https://i.vimeocdn.com/video/2232585688-b7eaceeabdae7bb6d450643ada626062e76804c17540e9f55555a84f27c2e614-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'High-contrast macro culinary commercial showcasing texture, gloss, and crunch.'
      },
      {
        id: 'nayra-commercial',
        index: '19',
        type: 'video',
        title: 'NAYRA',
        shortTitle: 'NAYRA',
        category: 'COMMERCIALS',
        subLabel: 'BRAND FILM',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:27',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251658393',
        embedBase:
          'https://player.vimeo.com/video/1251658393?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'c2dc6b67-1e37-43a2-82f9-79e9a3eca252',
        thumbnail:
          'https://i.vimeocdn.com/video/2232584179-d953e9c190df416ee17d9afa338dfb0d4dea2522c156e2ffd1e2049f129ebe69-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Warm twilight architectural reveal and experiential brand teaser for Nayra.'
      },
      {
        id: 'bpb-global-fusion',
        index: '20',
        type: 'video',
        title: 'BPB — GLOBAL FUSION',
        shortTitle: 'BPB GLOBAL FUSION',
        category: 'COMMERCIALS',
        subLabel: 'CULINARY COMMERCIAL',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:35',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251658396',
        embedBase:
          'https://player.vimeo.com/video/1251658396?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'BPB - Global Fusion',
        thumbnail:
          'https://i.vimeocdn.com/video/2232585764-b5afece05cb5755cf397b2dcf79cdf1a8a9ce8769985f06c0b973e0e8c091d29-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Vibrant global-fusion dishes brought to life with dynamic overhead and macro lenses.'
      },
      {
        id: 'blondie-x-bastian-teaser',
        index: '21',
        type: 'video',
        title: 'BLONDIE X BASTIAN — TEASER',
        shortTitle: 'BLONDIE X BASTIAN',
        category: 'COMMERCIALS',
        subLabel: 'CAMPAIGN TEASER',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:21',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251658395',
        embedBase:
          'https://player.vimeo.com/video/1251658395?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Blondie x Bastian - Teaser',
        thumbnail:
          'https://i.vimeocdn.com/video/2232585203-0d3c8426e333653f061b604d8eebc1cb030b9bd141d7364ba046c746d85f880b-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'High-impact collaboration teaser blending bold editorial cuts and rich night mood.'
      },
      {
        id: 'amelia-drinks-by-mood',
        index: '22',
        type: 'video',
        title: 'AMELIA — DRINKS BY MOOD',
        shortTitle: 'AMELIA DRINKS',
        category: 'COMMERCIALS',
        subLabel: 'BAR COMMERCIAL',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:47',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251658394',
        embedBase:
          'https://player.vimeo.com/video/1251658394?autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0',
        vimeoTitle: 'Amelia - What to drink based on your mood',
        thumbnail:
          'https://i.vimeocdn.com/video/2232586086-f7436290ddc341641bf9bad6956b1d2207e59d89ce33d7b634671ce4effd4086-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Playful signature cocktail guide styled in luminous glassware and velvet lighting.'
      }
    ]
  },
  {
    id: 'events-experiences',
    href: '/work/events-experiences/',
    index: '02',
    name: 'Events & Experiences',
    shortLabel: 'EVENTS & EXPERIENCES',
    unitLabel: 'films',
    subtitle: 'Launches, pop-ups & live nights.',
    tagline: 'Launches, hospitality pop-ups, and live cultural evenings.',
    coverImage:
      'https://i.vimeocdn.com/video/2232570807-6df108bf42f3159bdfb6bd1d4f07d495324813ce6bb8255ce5c6126e7caee2f5-d_1280?region=us',
    coverAlt: 'Events & Experiences — The Opener live event film',
    items: [
      {
        id: 'the-opener',
        index: '01',
        type: 'video',
        title: 'THE OPENER',
        shortTitle: 'THE OPENER',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'EVENT FILM',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:21',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251646863',
        embedBase:
          'https://player.vimeo.com/video/1251646863?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'The Opener',
        thumbnail:
          'https://i.vimeocdn.com/video/2232570807-6df108bf42f3159bdfb6bd1d4f07d495324813ce6bb8255ce5c6126e7caee2f5-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'High-energy event opener capturing atmosphere, crowd rhythm, and opening-night electricity.'
      },
      {
        id: 'dram-club-balvenie',
        index: '02',
        type: 'video',
        title: 'DRAM CLUB — BALVENIE',
        shortTitle: 'DRAM CLUB — BALVENIE',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'BRAND EXPERIENCE',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '01:15',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251645956',
        embedBase:
          'https://player.vimeo.com/video/1251645956?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Dram Club - Balvenie Video 2',
        thumbnail:
          'https://i.vimeocdn.com/video/2232570467-8653987d54be4abec2f9ccc9e245c202e8e45241795f47465fdb8cdb0234b027-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Warm amber pours, craft hospitality, and intimate evening storytelling for The Balvenie.'
      },
      {
        id: 'food-stories-vero-x-superbrew',
        index: '03',
        type: 'video',
        title: 'FOOD STORIES — VERO X SUPERBREW',
        shortTitle: 'VERO X SUPERBREW',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'CULINARY EVENT',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:24',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251646160',
        embedBase:
          'https://player.vimeo.com/video/1251646160?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Food Stories - Vero X Superbrew Event Video',
        thumbnail:
          'https://i.vimeocdn.com/video/2232569833-57bfb7808e0073e013ea20105a637d84711256d98f05b39425fcf7c08c7b33ba-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Fast-paced culinary pop-up energy bringing together Food Stories, Vero, and Superbrew.'
      },
      {
        id: 'waarsa-15-aug-event',
        index: '04',
        type: 'video',
        title: 'WAARSA — 15 AUG EVENT',
        shortTitle: 'WAARSA — 15 AUG',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'LIVE EVENT',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:27',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251647106',
        embedBase:
          'https://player.vimeo.com/video/1251647106?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Waarsa - 15 Aug Event',
        thumbnail:
          'https://i.vimeocdn.com/video/2232570808-0e42b3c0f21769994a77804a165918bae2d4f29f015d2dd216907600a7330d3b-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Vibrant festive dining experience and culinary heritage captured live at Waarsa.'
      },
      {
        id: 'dram-club-event',
        index: '05',
        type: 'video',
        title: 'DRAM CLUB EVENT',
        shortTitle: 'DRAM CLUB EVENT',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'HOSPITALITY EVENT',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:27',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251646064',
        embedBase:
          'https://player.vimeo.com/video/1251646064?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Dram Club Event',
        thumbnail:
          'https://i.vimeocdn.com/video/2232569831-5a84b882760f5918fc9659c79185d1ca6706f4010b076598192757685706adbb-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Curated whisky tasting night shot in rich low-light texture and agile handheld motion.'
      },
      {
        id: 'bodega-39-x-luca-bar-takeover',
        index: '06',
        type: 'video',
        title: 'BODEGA 39 X LUCA — BAR TAKEOVER',
        shortTitle: 'BODEGA 39 X LUCA',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'BAR TAKEOVER',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:55',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251645047',
        embedBase:
          'https://player.vimeo.com/video/1251645047?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Bodega 39 x Luca - Bar takeover',
        thumbnail:
          'https://i.vimeocdn.com/video/2232569513-46df4e3eac391e93fa54827ed29fa238c283cedb867960902cca1db9ad18c098-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'After-hours mixology, kinetic bar choreography, and electric guest takeover atmosphere.'
      },
      {
        id: 'anjj-inks-bacardi-event',
        index: '07',
        type: 'video',
        title: 'ANJJ INKS — BACARDI EVENT',
        shortTitle: 'ANJJ INKS BACARDI',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'BRAND EVENT',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:39',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251645046',
        embedBase:
          'https://player.vimeo.com/video/1251645046?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Anjj Inks Bacardi Event Video',
        thumbnail:
          'https://i.vimeocdn.com/video/2232568712-abbfb9b4e2b6a7bf38d766460950d2a4b67be845141db1a30fa01f66f68025e1-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Bold live-art collaboration and nightlife energy captured for Anjj Inks x Bacardi.'
      },
      {
        id: 'anj-launch-event',
        index: '08',
        type: 'video',
        title: 'ANJ LAUNCH EVENT',
        shortTitle: 'ANJ LAUNCH EVENT',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'LAUNCH EVENT',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:35',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251645045',
        embedBase:
          'https://player.vimeo.com/video/1251645045?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Anj Launch Event Video',
        thumbnail:
          'https://i.vimeocdn.com/video/2232568584-1226b69c5f7206e5e1c5c6f19fc4e4132a59755e450b63d3d59c5cf08a1e835e-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Dynamic launch-night highlights capturing crowd reactions, craft details, and celebration.'
      },
      {
        ...byId['palm-regal'],
        index: '09',
        type: 'video',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'EVENT FILM',
        wideInGrid: true
      }
    ]
  },
  {
    id: 'motion-reels',
    href: '/work/motion-reels/',
    index: '03',
    name: 'Motion & Reels',
    shortLabel: 'MOTION & REELS',
    unitLabel: 'reels',
    subtitle: 'Short-form & vertical reels.',
    tagline: 'Short-form brand edits and vertical reels built for rhythm.',
    coverImage: byId['ministry-of-naan-kolkata-biryani'].thumbnail,
    coverAlt: 'Motion & Reels — Ministry of Naan Kolkata Biryani',
    items: []
  },
  {
    id: 'behind-the-frame',
    href: '/work/behind-the-frame/',
    index: '04',
    name: 'Behind the Frame',
    shortLabel: 'BEHIND THE FRAME',
    unitLabel: 'films',
    subtitle: 'On-set craft & lighting.',
    tagline: 'On-set lighting setups, camera work, and production moments.',
    coverImage:
      'https://i.vimeocdn.com/video/2232577937-c42d04c3411aec23df54272c0d0d8280e61b5ad231ca455b7850d8ae2e54229e-d_1280?region=us',
    coverAlt: 'Behind the Frame — Lola on-set behind the scenes film',
    items: [
      {
        id: 'lola-bts',
        index: '01',
        type: 'video',
        title: 'LOLA',
        shortTitle: 'LOLA',
        category: 'BEHIND THE FRAME',
        subLabel: 'ON-SET BTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:30',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251653005',
        embedBase:
          'https://player.vimeo.com/video/1251653005?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Lola without text',
        thumbnail:
          'https://i.vimeocdn.com/video/2232577937-c42d04c3411aec23df54272c0d0d8280e61b5ad231ca455b7850d8ae2e54229e-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Behind-the-scenes look at lighting direction, camera choreography, and set craft on Lola.'
      },
      {
        id: 'saba-reel-bts',
        index: '02',
        type: 'video',
        title: 'SABA REEL',
        shortTitle: 'SABA REEL',
        category: 'BEHIND THE FRAME',
        subLabel: 'PRODUCTION REEL',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:38',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1251653013',
        embedBase:
          'https://player.vimeo.com/video/1251653013?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Saba Reel',
        thumbnail:
          'https://i.vimeocdn.com/video/2232578008-84baeeb2dad688df1a1a950eb13d03316e2d8ea84af9f0c7e5e755e05919933b-d_1280?region=us',
        role: 'Director of Photography',
        caption: 'Inside the shoot process, framing rhythm, and on-location camera execution for Saba.'
      },
      {
        ...byId['bts-video'],
        index: '03',
        type: 'video',
        category: 'BEHIND THE FRAME',
        subLabel: 'BEHIND THE SCENES',
        caption: 'From shot-list prep to live lighting setups and crew flow behind the camera.'
      }
    ]
  }
];

// Curate vertical reels across Commercials, Events & Experiences, Behind the Frame, and Featured Works
// into Motion & Reels as a balanced 12-reel portrait showcase (single source of truth, zero duplicate URLs).
const allCategoryItemsById = Object.fromEntries(
  WORK_CATEGORIES.flatMap((cat) => cat.items).map((item) => [item.id, item])
);

const pickReel = (id, subLabel) => {
  const src = allCategoryItemsById[id] || byId[id];
  if (!src) return null;
  return {
    ...src,
    type: 'video',
    category: 'MOTION & REELS',
    subLabel
  };
};

const motionReelsCategory = WORK_CATEGORIES.find((cat) => cat.id === 'motion-reels');
if (motionReelsCategory) {
  motionReelsCategory.items = [
    pickReel('ministry-of-naan-kolkata-biryani', 'CULINARY REEL'),
    pickReel('pomodoro-neighbourhood-pasta-bar', 'BRAND REEL'),
    pickReel('reel-6-ambience', 'AMBIENCE REEL'),
    pickReel('juliana-ambience', 'AMBIENCE REEL'),
    pickReel('juliana-culinary-mix', 'CULINARY REEL'),
    pickReel('inka-food', 'CULINARY REEL'),
    pickReel('inka-dario', 'BRAND REEL'),
    pickReel('cray-craft-reel-1', 'BRAND REEL'),
    pickReel('saba-reel-bts', 'PRODUCTION REEL'),
    pickReel('alba-pasta-bar-week-one', 'BRAND REEL'),
    pickReel('noir-editorial', 'FASHION REEL'),
    pickReel('the-opener', 'EVENT REEL')
  ]
    .filter(Boolean)
    .map((item, idx) => ({
      ...item,
      index: String(idx + 1).padStart(2, '0')
    }));
}
