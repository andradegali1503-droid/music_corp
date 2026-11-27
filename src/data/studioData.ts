import { TrackPreset } from '../utils/soundEngine';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  signalSpec: string;
  freqRange: string;
  waveformType: 'sine' | 'saw' | 'modular' | 'harmonic' | 'pulse' | 'spatial';
}

export interface PortfolioProject {
  id: string;
  catalogNo: string;
  title: string;
  artistOrClient: string;
  category: 'ORIGINAL SCORE' | 'AUDIO BRANDING' | 'ALBUM PRODUCTION' | 'SPATIAL SOUND DESIGN';
  productionType: string;
  year: string;
  location: 'BERLIN' | 'LONDON' | 'NEW YORK';
  coverImage: string;
  bpm: number;
  keySignature: string;
  formatSpec: string;
  waveformBars: number[];
  preset: TrackPreset;
  editorialNote: string;
}

export interface StudioGearItem {
  id: string;
  code: string;
  category: string;
  title: string;
  subtitle: string;
  specs: string[];
  room: string;
  image: string;
  colSpan: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  technicalMilestone: string;
  durationSpec: string;
}

export interface DemoTestimonial {
  id: string;
  demoLabel: string;
  quote: string;
  authorRole: string;
  organizationType: string;
  projectReference: string;
  location: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'music-production',
    number: '01',
    title: 'MUSIC PRODUCTION',
    description: 'Producción musical integral, composición, arreglos y dirección artística.',
    deliverables: ['Full Executive Production', 'Analog Synth & Acoustic Arranging', 'Vocal Tracking & Direction'],
    signalSpec: '96kHz / 32-BIT FLOAT · SSL G-SERIES SUMMING',
    freqRange: '20Hz — 22.4kHz',
    waveformType: 'harmonic',
  },
  {
    id: 'sound-design',
    number: '02',
    title: 'SOUND DESIGN',
    description: 'Diseño sonoro para marcas, audiovisuales, publicidad y experiencias digitales.',
    deliverables: ['Bespoke Foley & Modular Synthesis', 'Dolby Atmos 7.1.4 Spatial Mix', 'Interactive UI/UX Sonic Systems'],
    signalSpec: 'EURORACK MODULAR · KYMA X · BINAURAL ENGINE',
    freqRange: '14Hz — 28.0kHz',
    waveformType: 'modular',
  },
  {
    id: 'mixing-mastering',
    number: '03',
    title: 'MIXING & MASTERING',
    description: 'Mezcla y masterización profesional para conseguir un sonido competitivo.',
    deliverables: ['Hybrid Analog Tape Mastering', 'Stem Mixing & Dynamic Translation', 'Vinyl Lacquer & Apple Digital Master'],
    signalSpec: 'AMPEX ATR-102 1/2" TAPE · PMC QB1-A MONITORING',
    freqRange: '-6.5 LUFS TO -14 LUFS',
    waveformType: 'pulse',
  },
  {
    id: 'original-music',
    number: '04',
    title: 'ORIGINAL MUSIC',
    description: 'Composición de música original para artistas, campañas y proyectos audiovisuales.',
    deliverables: ['Cinema & Documentary Scoring', 'Runway & High-Fashion Soundtracks', 'Orchestral & Electronic Hybrids'],
    signalSpec: 'CUSTOM SCORE · LIVE CHAMBER ENSEMBLE + SYNTHS',
    freqRange: 'DYNAMIC WIDE-RANGE',
    waveformType: 'sine',
  },
  {
    id: 'audio-branding',
    number: '05',
    title: 'AUDIO BRANDING',
    description: 'Identidad sonora y creación de universos musicales para marcas.',
    deliverables: ['Sonic Logo & Mnemonic Architecture', 'Brand Sound Guidelines & DNA Book', 'Retail & Exhibition Soundscapes'],
    signalSpec: 'PSYCHOACOUSTIC TUNING · MULTI-TOUCHPOINT DNA',
    freqRange: '360° BRAND ECOSYSTEM',
    waveformType: 'spatial',
  },
  {
    id: 'artist-development',
    number: '06',
    title: 'ARTIST DEVELOPMENT',
    description: 'Desarrollo creativo, producción y acompañamiento artístico.',
    deliverables: ['Sonic Identity & Aesthetic Direction', 'EP / LP Concept Architecture', 'Live Show Playback & Stem Design'],
    signalSpec: 'RESIDENCY PROGRAM · LONDON / BERLIN / NYC',
    freqRange: 'FULL SPECTRUM MENTORSHIP',
    waveformType: 'saw',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'kw-001',
    catalogNo: 'KW—041 // BER',
    title: 'KINETIC BRUTALISM',
    artistOrClient: 'AETHER // EDITORIAL RUNWAY FILM (DEMO ARCHIVE)',
    category: 'ORIGINAL SCORE',
    productionType: 'Original Score & Modular Analog Synthesis',
    year: '2026',
    location: 'BERLIN',
    coverImage: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=85',
    bpm: 126,
    keySignature: 'F Minor',
    formatSpec: 'DOLBY ATMOS / 24-BIT WAV',
    waveformBars: [28, 42, 65, 88, 54, 72, 95, 61, 48, 83, 91, 67, 39, 76, 89, 52, 64, 94, 78, 45, 58, 82, 70, 35, 62, 85, 49, 32],
    editorialNote: 'Recorded live on a Buchla 200e and Roland Juno-60 through spring reverb tanks in Studio B, Kreuzberg.',
    preset: {
      id: 'kw-001',
      bpm: 126,
      rootFreq: 65.41, // C2
      scale: [0, 0, 3, 7, 0, 10, 7, 3],
      style: 'berlin-dub',
      duration: 164,
    },
  },
  {
    id: 'kw-002',
    catalogNo: 'KW—042 // LDN',
    title: 'NOCTURNE IN SUB-BASS',
    artistOrClient: 'VANGUARD COLLECTIVE (DEMO ARTIST PROJECT)',
    category: 'ALBUM PRODUCTION',
    productionType: 'Executive Production, Mixing & 1/2" Tape Mastering',
    year: '2026',
    location: 'LONDON',
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=85',
    bpm: 134,
    keySignature: 'D Minor',
    formatSpec: '180G VINYL MASTER + HI-RES',
    waveformBars: [35, 68, 84, 46, 92, 77, 53, 89, 64, 41, 79, 96, 71, 58, 82, 47, 90, 66, 51, 87, 73, 38, 69, 93, 60, 44, 75, 40],
    editorialNote: 'Two-step broken percussion fused with sub-zero 808 pressure and dark chamber strings.',
    preset: {
      id: 'kw-002',
      bpm: 134,
      rootFreq: 73.42, // D2
      scale: [0, 3, 5, 7, 10, 7, 5, 3],
      style: 'uk-garage',
      duration: 192,
    },
  },
  {
    id: 'kw-003',
    catalogNo: 'KW—043 // NYC',
    title: 'CHROMATIC ARCHITECTURE',
    artistOrClient: 'MONOLITH LABS (DEMO BRAND IDENTITY)',
    category: 'AUDIO BRANDING',
    productionType: 'Sonic DNA, Tactile Hardware UI & Spatial Installation',
    year: '2026',
    location: 'NEW YORK',
    coverImage: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=1200&q=85',
    bpm: 118,
    keySignature: 'A Minor',
    formatSpec: 'BINAURAL 3D / MULTI-STEM',
    waveformBars: [22, 48, 74, 62, 38, 85, 91, 57, 43, 69, 88, 76, 51, 34, 79, 95, 68, 49, 83, 61, 44, 72, 86, 53, 39, 64, 47, 29],
    editorialNote: 'Psychoacoustic sonic identity system engineered for flagship architectural spaces in SoHo.',
    preset: {
      id: 'kw-003',
      bpm: 118,
      rootFreq: 55.0, // A1
      scale: [0, 7, 12, 3, 7, 10, 12, 7],
      style: 'modular-cinema',
      duration: 138,
    },
  },
  {
    id: 'kw-004',
    catalogNo: 'KW—044 // BER',
    title: 'VOLTAGE & VELVET',
    artistOrClient: 'KORA VEX (DEMO RECORDING ARTIST)',
    category: 'ALBUM PRODUCTION',
    productionType: 'Acid Analog Sequencing, Vocal Production & Stem Mix',
    year: '2026',
    location: 'BERLIN',
    coverImage: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=85',
    bpm: 138,
    keySignature: 'G Minor',
    formatSpec: 'ANALOG TAPE / -7.2 LUFS',
    waveformBars: [45, 79, 93, 68, 84, 59, 97, 81, 63, 88, 74, 52, 91, 86, 67, 94, 72, 55, 89, 77, 61, 95, 83, 49, 78, 65, 50, 36],
    editorialNote: 'Modified TB-303 devilfish circuit driven through Neve 1073 preamps and parallel tube compression.',
    preset: {
      id: 'kw-004',
      bpm: 138,
      rootFreq: 49.0, // G1
      scale: [0, 3, 0, 7, 10, 12, 3, 5],
      style: 'acid-break',
      duration: 205,
    },
  },
  {
    id: 'kw-005',
    catalogNo: 'KW—045 // NYC',
    title: 'SILENT FREQUENCY 09',
    artistOrClient: 'ATELIER NOIR (DEMO EXHIBITION FILM)',
    category: 'SPATIAL SOUND DESIGN',
    productionType: '3D Ambisonic Sound Design & Custom Foley',
    year: '2025',
    location: 'NEW YORK',
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=85',
    bpm: 110,
    keySignature: 'E Minor',
    formatSpec: '7.1.4 SPATIAL AUDIO',
    waveformBars: [18, 34, 56, 78, 92, 64, 41, 29, 67, 88, 73, 52, 38, 81, 94, 69, 45, 31, 74, 86, 59, 42, 63, 77, 48, 33, 24, 19],
    editorialNote: 'Sub-harmonic tactile transducers combined with contact microphones on tensioned steel wires.',
    preset: {
      id: 'kw-005',
      bpm: 110,
      rootFreq: 61.74, // B1
      scale: [0, 2, 3, 7, 8, 7, 3, 0],
      style: 'sub-couture',
      duration: 176,
    },
  },
  {
    id: 'kw-006',
    catalogNo: 'KW—046 // LDN',
    title: 'HYPERION TAPE SESSIONS',
    artistOrClient: 'SOLARIS ENSEMBLE (DEMO SESSIONS)',
    category: 'ORIGINAL SCORE',
    productionType: 'Live Chamber Tape Tracking & Analog Mastering',
    year: '2025',
    location: 'LONDON',
    coverImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85',
    bpm: 122,
    keySignature: 'C Minor',
    formatSpec: '2" STUDER A800 TAPE',
    waveformBars: [31, 52, 74, 85, 63, 49, 78, 92, 67, 54, 81, 88, 59, 43, 76, 90, 68, 51, 84, 72, 47, 69, 83, 57, 42, 61, 45, 30],
    editorialNote: 'Captured in one continuous take using vintage Coles 4038 ribbon mics and a custom EMI TG transfer path.',
    preset: {
      id: 'kw-006',
      bpm: 122,
      rootFreq: 65.41, // C2
      scale: [0, 3, 7, 10, 12, 10, 7, 3],
      style: 'neo-analog',
      duration: 184,
    },
  },
];

