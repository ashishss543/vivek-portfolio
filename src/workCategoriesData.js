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
    groups: [
      {
        id: 'aggregator',
        name: 'Aggregator',
        items: [
          {
            id: 'ministry-of-naan-food',
            index: '01',
            type: 'video',
            title: 'MINISTRY OF NAAN — FOOD',
            shortTitle: 'MINISTRY OF NAAN',
            category: 'AGGREGATOR',
            subLabel: 'AGGREGATOR',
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
            role: 'Director of Photography'
          },
          {
            id: 'ministry-of-naan-naan-pockets',
            index: '02',
            type: 'video',
            title: 'MINISTRY OF NAAN — NAAN POCKETS',
            shortTitle: 'NAAN POCKETS',
            category: 'AGGREGATOR',
            subLabel: 'AGGREGATOR',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:24',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254328560',
            embedBase:
              'https://player.vimeo.com/video/1254328560?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Ministry Of Naan  - Naan Pockets',
            thumbnail:
              'https://i.vimeocdn.com/video/2236107871-8fa435f854e711c48c3870e4230ffa8b42f69d116b68f71ff4f38fa137e12e8f-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'ministry-of-naan-kolkata-biryani-agg',
            index: '03',
            type: 'video',
            title: 'MINISTRY OF NAAN — KOLKATA BIRYANI',
            shortTitle: 'KOLKATA BIRYANI',
            category: 'AGGREGATOR',
            subLabel: 'AGGREGATOR',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:22',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254328559',
            embedBase:
              'https://player.vimeo.com/video/1254328559?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Ministry Of Naan  - Kolkata Biryani',
            thumbnail:
              'https://i.vimeocdn.com/video/2236107808-e6c6215a4d7f7d21babe55bf578945ea3ea560756fec8fdf14ed2a1113bb6b52-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'ministry-of-naan-hyderabadi-mutton-biryani',
            index: '04',
            type: 'video',
            title: 'MINISTRY OF NAAN — HYDERABADI MUTTON BIRYANI',
            shortTitle: 'HYDERABADI MUTTON BIRYANI',
            category: 'AGGREGATOR',
            subLabel: 'AGGREGATOR',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:18',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254622460',
            embedBase:
              'https://player.vimeo.com/video/1254622460?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Ministry Of Naan  - Hyderabadi Mutton Biryani',
            thumbnail:
              'https://i.vimeocdn.com/video/2236501618-7e50ef995660d8a93e112f6e649c0d649840b98d7751faa67dc6dd2599540f4e-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'ministry-of-naan-butter-chicken',
            index: '05',
            type: 'video',
            title: 'MINISTRY OF NAAN — BUTTER CHICKEN',
            shortTitle: 'BUTTER CHICKEN',
            category: 'AGGREGATOR',
            subLabel: 'AGGREGATOR',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:22',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254330519',
            embedBase:
              'https://player.vimeo.com/video/1254330519?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Ministry Of Naan  - Butter Chicken',
            thumbnail:
              'https://i.vimeocdn.com/video/2236110323-5d31d050c9c0b253f13c1c380c78dbb989b2de2682fa9de4698047cc9d5b17e6-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'ministry-of-naan-tandoori',
            index: '06',
            type: 'video',
            title: 'MINISTRY OF NAAN — TANDOORI',
            shortTitle: 'TANDOORI',
            category: 'AGGREGATOR',
            subLabel: 'AGGREGATOR',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:25',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254328785',
            embedBase:
              'https://player.vimeo.com/video/1254328785?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Ministry Of Naan  - Tandori',
            thumbnail:
              'https://i.vimeocdn.com/video/2236107946-b68b16f10d072b187383c723e47e3976d31f8b7763eb9ff3d794a4d83f988f0a-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'aggregator-video-1',
            index: '07',
            type: 'video',
            title: 'VIDEO 1',
            shortTitle: 'VIDEO 1',
            category: 'AGGREGATOR',
            subLabel: 'AGGREGATOR',
            format: '1:1 SQUARE • HD',
            runtime: '00:31',
            width: 1080,
            height: 1080,
            orientation: 'vertical',
            vimeoId: '1254330656',
            embedBase:
              'https://player.vimeo.com/video/1254330656?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Video 1',
            thumbnail:
              'https://i.vimeocdn.com/video/2236110380-962a63b77216a463defae05f0c515faf9d36eaffff722e4da543bb929f9b7a5c-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'momomama-reel-4',
            index: '08',
            type: 'video',
            title: 'MOMOMAMA — REEL 4',
            shortTitle: 'MOMOMAMA',
            category: 'AGGREGATOR',
            subLabel: 'AGGREGATOR',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:12',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254330655',
            embedBase:
              'https://player.vimeo.com/video/1254330655?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Momomama - Reel 4',
            thumbnail:
              'https://i.vimeocdn.com/video/2236110265-63021bd0ca6cf38c22ff82b5c818566526e1e6956d52e32675b2290935f352be-d_1280?region=us',
            role: 'Director of Photography'
          }
        ]
      },
      {
        id: 'product-commercials',
        name: 'Product Commercials',
        items: [
          {
            id: 'tata-sampann-royal-arabian-dates',
            index: '01',
            type: 'video',
            title: 'TATA SAMPANN — ROYAL ARABIAN DATES',
            shortTitle: 'TATA SAMPANN DATES',
            category: 'PRODUCT COMMERCIALS',
            subLabel: 'PRODUCT COMMERCIALS',
            format: '16:9 WIDESCREEN • FULL HD',
            runtime: '00:36',
            width: 1920,
            height: 1080,
            orientation: 'landscape',
            vimeoId: '1254614238',
            embedBase:
              'https://player.vimeo.com/video/1254614238?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Tata Sampann - Royal Arabian Dates',
            thumbnail:
              'https://i.vimeocdn.com/video/2236491728-dbc86de2f605fbfcc3e62815019c0c9c11b684235af5a37b3916e916d3d5adc0-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'organic-tattva-multi-grain-flour',
            index: '02',
            type: 'video',
            title: 'ORGANIC TATTVA — MULTI GRAIN FLOUR',
            shortTitle: 'ORGANIC TATTVA',
            category: 'PRODUCT COMMERCIALS',
            subLabel: 'PRODUCT COMMERCIALS',
            format: '16:9 WIDESCREEN • HD',
            runtime: '00:21',
            width: 1280,
            height: 720,
            orientation: 'landscape',
            vimeoId: '1254614240',
            embedBase:
              'https://player.vimeo.com/video/1254614240?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Organic Tattva - Multi Grain Flour',
            thumbnail:
              'https://i.vimeocdn.com/video/2236490642-58a70f8e6c0d0e69f90770a547667ae52a01d4051fcfd5c3a9ed2682962d25d9-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'whisketiers-video',
            index: '03',
            type: 'video',
            title: 'WHISKETIERS',
            shortTitle: 'WHISKETIERS',
            category: 'PRODUCT COMMERCIALS',
            subLabel: 'PRODUCT COMMERCIALS',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:24',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254614239',
            embedBase:
              'https://player.vimeo.com/video/1254614239?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Whisketiers Video',
            thumbnail:
              'https://i.vimeocdn.com/video/2236490839-b586607236d93747cfd904d5e3c6d6f095e5be7add1cca88c4c95e4c993d863b-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'tata-sampann-trail-mix',
            index: '04',
            type: 'video',
            title: 'TATA SAMPANN — TRAIL MIX',
            shortTitle: 'TATA SAMPANN TRAIL MIX',
            category: 'PRODUCT COMMERCIALS',
            subLabel: 'PRODUCT COMMERCIALS',
            format: '16:9 WIDESCREEN • 4K UHD',
            runtime: '00:27',
            width: 3840,
            height: 2160,
            orientation: 'landscape',
            vimeoId: '1254614233',
            embedBase:
              'https://player.vimeo.com/video/1254614233?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Tata Sampann - Trail Mix',
            thumbnail:
              'https://i.vimeocdn.com/video/2236491558-9d4c44f2d64f22ba8f1ce6e9ea4ed67994320170eefd4d0898430e90a132f1eb-d_1280?region=us',
            role: 'Director of Photography'
          }
        ]
      },
      {
        id: 'recipes',
        name: 'Recipes',
        items: [
          {
            id: 'nawabi-egg-curry',
            index: '01',
            type: 'video',
            title: 'NAWABI EGG CURRY',
            shortTitle: 'NAWABI EGG CURRY',
            category: 'RECIPES',
            subLabel: 'RECIPES',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:29',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254562794',
            embedBase:
              'https://player.vimeo.com/video/1254562794?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Nawabi Egg Curry',
            thumbnail:
              'https://i.vimeocdn.com/video/2236423170-1efabac8cdec6b0446c967bba5bf14f2dcbd295b43e222e3d7736c436460a754-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'sandwich-grilled-norwegian-salmon',
            index: '02',
            type: 'video',
            title: 'SANDWICH WITH GRILLED NORWEGIAN SALMON',
            shortTitle: 'GRILLED SALMON SANDWICH',
            category: 'RECIPES',
            subLabel: 'RECIPES',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:22',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254562795',
            embedBase:
              'https://player.vimeo.com/video/1254562795?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Sandwich with Grilled Norwegian Salmon',
            thumbnail:
              'https://i.vimeocdn.com/video/2236423082-90036ff9f4d2ee86eeeb5209d7d3bdbedca583634ba2415279b3fa324ba0a45c-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'marinated-norwegian-salmon-tortillas',
            index: '03',
            type: 'video',
            title: 'MARINATED NORWEGIAN SALMON IN SOFT TORTILLAS',
            shortTitle: 'NORWEGIAN SALMON TORTILLAS',
            category: 'RECIPES',
            subLabel: 'RECIPES',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:22',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254562793',
            embedBase:
              'https://player.vimeo.com/video/1254562793?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Marinated Norwegian Salmon in Soft Tortillas',
            thumbnail:
              'https://i.vimeocdn.com/video/2236423047-5ea4ebd621fe5704fd221233e6c7a2325665b750ef0089212306d00f8d994e27-d_1280?region=us',
            role: 'Director of Photography'
          }
        ]
      },
      {
        id: 'restaurants-fb',
        name: 'Restaurants F&B',
        items: [
          {
            id: 'restaurants-fb-film-01',
            index: '01',
            type: 'video',
            title: 'FILM 01',
            shortTitle: 'FILM 01',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:24',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254335817',
            embedBase:
              'https://player.vimeo.com/video/1254335817?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: '5a1f36b6-a12d-4a9d-b3a9-830b288117f1',
            thumbnail:
              'https://i.vimeocdn.com/video/2236117424-68d5b3031285b3404eb89c73a3afa334a8292f2822fdbe1bf57fb116acd71099-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'restaurants-fb-alba-neighbourhood',
            index: '02',
            type: 'video',
            title: 'ALBA — NEIGHBOURHOOD',
            shortTitle: 'ALBA NEIGHBOURHOOD',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:22',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254603428',
            embedBase:
              'https://player.vimeo.com/video/1254603428?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Alba - Video 04 - Neighbourhood',
            thumbnail:
              'https://i.vimeocdn.com/video/2236476507-6f87c2a2c9e887f245ad5545c8fe223ad7c1cc36126b9e399da40915161b88f5-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            ...byId['alba-pasta-bar-week-one'],
            id: 'restaurants-fb-alba-week-one',
            index: '03',
            type: 'video',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B'
          },
          {
            id: 'restaurants-fb-nayra',
            index: '04',
            type: 'video',
            title: 'NAYRA',
            shortTitle: 'NAYRA',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:27',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254337460',
            embedBase:
              'https://player.vimeo.com/video/1254337460?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'c2dc6b67-1e37-43a2-82f9-79e9a3eca252',
            thumbnail:
              'https://i.vimeocdn.com/video/2236119967-99a90dad26acfe41b0e63f5117cadcc883596dc311b55934f4dab4a8870a0351-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'restaurants-fb-downtown-29-brand-video',
            index: '05',
            type: 'video',
            title: 'DOWNTOWN 29 — BRAND VIDEO',
            shortTitle: 'DOWNTOWN 29',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:34',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254603429',
            embedBase:
              'https://player.vimeo.com/video/1254603429?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Downtown 29 - Brand Video',
            thumbnail:
              'https://i.vimeocdn.com/video/2236476878-a9db4505476e4b71a8823060e1707e495c52fe841a7db07b66e44c40a3ec5cbd-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'restaurants-fb-duckpin-cocktails-bistro',
            index: '06',
            type: 'video',
            title: 'DUCKPIN — COCKTAILS BISTRO',
            shortTitle: 'DUCKPIN COCKTAILS',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:20',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254603848',
            embedBase:
              'https://player.vimeo.com/video/1254603848?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Duckpin - Cocktails - Bistro',
            thumbnail:
              'https://i.vimeocdn.com/video/2236476672-16cef6c85840144dbc770f8437aa02b259cf852e90f9b86b51965094ca92b9e8-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'restaurants-fb-duckpin-vibe-check',
            index: '07',
            type: 'video',
            title: 'DUCKPIN — VIBE CHECK',
            shortTitle: 'DUCKPIN VIBE CHECK',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:21',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254604016',
            embedBase:
              'https://player.vimeo.com/video/1254604016?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Duckpin - Vibe Check',
            thumbnail:
              'https://i.vimeocdn.com/video/2236477374-1e8d351b662e0c3e0251139c70fd1b707d941511e4b52c01478ec88298a40508-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'restaurants-fb-flint-cookies',
            index: '08',
            type: 'video',
            title: 'FLINT — COOKIES',
            shortTitle: 'FLINT COOKIES',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:22',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254341939',
            embedBase:
              'https://player.vimeo.com/video/1254341939?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Flint - Cookies',
            thumbnail:
              'https://i.vimeocdn.com/video/2236126193-0e7650292f697ff3a5653def1f3d25d97652dd09559789c2a32325498705ec31-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'restaurants-fb-four-seasons-high-tea',
            index: '09',
            type: 'video',
            title: 'FOUR SEASONS — HIGH TEA',
            shortTitle: 'FOUR SEASONS HIGH TEA',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:28',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254604181',
            embedBase:
              'https://player.vimeo.com/video/1254604181?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Four Seasons - High Tea',
            thumbnail:
              'https://i.vimeocdn.com/video/2236477385-e311e1f5c77fdec6dab10b623b6537092f9020b8cf3afb462bb0137e97b1f635-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'restaurants-fb-mercii-afternoon-table',
            index: '10',
            type: 'video',
            title: 'MERCII — AFTERNOON TABLE',
            shortTitle: 'MERCII AFTERNOON TABLE',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:23',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254604288',
            embedBase:
              'https://player.vimeo.com/video/1254604288?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Mercii – Afternoon Table',
            thumbnail:
              'https://i.vimeocdn.com/video/2236477537-916ef3b37ab706c5592300b931a1915ca630af292590f5f769d0b4467c2fb3d3-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'restaurants-fb-pincode-drinks-interior',
            index: '11',
            type: 'video',
            title: 'PINCODE — DRINKS & INTERIOR',
            shortTitle: 'PINCODE DRINKS',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:29',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254618562',
            embedBase:
              'https://player.vimeo.com/video/1254618562?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Pincode - Drinks & Interior',
            thumbnail:
              'https://i.vimeocdn.com/video/2236497116-85c66bfafead24d50d469f2fb4d9cd6fe57b3aa1352c4c4dc5a0b1f52bd4860a-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'restaurants-fb-pincode-food-timeline',
            index: '12',
            type: 'video',
            title: 'PINCODE — FOOD TIMELINE',
            shortTitle: 'PINCODE FOOD TIMELINE',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:28',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254618563',
            embedBase:
              'https://player.vimeo.com/video/1254618563?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Pincode - Food Timeline',
            thumbnail:
              'https://i.vimeocdn.com/video/2236497278-23f4fb24195f9ec549b77465004b986b4e9b24554fb85d7cccbe381d0e51407c-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'restaurants-fb-silver-train-interiors',
            index: '13',
            type: 'video',
            title: 'SILVER TRAIN — INTERIORS',
            shortTitle: 'SILVER TRAIN',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:29',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254549865',
            embedBase:
              'https://player.vimeo.com/video/1254549865?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Silver Train - Interiors',
            thumbnail:
              'https://i.vimeocdn.com/video/2236408204-35d2e90726ee954f378e74d4f50527d09d7e3a0154a9b12378f057afbc80e953-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'restaurants-fb-sorena',
            index: '14',
            type: 'video',
            title: 'SORENA',
            shortTitle: 'SORENA',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:29',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254618074',
            embedBase:
              'https://player.vimeo.com/video/1254618074?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Sorena Video',
            thumbnail:
              'https://i.vimeocdn.com/video/2236495737-d7d8320b04963a6c92570f83971056d3d88c057e8cd65f7734210890aca5765c-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'restaurants-fb-the-opener',
            index: '15',
            type: 'video',
            title: 'THE OPENER',
            shortTitle: 'THE OPENER',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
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
            role: 'Director of Photography'
          },
          {
            id: 'restaurants-fb-mawa-khaja-with-nauheed',
            index: '16',
            type: 'video',
            title: 'MAWA KHAJA WITH NAUHEED',
            shortTitle: 'MAWA KHAJA',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '01:02',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254618556',
            embedBase:
              'https://player.vimeo.com/video/1254618556?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Video 1 - MAWA KHAJA WITH NAUHEED',
            thumbnail:
              'https://i.vimeocdn.com/video/2236498154-97f9f9e6bc8b313c0e1fbed7c443dc67839c96990c155e7daa86c05f2057ab3e-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'restaurants-fb-vo-video-1',
            index: '17',
            type: 'video',
            title: 'VO — VIDEO 1',
            shortTitle: 'VO — VIDEO 1',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:34',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254619223',
            embedBase:
              'https://player.vimeo.com/video/1254619223?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Vo - Video 1',
            thumbnail:
              'https://i.vimeocdn.com/video/2236497815-0916a0a443a77d0a1b667b956682abc9e37ea643e3a17133cf8d959a51b19cb3-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'restaurants-fb-mezcalita-new-neighbourhood',
            index: '18',
            type: 'video',
            title: 'MEZCALITA — NEW NEIGHBOURHOOD',
            shortTitle: 'MEZCALITA',
            category: 'RESTAURANTS F&B',
            subLabel: 'RESTAURANTS F&B',
            format: '16:9 WIDESCREEN • FULL HD',
            runtime: '00:31',
            width: 1920,
            height: 1080,
            orientation: 'landscape',
            vimeoId: '1254618571',
            embedBase:
              'https://player.vimeo.com/video/1254618571?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Video #4 - we are moving mezcalita into a new neighbourhood',
            thumbnail:
              'https://i.vimeocdn.com/video/2236497139-51b6fff5f5f09a95faddf5590b2da76866b8ea7dfae506956db3147d27302077-d_1280?region=us',
            role: 'Director of Photography',
            wideInGrid: true
          }
        ]
      },
      {
        id: 'exhibition',
        name: 'Exhibition',
        items: [
          {
            id: 'kids-india-video-2',
            index: '01',
            type: 'video',
            title: 'KIDS INDIA',
            shortTitle: 'KIDS INDIA',
            category: 'EXHIBITION',
            subLabel: 'EXHIBITION',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:24',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254574209',
            embedBase:
              'https://player.vimeo.com/video/1254574209?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'Kids India Video 2',
            thumbnail:
              'https://i.vimeocdn.com/video/2236438660-a97299197a0a7f7796c67cf6baefed98621817dde347fc55dd18ddefe497a34f-d_1280?region=us',
            role: 'Director of Photography'
          },
          {
            id: 'inoor-video',
            index: '02',
            type: 'video',
            title: 'INOOR',
            shortTitle: 'INOOR',
            category: 'EXHIBITION',
            subLabel: 'EXHIBITION',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:27',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254574208',
            embedBase:
              'https://player.vimeo.com/video/1254574208?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: 'iNoor Video',
            thumbnail:
              'https://i.vimeocdn.com/video/2236438776-48a3161fbe167e7c1fa6e4433ca2c1a179cc61b44af08e792d2d9fe3658dda34-d_1280?region=us',
            role: 'Director of Photography'
          }
        ]
      },
      {
        id: 'real-estate',
        name: 'Real Estate',
        items: [
          {
            id: 'real-estate-3bhk',
            index: '01',
            type: 'video',
            title: '3BHK',
            shortTitle: '3BHK',
            category: 'REAL ESTATE',
            subLabel: 'REAL ESTATE',
            format: '9:16 VERTICAL • FULL HD',
            runtime: '00:50',
            width: 1080,
            height: 1920,
            orientation: 'vertical',
            vimeoId: '1254610664',
            embedBase:
              'https://player.vimeo.com/video/1254610664?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
            vimeoTitle: '3bhk',
            thumbnail:
              'https://i.vimeocdn.com/video/2236486062-fcec8f752586c62518a3442347be55fd75b721aa422e947e655bf0358bb81259-d_1280?region=us',
            role: 'Director of Photography'
          }
        ]
      }
    ],
    items: []
  },
  {
    id: 'food-and-restaurants',
    href: '/work/food-and-restaurants/',
    index: '02',
    name: 'Food & Restaurants',
    shortLabel: 'FOOD & RESTAURANTS',
    unitLabel: 'films',
    subtitle: 'Hospitality, dining & culinary films.',
    tagline: 'Hospitality spots, restaurant interiors, and culinary storytelling.',
    coverImage:
      'https://i.vimeocdn.com/video/2232585203-0d3c8426e333653f061b604d8eebc1cb030b9bd141d7364ba046c746d85f880b-d_1280?region=us',
    coverAlt: 'Food & Restaurants cinematography — Blondie x Bastian',
    items: [
      {
        id: 'food-restaurants-film-01',
        index: '01',
        type: 'video',
        title: 'FILM 01',
        shortTitle: 'FILM 01',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:24',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254335817',
        embedBase:
          'https://player.vimeo.com/video/1254335817?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: '5a1f36b6-a12d-4a9d-b3a9-830b288117f1',
        thumbnail:
          'https://i.vimeocdn.com/video/2236117424-68d5b3031285b3404eb89c73a3afa334a8292f2822fdbe1bf57fb116acd71099-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'blondie-x-bastian-teaser',
        index: '02',
        type: 'video',
        title: 'BLONDIE X BASTIAN — TEASER',
        shortTitle: 'BLONDIE X BASTIAN',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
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
        role: 'Director of Photography'
      },
      {
        id: 'bpb-global-fusion',
        index: '03',
        type: 'video',
        title: 'BPB — GLOBAL FUSION',
        shortTitle: 'BPB GLOBAL FUSION',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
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
        role: 'Director of Photography'
      },
      {
        id: 'amelia-drinks-by-mood',
        index: '04',
        type: 'video',
        title: 'AMELIA — DRINKS BY MOOD',
        shortTitle: 'AMELIA DRINKS',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:47',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254335941',
        embedBase:
          'https://player.vimeo.com/video/1254335941?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Amelia - What to drink based on your mood',
        thumbnail:
          'https://i.vimeocdn.com/video/2236118355-15c71a70a41c7b48b81772426daf1710808a9ae6c09ecab4cbb6521b1db0e8cf-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'nayra-commercial',
        index: '05',
        type: 'video',
        title: 'NAYRA',
        shortTitle: 'NAYRA',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:27',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254337460',
        embedBase:
          'https://player.vimeo.com/video/1254337460?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'c2dc6b67-1e37-43a2-82f9-79e9a3eca252',
        thumbnail:
          'https://i.vimeocdn.com/video/2236119967-99a90dad26acfe41b0e63f5117cadcc883596dc311b55934f4dab4a8870a0351-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'chings-chilli-oil-schezwan',
        index: '06',
        type: 'video',
        title: 'CHINGS — CHILLI OIL SCHEZWAN',
        shortTitle: 'CHINGS SCHEZWAN',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '16:9 WIDESCREEN • FULL HD',
        runtime: '00:26',
        width: 1920,
        height: 1080,
        orientation: 'landscape',
        vimeoId: '1254340171',
        embedBase:
          'https://player.vimeo.com/video/1254340171?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Chings - Chilli Oil Schezwan Video',
        thumbnail:
          'https://i.vimeocdn.com/video/2236124359-b8971b6c0e1000d4d447dac1781ac9407b235c2df4ecd254a3029dd16e1d8b29-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'chings-chilli-oil-crunchy-comm',
        index: '07',
        type: 'video',
        title: 'CHINGS — CHILLI OIL CRUNCHY',
        shortTitle: 'CHINGS CHILLI OIL',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '16:9 WIDESCREEN • FULL HD',
        runtime: '00:22',
        width: 1920,
        height: 1080,
        orientation: 'landscape',
        vimeoId: '1254338871',
        embedBase:
          'https://player.vimeo.com/video/1254338871?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Chings - Chilli Oil Crunchy Video',
        thumbnail:
          'https://i.vimeocdn.com/video/2236121853-230d8445bcec7db0b427afef76c0fc102d2b39f3ce7cb5898775106b21b92d00-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'cray-craft-reel-1',
        index: '08',
        type: 'video',
        title: 'CRAY CRAFT — REEL 1',
        shortTitle: 'CRAY CRAFT 1',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:16',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254340638',
        embedBase:
          'https://player.vimeo.com/video/1254340638?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Cray Craft - Reel 1',
        thumbnail:
          'https://i.vimeocdn.com/video/2236124263-8ba2c814ae3665bfc4c1cbfedb061a07d3b2db47fec3ca1e79449651b0c46ece-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'cray-craft-reel-4',
        index: '09',
        type: 'video',
        title: 'CRAY CRAFT — REEL 4',
        shortTitle: 'CRAY CRAFT 4',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:21',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254341382',
        embedBase:
          'https://player.vimeo.com/video/1254341382?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Cray Craft - Reel 4',
        thumbnail:
          'https://i.vimeocdn.com/video/2236125511-61a634f4a920306cd5c406a9385602306946d5745632844301c455518c27f1bc-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'flint-cookies',
        index: '10',
        type: 'video',
        title: 'FLINT — COOKIES',
        shortTitle: 'FLINT COOKIES',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:22',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254341939',
        embedBase:
          'https://player.vimeo.com/video/1254341939?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Flint - Cookies',
        thumbnail:
          'https://i.vimeocdn.com/video/2236126193-0e7650292f697ff3a5653def1f3d25d97652dd09559789c2a32325498705ec31-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'inka-dario',
        index: '11',
        type: 'video',
        title: 'INKA — DARIO',
        shortTitle: 'INKA DARIO',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:37',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254344793',
        embedBase:
          'https://player.vimeo.com/video/1254344793?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Inka - Reel 5 - Dario',
        thumbnail:
          'https://i.vimeocdn.com/video/2236130514-19c42ea18a04dd6dc5d4929c7a423a831d85032a7aeece281ce51c75b93c5f46-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'juliana-culinary-mix',
        index: '12',
        type: 'video',
        title: 'JULIANA — CULINARY MIX',
        shortTitle: 'JULIANA FOOD',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:23',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254344808',
        embedBase:
          'https://player.vimeo.com/video/1254344808?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Juliana - Reel 7 - Generic mix of food',
        thumbnail:
          'https://i.vimeocdn.com/video/2236130535-0e9dfe96f2b09017376016bbfc46240cfae83110dd228115fc6a2105ee03df6d-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'fountain-sizzlers-interiors',
        index: '13',
        type: 'video',
        title: 'FOUNTAIN SIZZLERS — INTERIORS',
        shortTitle: 'FOUNTAIN SIZZLERS',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:20',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254344305',
        embedBase:
          'https://player.vimeo.com/video/1254344305?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Fountain Sizzlers - Interiors',
        thumbnail:
          'https://i.vimeocdn.com/video/2236129986-45cbb913b9023e136580953dd04f2775af4e29274acb8e1fdb8f218939120562-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'maiz-lifestyle',
        index: '14',
        type: 'video',
        title: 'MAIZ — LIFESTYLE',
        shortTitle: 'MAIZ',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:15',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254344914',
        embedBase:
          'https://player.vimeo.com/video/1254344914?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Maiz - Reel - 01 - Lifestyle',
        thumbnail:
          'https://i.vimeocdn.com/video/2236130486-6edadf293a55c1225c7f0862548625a03150eb7907cf7d61afb11e64d02f1fc0-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'goh-jia-ting-brand',
        index: '15',
        type: 'video',
        title: 'GOH JIA TING — BRAND VIDEO',
        shortTitle: 'GOH JIA TING',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • HD',
        runtime: '00:23',
        width: 720,
        height: 1280,
        orientation: 'vertical',
        vimeoId: '1254344296',
        embedBase:
          'https://player.vimeo.com/video/1254344296?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Goh Jia Ting - Brand Video',
        thumbnail:
          'https://i.vimeocdn.com/video/2236129871-e501c1c87b8bc0b35ddd991a5c89e1a3a06e35fd1cb43ecf2ba5190c7df51d19-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'harvest-salad-counter',
        index: '16',
        type: 'video',
        title: 'HARVEST — SALAD COUNTER',
        shortTitle: 'HARVEST',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:15',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254344295',
        embedBase:
          'https://player.vimeo.com/video/1254344295?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Harvest -Reel-02 - Salad Counter',
        thumbnail:
          'https://i.vimeocdn.com/video/2236129963-a4d296f2fdef07721b244a87cc0f3bc896bded01846b1ba3af93038159046a0e-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'inka-food',
        index: '17',
        type: 'video',
        title: 'INKA — FOOD',
        shortTitle: 'INKA FOOD',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:20',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254344299',
        embedBase:
          'https://player.vimeo.com/video/1254344299?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Inka -  Reel 1 - Food',
        thumbnail:
          'https://i.vimeocdn.com/video/2236130041-e54dae532b4613e9a5c6fbc0010b7a6d3fb897662438ff777b8479b8bfd9728b-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'juliana-ambience',
        index: '18',
        type: 'video',
        title: 'JULIANA — AMBIENCE',
        shortTitle: 'JULIANA AMBIENCE',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:14',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254344869',
        embedBase:
          'https://player.vimeo.com/video/1254344869?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Juliana - Reel 8 - Ambience',
        thumbnail:
          'https://i.vimeocdn.com/video/2236130412-62bc1d7af5f1dd43cba17a7ccf8452b9a0c10454be38f3820d239546a9da2080-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'ministry-of-naan-food-fr',
        index: '19',
        type: 'video',
        title: 'MINISTRY OF NAAN — FOOD',
        shortTitle: 'MINISTRY OF NAAN',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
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
        role: 'Director of Photography'
      },
      {
        id: 'ministry-of-naan-tandoori-fr',
        index: '20',
        type: 'video',
        title: 'MINISTRY OF NAAN — TANDOORI',
        shortTitle: 'TANDOORI',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:25',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254328785',
        embedBase:
          'https://player.vimeo.com/video/1254328785?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Ministry Of Naan  - Tandori',
        thumbnail:
          'https://i.vimeocdn.com/video/2236107946-b68b16f10d072b187383c723e47e3976d31f8b7763eb9ff3d794a4d83f988f0a-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'nav-chaitanya-experience',
        index: '21',
        type: 'video',
        title: 'NAV CHAITANYA — EXPERIENCE & MENU',
        shortTitle: 'NAV CHAITANYA',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:55',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254354447',
        embedBase:
          'https://player.vimeo.com/video/1254354447?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Nav Chaitanya - Experience and Menu',
        thumbnail:
          'https://i.vimeocdn.com/video/2236146022-ad205c61575192036af725d3561d0c72536a304a0d81b9c6da553accc226ed4d-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'nara-thai-on-the-table',
        index: '22',
        type: 'video',
        title: 'NARA THAI — ON THE TABLE',
        shortTitle: 'NARA THAI TABLE',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:12',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254351409',
        embedBase:
          'https://player.vimeo.com/video/1254351409?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Nara Thai - Experience Based (On the Table)',
        thumbnail:
          'https://i.vimeocdn.com/video/2236139655-9719d75969415445851f50e2ae035a912580427d58f05c8e95cb70112872cefc-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'ocho-brand-video',
        index: '23',
        type: 'video',
        title: 'OCHO — BRAND VIDEO',
        shortTitle: 'OCHO',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:38',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254354445',
        embedBase:
          'https://player.vimeo.com/video/1254354445?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Ocho Brand Video',
        thumbnail:
          'https://i.vimeocdn.com/video/2236145574-c4500194c7880336bdcd66e137cf927b1341a3db5adb1d15e58c1fcdf285a45b-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'nara-thai-reel',
        index: '24',
        type: 'video',
        title: 'NARA THAI',
        shortTitle: 'NARA THAI',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:23',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254351408',
        embedBase:
          'https://player.vimeo.com/video/1254351408?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Nara Thai Reel - 6th October',
        thumbnail:
          'https://i.vimeocdn.com/video/2236139950-1d76ff013f279e0609dd5d6805f02198d8c447df5a805e1a8d57f065bd1d3497-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'odishi-women-pakhala',
        index: '25',
        type: 'video',
        title: 'ODISHI WOMEN — PAKHALA',
        shortTitle: 'ODISHI WOMEN',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:46',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254354444',
        embedBase:
          'https://player.vimeo.com/video/1254354444?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Odishi Women - Pakhala Video',
        thumbnail:
          'https://i.vimeocdn.com/video/2236145775-ce37e5a9c9018c89115240f8bdbe758066250e22da19a2509beacf9b7c95e709-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'pepito-vibes',
        index: '26',
        type: 'video',
        title: 'PEPITO — VIBES',
        shortTitle: 'PEPITO',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:22',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254354446',
        embedBase:
          'https://player.vimeo.com/video/1254354446?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Pepito - Reel 2 - Vibes',
        thumbnail:
          'https://i.vimeocdn.com/video/2236144738-254d3cd86f289f141f53fa4faf6afa14a1cd3a01476aa94b2ad92e049d5b9320-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'mokai-food-interiors',
        index: '27',
        type: 'video',
        title: 'MOKAI — FOOD & INTERIORS',
        shortTitle: 'MOKAI',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:32',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254351187',
        embedBase:
          'https://player.vimeo.com/video/1254351187?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Mokai - Food + Interiors',
        thumbnail:
          'https://i.vimeocdn.com/video/2236139982-4a4a115b10573a4fae9043bb21aecb4d1dfb606998e8a04df562ce5f5c384ed6-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'pomodoro-neighbourhood-pasta-bar-comm',
        index: '28',
        type: 'video',
        title: 'POMODORO — NEIGHBOURHOOD PASTA BAR',
        shortTitle: 'POMODORO',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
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
        role: 'Director of Photography'
      },
      {
        id: 'pomodoro-staff-centric',
        index: '29',
        type: 'video',
        title: 'POMODORO — TEAM & CRAFT',
        shortTitle: 'POMODORO CRAFT',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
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
        role: 'Director of Photography'
      },
      {
        id: 'royal-china-a-day',
        index: '30',
        type: 'video',
        title: 'A DAY AT ROYAL CHINA',
        shortTitle: 'ROYAL CHINA',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:19',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254549108',
        embedBase:
          'https://player.vimeo.com/video/1254549108?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Royal China - A Day at Royal China - February 2025',
        thumbnail:
          'https://i.vimeocdn.com/video/2236405038-eca0cecd3f911a52e7c7f3f694504e01b9f29ae5b60ad01d4e7a77e7667c2718-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'silver-train-interiors',
        index: '31',
        type: 'video',
        title: 'SILVER TRAIN — INTERIORS',
        shortTitle: 'SILVER TRAIN',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:29',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254549865',
        embedBase:
          'https://player.vimeo.com/video/1254549865?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Silver Train - Interiors',
        thumbnail:
          'https://i.vimeocdn.com/video/2236408204-35d2e90726ee954f378e74d4f50527d09d7e3a0154a9b12378f057afbc80e953-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'supa-san-food',
        index: '32',
        type: 'video',
        title: 'SUPA SAN — FOOD',
        shortTitle: 'SUPA SAN',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:18',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254549864',
        embedBase:
          'https://player.vimeo.com/video/1254549864?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Supa San - Food',
        thumbnail:
          'https://i.vimeocdn.com/video/2236407733-300fcdf5253c2447868330a1385f9df1d585ef8fc6b1e8b5709b93741b46c73b-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'ambience-film',
        index: '33',
        type: 'video',
        title: 'AMBIENCE',
        shortTitle: 'AMBIENCE',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:16',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254549863',
        embedBase:
          'https://player.vimeo.com/video/1254549863?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Ambience',
        thumbnail:
          'https://i.vimeocdn.com/video/2236407725-ef683f852a8bd34e479ad9db49935992b91d6c243a02e4fcac5858d4eb61aed4-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'tanjore-tiffin-room-brand',
        index: '34',
        type: 'video',
        title: 'TANJORE TIFFIN ROOM — BRAND VIDEO',
        shortTitle: 'TANJORE TIFFIN ROOM',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:25',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254549866',
        embedBase:
          'https://player.vimeo.com/video/1254549866?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Tanjore Tiffin Room - Brand Video',
        thumbnail:
          'https://i.vimeocdn.com/video/2236408096-a65b8941ffbe6d7bf20e045653711cbb26a57a83e234c76c1015973751f854c9-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'tanjore-tiffin-room-interiors',
        index: '35',
        type: 'video',
        title: 'TANJORE TIFFIN ROOM — INTERIORS',
        shortTitle: 'TANJORE INTERIORS',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:20',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254554600',
        embedBase:
          'https://player.vimeo.com/video/1254554600?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Tanjore Tiffin Room - Interiors',
        thumbnail:
          'https://i.vimeocdn.com/video/2236412722-fad9184a62607501a6c5900c12e9403870c3367b8978e29b7510508f9ed4afb8-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'tanjore-tiffin-room-corners',
        index: '36',
        type: 'video',
        title: 'TANJORE TIFFIN ROOM — CORNERS',
        shortTitle: 'TANJORE CORNERS',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:24',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254554599',
        embedBase:
          'https://player.vimeo.com/video/1254554599?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Tanjore Tiffin Room - Corners',
        thumbnail:
          'https://i.vimeocdn.com/video/2236412909-0304016e52177368d4aac15675b4ac628ebe59b23d573e8c9f9bedc46d9ca83e-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'enjoying-a-speakeasy',
        index: '37',
        type: 'video',
        title: 'ENJOYING A SPEAKEASY',
        shortTitle: 'SPEAKEASY GUIDE',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:51',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254554030',
        embedBase:
          'https://player.vimeo.com/video/1254554030?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Video 1_ Enjoying A Speakeasy Without Looking Like An Idiot (1)',
        thumbnail:
          'https://i.vimeocdn.com/video/2236413373-d2218308842f41cc223676d41e222a33fd9a000d5f9d80125e9ddb68ac99f146-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'how-not-to-look-like-an-idiot-at-a-bar',
        index: '38',
        type: 'video',
        title: 'HOW NOT TO LOOK LIKE AN IDIOT AT A BAR',
        shortTitle: 'BAR ETIQUETTE',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:40',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254554387',
        embedBase:
          'https://player.vimeo.com/video/1254554387?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Video 3 - How Not To Look Like An Idiot At A Bar',
        thumbnail:
          'https://i.vimeocdn.com/video/2236413263-806a7078c9f9d5a06c1c260ab5d0b2529858c6c4c91c30c09a303ae88c169ed8-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'guide-to-surviving-your-first-date',
        index: '39',
        type: 'video',
        title: 'GUIDE TO SURVIVING YOUR FIRST DATE',
        shortTitle: 'FIRST DATE GUIDE',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:40',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254556940',
        embedBase:
          'https://player.vimeo.com/video/1254556940?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Video 2 - Guide To Surviving Your First Date',
        thumbnail:
          'https://i.vimeocdn.com/video/2236416337-98fcfd0d8588277d636f9222b74b6b8042344224a4c5e97d76edd579296eac60-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'who-is-amelia',
        index: '40',
        type: 'video',
        title: 'WHO IS AMELIA',
        shortTitle: 'WHO IS AMELIA',
        category: 'FOOD & RESTAURANTS',
        subLabel: 'FOOD & RESTAURANTS',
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
        role: 'Director of Photography'
      }
    ]
  },
  {
    id: 'events-experiences',
    href: '/work/events-experiences/',
    index: '03',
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
        id: 'amelia-event-video',
        index: '09',
        type: 'video',
        title: 'AMELIA — EVENT VIDEO',
        shortTitle: 'AMELIA EVENT',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'EVENT FILM',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:25',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254571214',
        embedBase:
          'https://player.vimeo.com/video/1254571214?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Amelia - Event Video',
        thumbnail:
          'https://i.vimeocdn.com/video/2236435529-401a74a08a5bbc94884804626da8ff4204d993db677d2d812afeb99725f25a6a-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'bpb-event',
        index: '10',
        type: 'video',
        title: 'BPB EVENT',
        shortTitle: 'BPB EVENT',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'EVENT FILM',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:31',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254571212',
        embedBase:
          'https://player.vimeo.com/video/1254571212?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'BPB Event',
        thumbnail:
          'https://i.vimeocdn.com/video/2236435849-1f7b9d354d39776e29fbb28792dfd6f779e1b920520e61d23d08a1883e5d6b56-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        ...byId['boardwalk-x-strangers'],
        index: '11',
        type: 'video',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'EVENT FILM'
      },
      {
        ...byId['world-tequila-day'],
        index: '12',
        type: 'video',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'EVENT FILM'
      },
      {
        id: 'christmas-campaign-01',
        index: '13',
        type: 'video',
        title: 'CHRISTMAS CAMPAIGN 01',
        shortTitle: 'CHRISTMAS CAMPAIGN 01',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'CHRISTMAS CAMPAIGN',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:18',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254616717',
        embedBase:
          'https://player.vimeo.com/video/1254616717?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Christmas Campaign 01',
        thumbnail:
          'https://i.vimeocdn.com/video/2236493667-17e16f4a7ccc725d774a4c125f8362b0e8fc52e30f1289e94a6dbf63cc44e96f-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        id: 'christmas-campaign-02',
        index: '14',
        type: 'video',
        title: 'CHRISTMAS CAMPAIGN 02',
        shortTitle: 'CHRISTMAS CAMPAIGN 02',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'CHRISTMAS CAMPAIGN',
        format: '9:16 VERTICAL • FULL HD',
        runtime: '00:16',
        width: 1080,
        height: 1920,
        orientation: 'vertical',
        vimeoId: '1254616719',
        embedBase:
          'https://player.vimeo.com/video/1254616719?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'Christmas Campaign 02',
        thumbnail:
          'https://i.vimeocdn.com/video/2236493660-e2bbefd6133a6dd01d6757cca72f40f03889701ac2d3f846a444c9847c1cc29a-d_1280?region=us',
        role: 'Director of Photography'
      },
      {
        ...byId['palm-regal'],
        index: '15',
        type: 'video',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'EVENT FILM',
        wideInGrid: true
      },
      {
        ...byId['the-friendship-tech-video'],
        index: '16',
        type: 'video',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'EVENT FILM',
        wideInGrid: true
      },
      {
        id: 'abg-f5-aftermovie',
        index: '17',
        type: 'video',
        title: 'ABG — F5 AFTERMOVIE',
        shortTitle: 'ABG F5 AFTERMOVIE',
        category: 'EVENTS & EXPERIENCES',
        subLabel: 'AFTERMOVIE',
        format: '16:9 WIDESCREEN • FULL HD',
        runtime: '02:17',
        width: 1920,
        height: 1080,
        orientation: 'landscape',
        vimeoId: '1254571215',
        embedBase:
          'https://player.vimeo.com/video/1254571215?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479',
        vimeoTitle: 'ABG - F5 - Aftermovie',
        thumbnail:
          'https://i.vimeocdn.com/video/2236439634-e6b0c936a992f18e3ae51e8d731c5d99ad9b5dc4817aba2f44a4b17848919aac-d_1280?region=us',
        role: 'Director of Photography',
        wideInGrid: true
      }
    ]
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

// Keep flat category.items automatically synced from category.groups for counts & Lightbox navigation
WORK_CATEGORIES.forEach((cat) => {
  if (Array.isArray(cat.groups) && cat.groups.length > 0) {
    cat.items = cat.groups.flatMap((group) =>
      group.items.map((item) => ({
        ...item,
        groupName: group.name
      }))
    );
  }
});
