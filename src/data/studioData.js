export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home', index: '01' },
  { id: 'about', label: 'About', href: '#about', index: '02' },
  { id: 'services', label: 'Services', href: '#services', index: '03' },
  { id: 'work', label: 'Our Work', href: '#work', index: '04' },
  { id: 'process', label: 'Process', href: '#process', index: '05' },
  { id: 'contact', label: 'Contact', href: '#contact', index: '06' },
]

export const PHOTO_CREDITS = [
  { place: 'Varanasi, Uttar Pradesh', author: 'Schwiki', license: 'CC BY-SA 4.0' },
  { place: 'Lake Pichola, Udaipur', author: 'Kandukuru Nagarjun', license: 'CC BY 2.0' },
  { place: 'Kolkata, West Bengal (Rain)', author: 'Paramanu Sarkar', license: 'CC BY-SA 4.0' },
  { place: 'Kolukkumalai, Kerala', author: 'Musheer1999', license: 'CC BY-SA 4.0' },
  { place: 'Earthen Diya, India', author: 'Pinakpani', license: 'CC BY-SA 4.0' },
  { place: 'National Library of India, Kolkata', author: 'Avrajyoti Mitra', license: 'CC BY-SA 2.0' },
  { place: 'Taj Mahal Mist, Agra', author: 'Madhuranthakan Jagadeesan', license: 'CC BY-SA 4.0' },
  { place: 'Alleppey Backwaters, Kerala', author: 'Sravanbaddi', license: 'CC BY-SA 4.0' },
  { place: 'Batasia Loop, Darjeeling', author: 'Deb Anutosh', license: 'CC BY 2.0' },
  { place: 'Jaisalmer Fort, Rajasthan', author: 'Debjeet Kundu', license: 'CC BY-SA 4.0' },
  { place: 'Thar Desert, Rajasthan', author: 'Ashwin Kumar', license: 'CC BY-SA 2.0' },
  { place: 'Marine Drive, Mumbai', author: 'Dr Vikramjit Kakati', license: 'CC BY-SA 4.0' },
  { place: 'Fountain Pen & Notebook (Writing Ref)', author: 'Aaron Burden', license: 'CC0' },
  { place: 'Vintage Typewriter (Editorial Ref)', author: 'Florian Klauer', license: 'CC0' },
]

export const HERO_SCENES = [
  {
    id: 'varanasi-dawn',
    src: '/media/india-varanasi-ghat.webp',
    alt: 'Wooden boats resting along the Varanasi ghats as dawn rises over the Ganga',
    location: 'Varanasi, Uttar Pradesh',
    credit: 'Schwiki (CC BY-SA 4.0)',
    caption: 'MOOD REF · VARANASI DAWN',
    focal: '50% 52%',
  },
  {
    id: 'udaipur-dusk',
    src: '/media/india-udaipur-pichola.webp',
    alt: 'Quiet boat silhouetted against warm amber dusk on Lake Pichola in Udaipur',
    location: 'Lake Pichola, Udaipur',
    credit: 'Kandukuru Nagarjun (CC BY 2.0)',
    caption: 'MOOD REF · UDAIPUR TWILIGHT',
    focal: '52% 48%',
  },
  {
    id: 'kolkata-monsoon',
    src: '/media/india-kolkata-rain.webp',
    alt: 'Monsoon rain falling through a solitary night streetlamp in Kolkata',
    location: 'Kolkata, West Bengal',
    credit: 'Paramanu Sarkar (CC BY-SA 4.0)',
    caption: 'MOOD REF · KOLKATA MONSOON',
    focal: '50% 45%',
  },
  {
    id: 'kerala-sunrise',
    src: '/media/india-kerala-mist.webp',
    alt: 'First golden light breaking over misty mountain peaks at Kolukkumalai, Kerala',
    location: 'Kolukkumalai, Kerala',
    credit: 'Musheer1999 (CC BY-SA 4.0)',
    caption: 'MOOD REF · WESTERN GHATS DAWN',
    focal: '50% 46%',
  },
]