export const STUDIO_GEAR_DATA: StudioGearItem[] = [
  {
    id: 'consoles',
    code: 'RACK // 01 — CONSOLES',
    category: 'CONSOLAS DE MEZCLA',
    title: 'Custom 48-Channel Discrete Analog Console',
    subtitle: 'Class-A transformers, motorized automation & surgical recall.',
    specs: ['SSL 4048 G+ / Neve 1073 Sidecar', 'API 2500 Bus Compressor Mod', 'Total Harmonic Headroom +28dBu'],
    room: 'CONTROL ROOM A · LONDON / BERLIN',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=85',
    colSpan: 'md:col-span-7',
  },
  {
    id: 'synths',
    code: 'RACK // 02 — SYNTHESIS',
    category: 'SINTETIZADORES',
    title: 'Modular Wall & Polyphonic Classics',
    subtitle: 'Buchla, Serge & vintage poly-synths hardwired to patchbays.',
    specs: ['Sequential Prophet-5 Rev2 & Juno-60', '720HP Custom Eurorack System', 'Moog Minimoog Model D (1974)'],
    room: 'SYNTH LAB B · BERLIN',
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=1000&q=85',
    colSpan: 'md:col-span-5',
  },
  {
    id: 'microphones',
    code: 'RACK // 03 — TRANSDUCERS',
    category: 'MICRÓFONOS PROFESIONALES',
    title: 'Vintage Tube & Ribbon Locker',
    subtitle: 'Matched stereo pairs maintained by in-house capsule technicians.',
    specs: ['Neumann U47 & U67 Tube Originals', 'Coles 4038 & Royer R-121 Ribbons', 'Telefunken ELA M 251E'],
    room: 'ISO VAULT · ALL LOCATIONS',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=85',
    colSpan: 'md:col-span-4',
  },
  {
    id: 'monitors',
    code: 'RACK // 04 — ACOUSTICS',
    category: 'MONITORES DE ESTUDIO',
    title: 'Phase-Coherent soffit-mounted Reference',
    subtitle: 'Floating room-within-a-room acoustic design accurate down to 16Hz.',
    specs: ['PMC QB1-A Main Reference System', 'ATC SCM45A Pro & Yamaha NS-10M', 'Dolby Atmos 7.1.4 Genelec Array'],
    room: 'MASTERING SUITE · NEW YORK',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=85',
    colSpan: 'md:col-span-4',
  },
  {
    id: 'liveroom',
    code: 'RACK // 05 — ARCHITECTURE',
    category: 'SALA DE GRABACIÓN',
    title: 'Variable-Acoustic Live Tracking Hall',
    subtitle: '6.5m ceiling height with motorized timber diffusers and stone chambers.',
    specs: ['Steinway Model B Concert Grand', '3 Isolated Booths with Direct Sightlines', 'RT60 Adjustable (0.3s to 1.4s)'],
    room: 'LIVE HALL · LONDON',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=85',
    colSpan: 'md:col-span-4',
  },
  {
    id: 'hardware',
    code: 'RACK // 06 — OUTBOARD',
    category: 'HARDWARE ANALÓGICO',
    title: 'Mastering-Grade Tape & Dynamics Chain',
    subtitle: 'Vacuum tubes, germanium transistors, and magnetic tape saturation.',
    specs: ['Ampex ATR-102 1/2" & Studer A800 2"', 'Fairchild 670 & Shadow Hills Mastering', 'Pultec EQP-1A3 Matched Tube Pair'],
    room: 'TRANSFER BAY · BERLIN / NYC',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=85',
    colSpan: 'md:col-span-12',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    subtitle: 'SONIC AUDIT & CREATIVE BRIEF',
    description: 'Entendemos el concepto, la visión y los objetivos del proyecto.',
    technicalMilestone: 'Acoustic Territory Mapping · Moodboard Frequencies · Cultural Benchmarking',
    durationSpec: 'PHASE 01 // RESEARCH & DIRECTION',
  },
  {
    number: '02',
    title: 'CREATE',
    subtitle: 'COMPOSITION & SOUND ARCHITECTURE',
    description: 'Desarrollamos ideas, composiciones y propuestas sonoras.',
    technicalMilestone: 'Modular Sketching · Motif Exploration · Harmonic & Rhythmic Prototyping',
    durationSpec: 'PHASE 02 // EXPERIMENTAL LAB',
  },
  {
    number: '03',
    title: 'PRODUCE',
    subtitle: 'ANALOG TRACKING & HYBRID SCULPTING',
    description: 'Transformamos las ideas en producciones musicales profesionales.',
    technicalMilestone: 'Live Room Recording · Analog Console Summing · Precision Vocal & Stem Production',
    durationSpec: 'PHASE 03 // STUDIO EXECUTION',
  },
  {
    number: '04',
    title: 'DELIVER',
    subtitle: 'MASTERING & MULTI-FORMAT TRANSLATION',
    description: 'Entregamos un resultado final preparado para destacar.',
    technicalMilestone: '1/2" Tape Mastering · Dolby Atmos Spatial Stems · Broadcast & Streaming Calibration',
    durationSpec: 'PHASE 04 // FINAL MASTER RELEASE',
  },
];

