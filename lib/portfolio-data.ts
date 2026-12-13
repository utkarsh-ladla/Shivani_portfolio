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
  archiveOnly?: boolean
  designs?: ProjectDesign[]
}

export const projects: Project[] = [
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
    imageAlt: 'Graphic Portfolio 2026 -Caterspoint and branding creatives',
    href: '/graphic_design/2026 graphic portfolio.pdf',
    year: '2026',
    archiveOnly: true,
    designs: [
      {
        label: 'Showcase',
        image: '/projects/graphic-portfolio-2026.png',
        pdfUrl: '/graphic_design/2026 graphic portfolio.pdf',
      },
    ],
  },
  {
    title: 'Caterspoint',
    subtitle: 'Brand & Graphic Design',
    categories: ['Graphic Design', 'Branding', 'Digital Design'],
    description:
      'A complete graphic design project for Caterspoint — covering brand visuals, promotional creatives, and digital assets.',
    image: '/projects/caterspoint.png',
    imageAlt: 'Caterspoint brand and graphic design preview',
    href: '/graphic_design/caterspoint.pdf',
    year: '2026',
    archiveOnly: true,
    designs: [
      {
        label: 'Showcase',
        image: '/projects/caterspoint.png',
        pdfUrl: '/graphic_design/caterspoint.pdf',
      },
    ],
  },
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
    title: 'Maison AI',
    subtitle: 'AI-Assisted Design Project',
    categories: ['AI Design', 'UI/UX Design', 'Website Design'],
    description:
      'A design project created with AI assistance using Figma AI (Figma Make). Includes the full AI-assisted design output and a detailed case study on the workflow, prompting strategies, and design decisions.',
    image: '/projects/graphic-portfolio-2026-cover.png',
    imageAlt: 'Maison AI — AI-assisted design project',
    href: '/ai/case studiesMaison ai.pdf',
    year: '2026',
    archiveOnly: true,
    designs: [
      {
        label: 'Case Study',
        image: '/projects/graphic-portfolio-2026-cover.png',
        pdfUrl: '/ai/case studiesMaison ai.pdf',
      },
      {
        label: 'AI Design',
        image: '/projects/graphic-portfolio-2026-cover.png',
        pdfUrl: '/ai/ai.pdf',
      },
    ],
  },
  {
    title: 'Social Media & Brand Campaigns',
    subtitle: 'Campaign Collection',
    categories: ['Graphic Design', 'Visual Communication'],
    description:
      'A collection of creative campaigns, promotional graphics, and engaging brand communication.',
    image: '/projects/social-campaigns.png',
    imageAlt: 'Collage of social media campaign graphics and promotional posters',
    href: 'https://www.behance.net/shivanisinha13',
    year: '2024',
  },
  {
    title: 'Desktop Wireframe I',
    subtitle: 'Layout Exploration',
    categories: ['Wireframe'],
    description:
      'Low-fidelity desktop wireframe exploring page hierarchy, section pacing, and content grid structure.',
    image: '/projects/wireframe/desktop-1-v1.png',
    imageAlt: 'Desktop wireframe layout exploration version 1',
    href: '/wireframe/Desktop - 1 (1).pdf',
    year: '2025',
    archiveOnly: true,
    designs: [
      {
        label: 'Wireframe',
        image: '/projects/wireframe/desktop-1-v1.png',
        pdfUrl: '/wireframe/Desktop - 1 (1).pdf',
      },
    ],
  },
  {
    title: 'Desktop Wireframe II',
    subtitle: 'Layout Iteration',
    categories: ['Wireframe'],
    description:
      'Refined desktop wireframe iteration detailing component placement, navigation flow, and visual balance.',
    image: '/projects/wireframe/desktop-1-v2.png',
    imageAlt: 'Desktop wireframe layout exploration version 2',
    href: '/wireframe/Desktop - 1 (2).pdf',
    year: '2025',
    archiveOnly: true,
    designs: [
      {
        label: 'Wireframe',
        image: '/projects/wireframe/desktop-1-v2.png',
        pdfUrl: '/wireframe/Desktop - 1 (2).pdf',
      },
    ],
  },
  {
    title: 'Desktop Wireframe III',
    subtitle: 'Full Page Architecture',
    categories: ['Wireframe'],
    description:
      'Comprehensive long-form desktop wireframe mapping full-page information architecture and user flow.',
    image: '/projects/wireframe/desktop-2.png',
    imageAlt: 'Full page desktop wireframe architecture',
    href: '/wireframe/Desktop - 2.pdf',
    year: '2025',
    archiveOnly: true,
    designs: [
      {
        label: 'Wireframe',
        image: '/projects/wireframe/desktop-2.png',
        pdfUrl: '/wireframe/Desktop - 2.pdf',
      },
    ],
  },
  {
    title: 'Homepage Wireframe',
    subtitle: 'Structure & Flow',
    categories: ['Wireframe'],
    description:
      'Homepage wireframe blueprint organizing hero messaging, featured sections, and conversion touchpoints.',
    image: '/projects/wireframe/homepage.png',
    imageAlt: 'Homepage wireframe structure and flow',
    href: '/wireframe/homepage.pdf',
    year: '2025',
    archiveOnly: true,
    designs: [
      {
        label: 'Wireframe',
        image: '/projects/wireframe/homepage.png',
        pdfUrl: '/wireframe/homepage.pdf',
      },
    ],
  },
  {
    title: 'Homepage Design Wireframe',
    subtitle: 'Visual Hierarchy',
    categories: ['Wireframe'],
    description:
      'Mid-fidelity homepage wireframe bridging structural layout blocks with visual hierarchy and content density.',
    image: '/projects/wireframe/hp-design.png',
    imageAlt: 'Homepage design wireframe visual hierarchy',
    href: '/wireframe/hp design.pdf',
    year: '2025',
    archiveOnly: true,
    designs: [
      {
        label: 'Wireframe',
        image: '/projects/wireframe/hp-design.png',
        pdfUrl: '/wireframe/hp design.pdf',
      },
    ],
  },
  {
    title: 'Post Page Wireframe',
    subtitle: 'Content & Detail View',
    categories: ['Wireframe'],
    description:
      'Article and post detail wireframe designed for clean readability, metadata clarity, and related content.',
    image: '/projects/wireframe/post-page.png',
    imageAlt: 'Post page wireframe content and detail view',
    href: '/wireframe/post page.pdf',
    year: '2025',
    archiveOnly: true,
    designs: [
      {
        label: 'Wireframe',
        image: '/projects/wireframe/post-page.png',
        pdfUrl: '/wireframe/post page.pdf',
      },
    ],
  },
  {
    title: 'Project Brief',
    subtitle: 'Wireframe Specification',
    categories: ['Wireframe'],
    description:
      'Project brief and structural specification outlining goals, scope, and core requirements behind the wireframes.',
    image: '/projects/wireframe/project-brief.png',
    imageAlt: 'Project brief and wireframe specification document',
    href: '/wireframe/Project Brief.pdf',
    year: '2025',
    archiveOnly: true,
    designs: [
      {
        label: 'Brief',
        image: '/projects/wireframe/project-brief.png',
        pdfUrl: '/wireframe/Project Brief.pdf',
      },
    ],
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
    period: 'March 2026 -Present',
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
    period: 'September 2023 -August 2025',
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
    period: 'September 2023 -August 2025',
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
  'AI-Assisted Design',
  'Generative AI',
  'Prompt Engineering',
]

export const certifications = [
  'Figma UI/UX Design -IBM',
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