export const SERVICES_DATA = [
  {
    id: 'web-software',
    number: '01',
    title: 'Web Design & Software Engineering',
    shortTitle: 'Web & Software',
    tagline: 'Fast, custom-coded websites and web software built from a blank editor.',
    description:
      'Production-ready websites, SaaS interfaces, custom web apps, e-commerce storefronts, and full-stack software engineered for speed, clarity, and unmistakable brand identity.',
    approach:
      'No bloated themes or drag-and-drop templates. Every layout, component, and backend route is architected specifically around your product, your users, and real performance.',
    accent: '#A65830',
    mood: 'rgba(166, 88, 48, 0.14)',
    image: '/samples/assets/depot-preview.webp',
    imageAlt: 'Maab Tech Studio custom interactive 3D web architecture showcase',
    imageLocation: 'Maab Tech Studio · Live Build',
    imageCredit: 'Original Studio Build',
    deliverables: [
      'Custom website design',
      'Full-stack web software',
      'SaaS & product UI',
      'E-commerce storefronts',
      'Performance & SEO engineering',
      'Design systems',
    ],
  },
  {
    id: 'interactive-3d',
    number: '02',
    title: 'Interactive 3D & Motion Web',
    shortTitle: '3D & Motion Web',
    tagline: 'Scroll-driven cinema, WebGL worlds, and tactile browser physics.',
    description:
      'Bespoke Three.js experiences, spring-physics interactions, kinetic typography, and smooth 60 FPS product showcases that turn ordinary visits into memorable launches.',
    approach:
      'Motion should clarify and delight without slowing down the browser. We pair GPU-efficient shaders and frame choreography with strict frame-budget discipline.',
    accent: '#48496C',
    mood: 'rgba(72, 73, 108, 0.14)',
    image: '/samples/thalia/frames/d/c001.webp',
    imageAlt: 'Scroll-driven fine jewellery interactive storefront built by Maab Tech Studio',
    imageLocation: 'Maab Tech Studio · Live Build',
    imageCredit: 'Original Studio Build',
    deliverables: [
      'Three.js & WebGL scenes',
      'Scroll-driven product launches',
      'GSAP & physics micro-motion',
      'Interactive 3D portfolios',
      'Creative coding',
      'High-FPS optimization',
    ],
  },
  {
    id: 'content-writing',
    number: '03',
    title: 'Content Writing & Editorial',
    shortTitle: 'Content & Copy',
    tagline: 'Sharp, human writing with zero robotic fluff.',
    description:
      'Website copy, brand voice, research-backed articles, long-form editorial essays, and product storytelling written with clarity and restraint.',
    approach:
      'Good writing sounds like a real person who knows their craft. We cut corporate buzzwords and shape honest, persuasive language across sites, articles, and campaigns.',
    accent: '#D6A77A',
    mood: 'rgba(214, 167, 122, 0.14)',
    image: '/media/writing-fountain-pen.webp',
    imageAlt: 'Fountain pen nib writing across cream notebook paper in warm light',
    imageLocation: 'Editorial Desk',
    imageCredit: 'Aaron Burden (CC0)',
    deliverables: [
      'Website copywriting',
      'Brand storytelling',
      'Articles & essays',
      'Research writing',
      'Social & launch copy',
      'Editorial direction',
    ],
  },
  {
    id: 'video-editing',
    number: '04',
    title: 'Video Editing & Post-Production',
    shortTitle: 'Editing & Post',
    tagline: 'Sculpting pace, colour, silence, and rhythm frame by frame.',
    description:
      'Cinematic video editing, product launch films, reels, documentary cuts, colour grading, and clean motion graphics.',
    approach:
      'Editing is where footage finds its heartbeat. We shape pacing, tonal balance, sound breath, and crisp visual transitions so every second earns its place.',
    accent: '#D6A77A',
    mood: 'rgba(214, 167, 122, 0.16)',
    image: '/media/india-mumbai-evening.webp',
    imageAlt: 'Marine Drive Mumbai glowing at blue hour',
    imageLocation: 'Marine Drive, Mumbai',
    imageCredit: 'Dr Vikramjit Kakati (CC BY-SA 4.0)',
    deliverables: [
      'Cinematic video editing',
      'Reels & launch edits',
      'Promotional films',
      'Documentary cuts',
      'Colour grading',
      'Motion graphics',
    ],
  },
  {
    id: 'short-film-scriptwriting',
    number: '05',
    title: 'Short Film & Scriptwriting',
    shortTitle: 'Script & Story',
    tagline: 'Stories rooted in real life, sharp dialogue, and visual subtext.',
    description:
      'Original short-film scripts, screenplays, brand film treatments, character arcs, dialogue writing, and storyboards.',
    approach:
      'Whether an intimate drama or a sharp brand short, we build scripts with lived-in characters, natural dialogue, and strong visual structure.',
    accent: '#B9B0D4',
    mood: 'rgba(185, 176, 212, 0.14)',
    image: '/media/india-darjeeling-mist.webp',
    imageAlt: 'Steam train emerging from mist at Batasia Loop, Darjeeling',
    imageLocation: 'Batasia Loop, Darjeeling',
    imageCredit: 'Deb Anutosh (CC BY 2.0)',
    deliverables: [
      'Short film scripts',
      'Screenplays',
      'Story development',
      'Dialogue writing',
      'Storyboarding',
      'Narrative direction',
    ],
  },
  {
    id: 'books-literary',
    number: '06',
    title: 'Books & Literary Craft',
    shortTitle: 'Books & Literature',
    tagline: 'From quiet notebooks to finished manuscripts built to last.',
    description:
      'Original books, e-books, short fiction, poetry, and careful manuscript editing shaped with literary sensitivity.',
    approach:
      'We partner with authors and thinkers from initial chapter outlines through final proofreading with deep respect for every sentence.',
    accent: '#C9B39B',
    mood: 'rgba(201, 179, 155, 0.13)',
    image: '/samples/assets/folio-preview.webp',
    imageAlt: 'Folio Room heritage Indian subcontinent digital library showcase',
    imageLocation: 'Folio Room · Live Build',
    imageCredit: 'Original Studio Build',
    deliverables: [
      'Book writing',
      'E-books',
      'Short stories & poetry',
      'Manuscript development',
      'Editing & proofreading',
    ],
  },
  {
    id: 'photography',
    number: '07',
    title: 'Photography & Visuals',
    shortTitle: 'Photography',
    tagline: 'Natural light, crisp composition, and honest stillness.',
    description:
      'Creative portraits, conceptual visuals, product photography, and atmospheric art direction.',
    approach:
      'We focus on genuine presence, natural light, and disciplined framing rather than over-processed artificial staging.',
    accent: '#D8C5B0',
    mood: 'rgba(216, 197, 176, 0.13)',
    image: '/media/india-taj-mist.webp',
    imageAlt: 'Taj Mahal emerging through morning mist in Agra',
    imageLocation: 'Agra, Uttar Pradesh',
    imageCredit: 'Madhuranthakan Jagadeesan (CC BY-SA 4.0)',
    deliverables: [
      'Creative photography',
      'Portrait sessions',
      'Product studies',
      'Conceptual art direction',
      'Visual storytelling',
    ],
  },
  {
    id: 'creative-direction',
    number: '08',
    title: 'Creative Direction & Freelance Craft',
    shortTitle: 'Creative Direction',
    tagline: 'Uniting code, visuals, words, and motion into one sharp identity.',
    description:
      'End-to-end visual direction, brand systems, digital launches, and bespoke freelance execution across mediums.',
    approach:
      'One cohesive point of view from architecture and typography to motion and copy — so nothing ever feels stitched together.',
    accent: '#A65830',
    mood: 'rgba(166, 88, 48, 0.16)',
    image: '/samples/assets/vikram/preview.webp',
    imageAlt: 'Interactive 5-act creative direction showcase built by Maab Tech Studio',
    imageLocation: 'Maab Tech Studio · Live Build',
    imageCredit: 'Original Studio Build',
    deliverables: [
      'Brand & visual identity',
      'Digital art direction',
      'Product launch systems',
      'Cross-medium campaigns',
      'Bespoke freelance builds',
    ],
  },
]

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Writing & Editorial',
  'Books & Stories',
  'Photography',
  'Video Editing',
  'Short Films',
  'Cinematography',
  'Creative Direction',
]

