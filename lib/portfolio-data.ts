// Edit everything on the site from this file: links, projects, experience, and skills.

export const profile = {
  name: 'Shivani Sinha',
  shortName: 'Shivani',
  role: 'UI/UX & Graphic Designer',
  email: 'shivani21019999@gmail.com',
  phone: '+91 9546963010',
  resumeUrl: '/shivani-sinha-resume.pdf',
  heroImage: '/profile/home_img.jpeg',
  currentCompany: 'Loosers Marketing Agency',
}

export const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shivani-281b451b1/' },
  { label: 'Behance', href: 'https://www.behance.net/shivanisinha13' },
  { label: 'Portfolio', href: 'https://www.behance.net/shivanisinha13' },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export type ProjectDesign = {
  label: string
  image: string
  pdfUrl: string
}

export type Project = {
  title: string
  subtitle: string
  categories: string[]
  description: string
  image: string
  imageAlt: string
  href: string
  liveUrl?: string
  year: string
  designs?: ProjectDesign[]
}

export const projects: Project[] = [
  {
    title: 'Loosers Marketing Agency',
    subtitle: 'Website Redesign',
    categories: ['UI/UX Design', 'Web Design'],
    description:
      'A modern agency website experience focused on visual storytelling, intuitive navigation, service presentation, and brand consistency.',
    image: '/projects/loosers-agency.png',
    imageAlt: 'Loosers Marketing Agency website design preview',
    href: '/website_design/LOOSERS.pdf',
    year: '2026',
    designs: [
      {
        label: 'Desktop',
        image: '/projects/loosers-agency.png',
        pdfUrl: '/website_design/LOOSERS.pdf',
      },
    ],
  },
  {
    title: 'BIM Modeling',
    subtitle: 'Website UI Design',
    categories: ['UI/UX Design', 'Website Design'],
    description:
      'A structured website concept for an engineering and BIM services brand, featuring service cards, project showcases, company highlights, and clear navigation.',
    image: '/projects/bim-modeling.png',
    imageAlt: 'BIM Modeling website interface design preview',
    href: '/website_design/BMSI Home (1).pdf',
    liveUrl: 'https://bmsi.ai/',
    year: '2026',
    designs: [
      {
        label: 'Desktop',
        image: '/projects/bim-modeling.png',
        pdfUrl: '/website_design/BMSI Home (1).pdf',
      },
      {
        label: 'Tablet',
        image: '/projects/bim-modeling-tablet.png',
        pdfUrl: '/website_design/Bmsi  TAblet.pdf',
      },
    ],
  },
  {
    title: 'Zilantro AI',
    subtitle: 'Website UI Design',
    categories: ['UI/UX Design', 'Website Design'],
    description:
      'A modern AI platform website featuring a conversion-focused home page and an interactive visual gallery experience.',
    image: '/projects/zilantro-home.png',
    imageAlt: 'Zilantro AI website home page design preview',
    href: '/website_design/zilantro Home Page (1).pdf',
    liveUrl: 'https://www.zilantro.ai/',
    year: '2026',
    designs: [
      {
        label: 'Home Page',
        image: '/projects/zilantro-home.png',
        pdfUrl: '/website_design/zilantro Home Page (1).pdf',
      },
      {
        label: 'Gallery Page',
        image: '/projects/zilantro-gallery.png',
        pdfUrl: '/website_design/zilantro Gellary Page (2).pdf',
      },
    ],
  },
  {
    title: 'Graphic Portfolio 2026',
    subtitle: 'Branding & Digital Creatives',
    categories: ['Graphic Design', 'Branding', 'Digital Design'],
    description:
      'A curated 2026 graphic design showcase featuring gaming banners, promotional campaigns, logo marks, and high-impact digital creatives.',
    image: '/projects/graphic-portfolio-2026-cover.png',
    imageAlt: 'Graphic Portfolio 2026 — Caterspoint and branding creatives',
    href: '/graphic_design/2026 graphic portfolio.pdf',
    year: '2026',
    designs: [
      {
        label: 'Showcase',
        image: '/projects/graphic-portfolio-2026.png',
        pdfUrl: '/graphic_design/2026 graphic portfolio.pdf',
      },
    ],
  },
  {
    title: 'Gaming Dashboard',
    subtitle: 'UI Design',
    categories: ['Product Design', 'Dashboard UI'],
    description:
      'A modern dashboard interface concept focusing on information architecture, usability, and a clean gaming-inspired visual language.',
    image: '/projects/gaming-dashboard.png',
    imageAlt: 'Dark gaming admin dashboard with player statistics and leaderboards',
    href: 'https://www.behance.net/',
    year: '2025',
  },
  {
    title: 'Palms & Pebbles',
    subtitle: 'Website & Mobile UI Design',
    categories: ['UI/UX Design', 'Website Design'],
    description:
      'A responsive hospitality and lifestyle website crafted for both desktop and mobile experiences with warm visual storytelling and intuitive navigation.',
    image: '/projects/palms-and-pebbles.png',
    imageAlt: 'Palms & Pebbles website design preview',
    href: '/website_design/palm and pebbles (1).pdf',
    liveUrl: 'https://www.palmsandpebbles.com/#about',
    year: '2026',
    designs: [
      {
        label: 'Desktop',
        image: '/projects/palms-and-pebbles.png',
        pdfUrl: '/website_design/palm and pebbles (1).pdf',
      },
      {
        label: 'Mobile',
        image: '/projects/palms-and-pebbles-mobile.png',
        pdfUrl: '/website_design/palm and pebbles Mobile (1).pdf',
      },
    ],
  },
  {
    title: 'Brand & Logo Identity',
    subtitle: 'Logo Design Collection',
    categories: ['Logo', 'Branding'],
    description:
      'Custom brand marks and visual identities designed for Loosers, Bare, DJ, OFI, and Successive.',
    image: '/projects/company-logos-cover.png',
    imageAlt: 'Collection of company logos: Loosers, Bare, DJ, OFI, and Successive',
    href: '/company_logo/ofi_logo.pdf',
    year: '2026',
    designs: [
      {
        label: 'Loosers',
        image: '/company_logo/LOOSERS Navy and Orange Logo.png',
        pdfUrl: '/company_logo/LOOSERS Navy and Orange Logo.png',
      },
      {
        label: 'Bare',
        image: '/company_logo/bare_logo.jpeg',
        pdfUrl: '/company_logo/bare_logo.jpeg',
      },
      {
        label: 'DJ',
        image: '/company_logo/Dj.jpeg',
        pdfUrl: '/company_logo/Dj.jpeg',
      },
      {
        label: 'OFI',
        image: '/company_logo/ofi_logo.png',
        pdfUrl: '/company_logo/ofi_logo.pdf',
      },
      {
        label: 'Successive',
        image: '/company_logo/successive.jpeg',
        pdfUrl: '/company_logo/successive.jpeg',
      },
    ],
  },
  {
    title: 'Caterspoint',
    subtitle: 'Healthy Food Brand',
    categories: ['Graphic Design', 'Branding'],
    description:
      'A creative visual branding project featuring food promotions, social media campaigns, marketing creatives, and product-focused designs.',
    image: '/projects/caterspoint.png',
    imageAlt: 'Caterspoint healthy food brand social posts and brand cards',
    href: 'https://www.behance.net/',
    year: '2024',
  },
  {
    title: 'Social Media & Brand Campaigns',
    subtitle: 'Campaign Collection',
    categories: ['Graphic Design', 'Visual Communication'],
    description:
      'A collection of creative campaigns, promotional graphics, and engaging brand communication.',
    image: '/projects/social-campaigns.png',
    imageAlt: 'Collage of social media campaign graphics and promotional posters',
    href: 'https://www.behance.net/',
    year: '2024',
  },
]