// Clearly identifiable demonstration testimonials as required by user specification:
// "No inventar nombres, marcas ni testimonios reales. Utilizar contenido de demostración claramente identificable."
export const DEMO_TESTIMONIALS: DemoTestimonial[] = [
  {
    id: 'demo-01',
    demoLabel: 'DEMO TESTIMONIAL // SAMPLE ARTIST RECORD 01',
    quote:
      '“Working inside the Berlin and London rooms redefined our entire sonic palette. They don’t just engineer tracks—they build a physical atmosphere that hits you in the chest.”',
    authorRole: 'Lead Producer & Recording Artist (Demo Profile)',
    organizationType: 'Independent Electronic Label Showcase [Demo Content]',
    projectReference: 'LP Production & Analog Tape Master',
    location: 'BERLIN / LONDON',
  },
  {
    id: 'demo-02',
    demoLabel: 'DEMO TESTIMONIAL // SAMPLE BRAND CLIENT 02',
    quote:
      '“We needed a sonic identity that felt raw, architectural, and unmistakably distinct from generic corporate audio. The modular sound system they composed became the centerpiece of our campaign.”',
    authorRole: 'Executive Creative Director (Demo Profile)',
    organizationType: 'Global Fashion & Design Studio [Demo Content]',
    projectReference: 'Sonic Branding & Spatial Runway Score',
    location: 'NEW YORK',
  },
  {
    id: 'demo-03',
    demoLabel: 'DEMO TESTIMONIAL // SAMPLE FILM DIRECTOR 03',
    quote:
      '“From the first frequency sketch to the final 7.1.4 theatrical mix, the precision and artistic daring were unmatched. Every texture felt alive, tactile, and emotionally charged.”',
    authorRole: 'Film Director & Showrunner (Demo Profile)',
    organizationType: 'Contemporary Cinema Production [Demo Content]',
    projectReference: 'Original Score & Dolby Atmos Sound Design',
    location: 'LONDON / NYC',
  },
];