/**
 * Transparent Creative Directions & Mood References:
 * Maab Tech Studio does NOT claim to have photographed these reference images or completed
 * fictional past commissions. These entries honestly illustrate the emotional Indian mood and
 * creative scope available across all 7 categories while the original client archive is being built.
 */
export const PORTFOLIO_PROJECTS = [
  {
    id: 'direction-short-film',
    title: 'Monsoon & Memory — Short Film Direction',
    category: 'Short Films',
    year: 'Archive Opening',
    isReference: true,
    featured: true,
    runtime: 'CREATIVE MOOD STUDY',
    location: 'Kolkata, West Bengal',
    credit: 'Reference Photo: Paramanu Sarkar (CC BY-SA 4.0)',
    shortDescription:
      'Our creative direction for intimate, rain-soaked Indian short films—blending understated dialogue, ambient street sound, and quiet human emotion.',
    fullStory:
      'This entry represents the cinematic atmosphere we love to craft when commissioned for short films and screenplays. Rather than displaying fabricated credits, we share this authentic Indian monsoon mood reference to illustrate our narrative sensibility: unhurried pacing, natural silence, and stories rooted in real Indian evenings. Original studio films will appear in this archive upon release.',
    disciplines: ['Short Film Scripts', 'Story Development', 'Dialogue Writing', 'Creative Direction'],
    image: '/media/india-kolkata-rain.webp',
    secondaryImage: '/media/india-darjeeling-mist.webp',
    imageAlt: 'Rain falling through a Kolkata night streetlamp — credited mood reference for short film direction',
    note: 'Visual mood reference only — not photographed by Maab Tech Studio.',
  },
  {
    id: 'direction-books',
    title: 'Timeless Literary & Book Craft',
    category: 'Books & Stories',
    year: 'Archive Opening',
    isReference: true,
    featured: false,
    runtime: 'LITERARY DIRECTION',
    location: 'National Library of India, Kolkata',
    credit: 'Reference Photo: Avrajyoti Mitra (CC BY-SA 2.0)',
    shortDescription:
      'Book writing, short fiction, poetry, and thoughtful manuscript development grounded in warmth, depth, and honest Indian voice.',
    fullStory:
      'From personal memoirs and literary fiction to e-books and poetry collections, Maab Tech Studio partners with authors from first chapter outline through final proofreading. This curated photograph of India’s National Library represents our reverence for the written word—not a claim of a previously published title.',
    disciplines: ['Book Writing', 'Short Stories', 'Poetry', 'Manuscript Editing'],
    image: '/media/india-kolkata-library.webp',
    secondaryImage: '/media/writing-typewriter.webp',
    imageAlt: 'National Library of India in Kolkata — credited visual reference for literary services',
    note: 'Visual mood reference only — original client manuscripts remain confidential or upcoming.',
  },
  {
    id: 'direction-photography',
    title: 'Stillness, Mist & Human Presence',
    category: 'Photography',
    year: 'Archive Opening',
    isReference: true,
    featured: false,
    runtime: 'VISUAL TONE STUDY',
    location: 'Agra, Uttar Pradesh',
    credit: 'Reference Photo: Madhuranthakan Jagadeesan (CC BY-SA 4.0)',
    shortDescription:
      'Emotional, natural-light portraiture, conceptual photography, and documentary stillness inspired by India’s quieter hours.',
    fullStory:
      'We believe the most moving photographs happen in soft light and unforced moments—early winter fog, courtyard shadows, and honest expressions. This credited photograph from Agra illustrates the tonal restraint and human scale we aim for on real client shoots.',
    disciplines: ['Portrait Photography', 'Conceptual Photography', 'Visual Storytelling'],
    image: '/media/india-taj-mist.webp',
    secondaryImage: '/media/india-varanasi-ghat.webp',
    imageAlt: 'Taj Mahal in winter morning mist with a lone silhouette — credited visual mood reference',
    note: 'Visual mood reference only — photographed by Madhuranthakan Jagadeesan, not Maab Tech Studio.',
  },
  {
    id: 'direction-cinematography',
    title: 'Golden Hour & Heritage Cinematography',
    category: 'Cinematography',
    year: 'Archive Opening',
    isReference: true,
    featured: false,
    runtime: 'OPTICAL MOOD STUDY',
    location: 'Jaisalmer Fort, Rajasthan',
    credit: 'Reference Photo: Debjeet Kundu (CC BY-SA 4.0)',
    shortDescription:
      'Warm natural light, architectural depth, and patient camera choreography inspired by India’s finest visual storytellers.',
    fullStory:
      'Pictured here is a sunlit sandstone alley in Jaisalmer Fort—the storied setting of Satyajit Ray’s Sonar Kella. We share it openly as an artistic homage and visual mood reference for how light, texture, and place can carry a story in our cinematography and filmmaking commissions.',
    disciplines: ['Cinematography', 'Lighting Design', 'Shot Composition', 'Film Production'],
    image: '/media/india-jaisalmer-cinema.webp',
    secondaryImage: '/media/india-udaipur-pichola.webp',
    imageAlt: 'Golden sandstone lane inside Jaisalmer Fort — credited mood reference for Indian cinematography',
    note: 'Visual mood reference only — photographed by Debjeet Kundu, not Maab Tech Studio.',
  },
  {
    id: 'direction-editing',
    title: 'Cadence, Colour & Night-Light Post',
    category: 'Video Editing',
    year: 'Archive Opening',
    isReference: true,
    featured: false,
    runtime: 'POST-PRODUCTION VISION',
    location: 'Marine Drive, Mumbai',
    credit: 'Reference Photo: Dr Vikramjit Kakati (CC BY-SA 4.0)',
    shortDescription:
      'Rhythmic cuts, warm-versus-indigo cinematic colour grading, reels, documentary edits, and subtle motion design.',
    fullStory:
      'Post-production transforms raw captures into emotional rhythm. This credited blue-hour photograph of Mumbai’s Marine Drive illustrates the colour harmony—deep indigo shadows balanced with warm amber highlights—that guides our editing and grading sensibility.',
    disciplines: ['Cinematic Video Editing', 'Colour Grading', 'Reels & Short-Form', 'VFX'],
    image: '/media/india-mumbai-evening.webp',
    secondaryImage: '/media/india-alleppey-sunset.webp',
    imageAlt: 'Marine Drive Mumbai glowing in blue hour — credited mood reference for video editing and grading',
    note: 'Visual mood reference only — photographed by Dr Vikramjit Kakati, not Maab Tech Studio.',
  },
  {
    id: 'direction-editorial',
    title: 'Content Writing, Copy & Editorial',
    category: 'Writing & Editorial',
    year: 'Archive Opening',
    isReference: true,
    featured: false,
    runtime: 'EDITORIAL DIRECTION',
    location: 'Writing & Editorial Mood Ref',
    credit: 'Reference Photo: Aaron Burden (CC0)',
    shortDescription:
      'Website copy, brand narratives, feature articles, founder interviews, and research-backed editorial writing crafted with warmth and clarity.',
    fullStory:
      'Whether articulating a brand’s voice or writing long-form Indian cultural essays, our writing practice prioritizes honesty, human cadence, and thoughtful research. This CC0 writing photograph is shared purely as a visual mood reference—never as a claim of past client copy.',
    disciplines: ['Content Writing', 'Feature Articles', 'Interviews', 'Long-Form Storytelling'],
    image: '/media/writing-fountain-pen.webp',
    secondaryImage: '/media/writing-typewriter.webp',
    imageAlt: 'Fountain pen gliding across cream notebook paper — credited visual reference for content and editorial writing',
    note: 'Visual mood reference only — photographed by Aaron Burden (CC0), not Maab Tech Studio.',
  },
  {
    id: 'direction-creative',
    title: 'Minimal Indian Soul — Creative Direction',
    category: 'Creative Direction',
    year: 'Archive Opening',
    isReference: true,
    featured: false,
    runtime: 'BRAND WORLD STUDY',
    location: 'Alleppey Backwaters, Kerala',
    credit: 'Reference Photo: Sravanbaddi (CC BY-SA 4.0)',
    shortDescription:
      'Cohesive visual identities, campaign narratives, and sensory multimedia direction grounded in poetic restraint.',
    fullStory:
      'True creative direction removes clutter until only feeling remains. From Alleppey’s quiet twilight waters to the stillness of the Thar horizon, we draw from India’s natural poetry to craft modern, minimal brand worlds and campaigns.',
    disciplines: ['Concept Development', 'Art Direction', 'Visual Identity', 'Multimedia Storytelling'],
    image: '/media/india-alleppey-sunset.webp',
    secondaryImage: '/media/india-thar-sunset.webp',
    imageAlt: 'Alleppey backwaters shimmering at dusk — credited mood reference for creative direction',
    note: 'Visual mood reference only — photographed by Sravanbaddi, not Maab Tech Studio.',
  },
]