export const expertise = [
  {
    title: 'UI/UX Design',
    description:
      'User research, wireframing, prototyping, user journeys, usability, and interface design.',
    icon: 'pen',
  },
  {
    title: 'Website Design',
    description: 'Responsive websites, landing pages, web experiences, and design systems.',
    icon: 'monitor',
  },
  {
    title: 'Graphic Design',
    description:
      'Brand identity, marketing creatives, social media designs, and promotional campaigns.',
    icon: 'palette',
  },
  {
    title: 'Visual Design',
    description:
      'Typography, layouts, color systems, creative concepts, and visual storytelling.',
    icon: 'type',
  },
] as const

export const experience = [
  {
    company: 'Loosers Marketing Agency',
    role: 'UI/UX and Graphic Designer',
    period: 'March 2026 — Present',
    summary:
      'Leading interface and visual design across client websites, brand systems, and campaigns.',
    points: [
      'Design UI layouts, wireframes, and user-friendly interfaces.',
      'Create graphics for social media, branding, and marketing campaigns.',
      'Develop design concepts aligned with user needs and brand identity.',
      'Use Figma and Adobe Creative Suite for UI and visual design.',
    ],
  },
  {
    company: 'Gamemano Pvt. Ltd.',
    role: 'UI/UX Designer',
    period: 'September 2023 — August 2025',
    summary: 'Designed web and product experiences for gaming platforms and internal tools.',
    points: [
      'Redesigned the company website with responsive UI, improving navigation and engagement by 40%.',
      'Designed admin dashboards and gaming interfaces using UX research, wireframes, and IA.',
      'Created graphics for branding, social media, marketing campaigns, and digital promotions.',
      'Collaborated with developers to ensure consistent UI and seamless user experiences.',
    ],
  },
  {
    company: 'Next Media',
    role: 'Graphic Designer',
    period: 'September 2023 — August 2025',
    summary: 'Produced digital and print creatives for brand and promotional campaigns.',
    points: [
      'Designed digital and print creatives, social media graphics, banners, and campaign materials.',
      'Applied typography, colour, and layout principles across brand touchpoints.',
      'Worked with team members to understand briefs and deliver assets within timelines.',
    ],
  },
]

export const tools = [
  { name: 'Figma', use: 'Interface & prototyping', logo: '/tools/figma.svg' },
  { name: 'Framer', use: 'Interactive sites', logo: '/tools/framer.svg' },
  { name: 'Webflow', use: 'No-code web builds', logo: '/tools/webflow.svg' },
  { name: 'Adobe Photoshop', use: 'Image & composition', logo: '/tools/photoshop.svg' },
  { name: 'Adobe Illustrator', use: 'Vector & brand assets', logo: '/tools/illustrator.svg' },
  { name: 'Canva', use: 'Rapid social content', logo: '/tools/canva.svg' },
]

export const skills = [
  'User Research',
  'Journey Mapping',
  'Wireframing',
  'Prototyping',
  'Information Architecture',
  'Visual Hierarchy',
  'Typography',
  'Brand Identity',
  'Social Media Design',
  'Campaign Design',
  'Usability Testing',
  'Design Systems',
  'Accessibility (WCAG)',
]

export const certifications = [
  'Figma UI/UX Design — IBM',
  'Figma UI/UX Design Essentials',
  'Adobe Photoshop (Beginner)',
]

export const processSteps = [
  { title: 'Discover', description: 'Understanding the problem, audience, and requirements.' },
  { title: 'Define', description: 'Structuring ideas, user flows, and design direction.' },
  { title: 'Design', description: 'Creating wireframes, interfaces, and visual experiences.' },
  {
    title: 'Deliver',
    description: 'Refining, prototyping, and collaborating towards the final outcome.',
  },
]