export const PROCESS_STAGES = [
  {
    number: '01',
    title: 'Discover',
    subtitle: 'CLARITY & SCOPE',
    description: 'Strip away guesswork and lock down the exact product goal.',
    detail:
      'We start with a direct conversation — mapping your audience, user flows, technical constraints, and the unmistakable point of view your brand needs.',
    image: '/media/writing-fountain-pen.webp',
    imageCredit: 'Strategy & Architecture',
  },
  {
    number: '02',
    title: 'Architect',
    subtitle: 'DESIGN & SYSTEMS',
    description: 'Wireframes, editorial typography, motion language, and stack.',
    detail:
      'Before writing production code, we shape the visual grid, interaction choreography, copy voice, and clean component architecture from scratch.',
    image: '/samples/assets/depot-preview.webp',
    imageCredit: 'Interface & Motion Design',
  },
  {
    number: '03',
    title: 'Build',
    subtitle: 'CODE & CRAFT',
    description: 'Hand-engineered frontend, backend logic, 3D WebGL, and media.',
    detail:
      'Clean, fast, maintainable software with obsessive attention to micro-interactions, responsive physics, and crisp visual polish.',
    image: '/samples/thalia/frames/d/c001.webp',
    imageCredit: 'Engineering & Production',
  },
  {
    number: '04',
    title: 'Ship',
    subtitle: 'OPTIMIZE & LAUNCH',
    description: 'Performance profiling, SEO, testing, and smooth deployment.',
    detail:
      'We benchmark frame rates, tighten accessibility and metadata, and launch cleanly — ready to impress real clients from day one.',
    image: '/samples/assets/vikram/preview.webp',
    imageCredit: 'Deployment & Polish',
  },
]

export const WHY_PILLARS = [
  {
    index: '01',
    lead: 'Code',
    rest: 'that runs effortlessly.',
    medium: 'WEB SOFTWARE & SYSTEMS',
  },
  {
    index: '02',
    lead: 'Design',
    rest: 'that refuses templates.',
    medium: 'BESPOKE INTERFACES',
  },
  {
    index: '03',
    lead: 'Motion',
    rest: 'that feels tactile.',
    medium: '3D WEBGL & CHOREOGRAPHY',
  },
  {
    index: '04',
    lead: 'Words',
    rest: 'that sound human.',
    medium: 'COPYWRITING & SCRIPTS',
  },
  {
    index: '05',
    lead: 'Craft',
    rest: 'that actually ships.',
    medium: 'END-TO-END DELIVERY',
  },
]

export const BUDGET_RANGES = [
  'Prefer to discuss',
  'Under ₹25,000 / $300',
  '₹25,000 – ₹75,000 / $300 – $900',
  '₹75,000 – ₹2,50,000 / $900 – $3,000',
  '₹2,50,000+ / $3,000+',
]
