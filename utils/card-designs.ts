/**
 * Ambros Studio — Universal Digital Card Design Registry
 * 
 * 16 Canonical Designs:
 *   - Personal (6): Mint Haven, Evergreen, Noir Gold, Emerald Ivory, Neon Pulse, Mono Studio
 *   - Business (6): Classic Navy, Fresh Mint, Bold Pop, Bento Grid, Glass Aurora, Luxe Foil
 *   - Industry Specials (4): Skyline (Real Estate), Atelier (Fashion), Care Plus (Healthcare), Roast & Co. (Cafe)
 */

export type CardCategory = 'personal' | 'business' | 'industry';

export interface CardDesignDefinition {
  id: string;
  name: string;
  category: CardCategory;
  categoryLabel: string;
  badge: string;
  description: string;
  theme: {
    baseMode: 'light' | 'dark';
    primaryColor: string;
    backgroundColor: string;
    textColor: string;
    accentColor: string;
    fontFamily: string;
    fontUrl?: string;
  };
  layoutType: 'personal-stack' | 'editorial' | 'business-hub' | 'bento-modular' | 'glassmorphism' | 'industry-special';
  supportedSections: string[];
  industryModule?: 'real-estate' | 'fashion' | 'healthcare' | 'cafe';
  ctaStyle: {
    primaryText: string;
    primaryStyle: string;
    secondaryText: string;
    secondaryStyle: string;
  };
  wireframe: {
    bg: string;
    accent: string;
    text: string;
    style: string;
  };
}

export const CARD_DESIGNS: Record<string, CardDesignDefinition> = {
  // ============================================================================
  // PERSONAL DESIGNS (6)
  // ============================================================================
  'mint-haven': {
    id: 'mint-haven',
    name: 'Mint Haven',
    category: 'personal',
    categoryLabel: 'Personal',
    badge: 'Design 1',
    description: 'Warm, friendly pastel layout with soft rounded cards and organic touch.',
    theme: {
      baseMode: 'light',
      primaryColor: '#10b981',
      backgroundColor: '#faf6ee',
      textColor: '#1e293b',
      accentColor: '#34d399',
      fontFamily: 'Inter',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
    },
    layoutType: 'personal-stack',
    supportedSections: ['avatar', 'header', 'bio', 'actions', 'contact-list', 'social-grid'],
    ctaStyle: {
      primaryText: 'Save Contact',
      primaryStyle: 'rounded-pill',
      secondaryText: 'Share',
      secondaryStyle: 'rounded-pill-outline'
    },
    wireframe: {
      bg: '#faf6ee',
      accent: '#10b981',
      text: '#1e293b',
      style: 'wf-mint'
    }
  },

  'evergreen': {
    id: 'evergreen',
    name: 'Evergreen',
    category: 'personal',
    categoryLabel: 'Personal',
    badge: 'Design 2',
    description: 'Clean modern layout with forest green accents and structured metadata.',
    theme: {
      baseMode: 'light',
      primaryColor: '#1b3a2f',
      backgroundColor: '#ffffff',
      textColor: '#111827',
      accentColor: '#2d5a49',
      fontFamily: 'Plus Jakarta Sans',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
    },
    layoutType: 'personal-stack',
    supportedSections: ['avatar', 'header', 'bio', 'actions', 'contact-list', 'business-meta', 'social-box'],
    ctaStyle: {
      primaryText: 'Save Contact',
      primaryStyle: 'rounded-pill-dark',
      secondaryText: 'Share',
      secondaryStyle: 'rounded-pill-outline'
    },
    wireframe: {
      bg: '#ffffff',
      accent: '#1b3a2f',
      text: '#111827',
      style: 'wf-evergreen'
    }
  },

  'noir-gold': {
    id: 'noir-gold',
    name: 'Noir Gold',
    category: 'personal',
    categoryLabel: 'Personal',
    badge: 'Design 3',
    description: 'Refined dark card with metallic gold ring, charcoal surfaces, and executive typography.',
    theme: {
      baseMode: 'dark',
      primaryColor: '#d9b062',
      backgroundColor: '#0b0d12',
      textColor: '#f2ede2',
      accentColor: '#b8955a',
      fontFamily: 'Libre Baskerville',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Source+Sans+3:wght@400;500;600&display=swap'
    },
    layoutType: 'personal-stack',
    supportedSections: ['avatar-gold-ring', 'header', 'bio', 'actions', 'contact-list', 'social-grid'],
    ctaStyle: {
      primaryText: 'Add to contacts',
      primaryStyle: 'gold-solid',
      secondaryText: 'Exchange contact',
      secondaryStyle: 'gold-outline'
    },
    wireframe: {
      bg: '#0b0d12',
      accent: '#d9b062',
      text: '#f2ede2',
      style: 'wf-noir-gold'
    }
  },

  'emerald-ivory': {
    id: 'emerald-ivory',
    name: 'Emerald Ivory',
    category: 'personal',
    categoryLabel: 'Personal',
    badge: 'Design 4',
    description: 'Warm ivory background paired with deep forest emerald for consultants & founders.',
    theme: {
      baseMode: 'light',
      primaryColor: '#0f382c',
      backgroundColor: '#faf7f2',
      textColor: '#15241f',
      accentColor: '#1d5a47',
      fontFamily: 'Plus Jakarta Sans',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
    },
    layoutType: 'personal-stack',
    supportedSections: ['avatar-emerald', 'header', 'stats', 'bio', 'actions', 'contact-cards', 'social-grid'],
    ctaStyle: {
      primaryText: 'Add to contacts',
      primaryStyle: 'emerald-solid',
      secondaryText: 'WhatsApp me',
      secondaryStyle: 'emerald-outline'
    },
    wireframe: {
      bg: '#faf7f2',
      accent: '#0f382c',
      text: '#15241f',
      style: 'wf-emerald-ivory'
    }
  },

  'neon-pulse': {
    id: 'neon-pulse',
    name: 'Neon Pulse',
    category: 'personal',
    categoryLabel: 'Personal',
    badge: 'Design 5',
    description: 'Violet-to-cyan gradient on dark canvas with subtle glowing accents and high contrast.',
    theme: {
      baseMode: 'dark',
      primaryColor: '#8b5cf6',
      backgroundColor: '#0a0b16',
      textColor: '#f1f5f9',
      accentColor: '#06b6d4',
      fontFamily: 'Plus Jakarta Sans',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
    },
    layoutType: 'personal-stack',
    supportedSections: ['avatar-glow', 'header', 'stats', 'bio', 'actions', 'glass-contact-list', 'social-grid'],
    ctaStyle: {
      primaryText: 'Add to contacts',
      primaryStyle: 'neon-gradient',
      secondaryText: 'WhatsApp me',
      secondaryStyle: 'glass-outline'
    },
    wireframe: {
      bg: '#0a0b16',
      accent: '#8b5cf6',
      text: '#06b6d4',
      style: 'wf-neon-pulse'
    }
  },

  'mono-studio': {
    id: 'mono-studio',
    name: 'Mono Studio',
    category: 'personal',
    categoryLabel: 'Personal',
    badge: 'Design 6',
    description: 'Strict editorial black & white with sharp corners, hairline borders, and pure typography.',
    theme: {
      baseMode: 'light',
      primaryColor: '#000000',
      backgroundColor: '#ffffff',
      textColor: '#000000',
      accentColor: '#525252',
      fontFamily: 'Inter',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap'
    },
    layoutType: 'editorial',
    supportedSections: ['avatar-square', 'header-sharp', 'stats-mono', 'bio', 'actions-sharp', 'mono-contact-table', 'social-mono'],
    ctaStyle: {
      primaryText: 'Add to contacts',
      primaryStyle: 'sharp-black',
      secondaryText: 'WhatsApp me',
      secondaryStyle: 'sharp-outline'
    },
    wireframe: {
      bg: '#ffffff',
      accent: '#000000',
      text: '#000000',
      style: 'wf-mono-studio'
    }
  },

  // ============================================================================
  // BUSINESS DESIGNS (6)
  // ============================================================================
  'classic-navy': {
    id: 'classic-navy',
    name: 'Classic Navy',
    category: 'business',
    categoryLabel: 'Business',
    badge: 'Design 7',
    description: 'Deep navy & gold authoritative corporate identity with open status, quick-action trio, and services.',
    theme: {
      baseMode: 'dark',
      primaryColor: '#d4af37',
      backgroundColor: '#0c172a',
      textColor: '#f8fafc',
      accentColor: '#e2ba48',
      fontFamily: 'Plus Jakarta Sans',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
    },
    layoutType: 'business-hub',
    supportedSections: ['business-header', 'open-badge', 'action-trio', 'services-grid', 'hours-table', 'contact-list', 'social-grid'],
    ctaStyle: {
      primaryText: 'Call',
      primaryStyle: 'gold-pill',
      secondaryText: 'WhatsApp',
      secondaryStyle: 'navy-pill-outline'
    },
    wireframe: {
      bg: '#0c172a',
      accent: '#d4af37',
      text: '#ffffff',
      style: 'wf-classic-navy'
    }
  },

  'fresh-mint': {
    id: 'fresh-mint',
    name: 'Fresh Mint',
    category: 'business',
    categoryLabel: 'Business',
    badge: 'Design 8',
    description: 'Light, friendly mint canvas with vibrant teal accents, crisp white cards, and local service overview.',
    theme: {
      baseMode: 'light',
      primaryColor: '#0d9488',
      backgroundColor: '#edf7f4',
      textColor: '#134e4a',
      accentColor: '#14b8a6',
      fontFamily: 'Plus Jakarta Sans',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
    },
    layoutType: 'business-hub',
    supportedSections: ['business-header', 'open-badge', 'action-trio', 'services-cards', 'hours-card', 'contact-list', 'social-grid'],
    ctaStyle: {
      primaryText: 'Call',
      primaryStyle: 'teal-pill',
      secondaryText: 'WhatsApp',
      secondaryStyle: 'teal-outline'
    },
    wireframe: {
      bg: '#edf7f4',
      accent: '#0d9488',
      text: '#134e4a',
      style: 'wf-fresh-mint'
    }
  },

  'bold-pop': {
    id: 'bold-pop',
    name: 'Bold Pop',
    category: 'business',
    categoryLabel: 'Business',
    badge: 'Design 9',
    description: 'Vivid yellow high-impact retail identity with bold black borders and maximum visual energy.',
    theme: {
      baseMode: 'light',
      primaryColor: '#000000',
      backgroundColor: '#ffdd00',
      textColor: '#000000',
      accentColor: '#000000',
      fontFamily: 'Plus Jakarta Sans',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap'
    },
    layoutType: 'business-hub',
    supportedSections: ['business-header', 'open-badge', 'action-trio', 'services-pop-grid', 'hours-pop-card', 'contact-list', 'social-grid'],
    ctaStyle: {
      primaryText: 'Call',
      primaryStyle: 'black-pill',
      secondaryText: 'WhatsApp',
      secondaryStyle: 'white-bordered-pill'
    },
    wireframe: {
      bg: '#ffdd00',
      accent: '#000000',
      text: '#000000',
      style: 'wf-bold-pop'
    }
  },

  'bento-grid': {
    id: 'bento-grid',
    name: 'Bento Grid',
    category: 'business',
    categoryLabel: 'Business',
    badge: 'Design 10',
    description: 'Colorful modular bento layout organizing services, hours, contact, and rating in playful tiles.',
    theme: {
      baseMode: 'light',
      primaryColor: '#4f46e5',
      backgroundColor: '#f5f3fa',
      textColor: '#1e1b4b',
      accentColor: '#ec4899',
      fontFamily: 'Plus Jakarta Sans',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
    },
    layoutType: 'bento-modular',
    supportedSections: ['bento-header', 'bento-call-tile', 'bento-wa-tile', 'bento-services-tile', 'bento-rating-tile', 'bento-hours-tile', 'social-grid'],
    ctaStyle: {
      primaryText: 'Call us',
      primaryStyle: 'bento-coral',
      secondaryText: 'WhatsApp',
      secondaryStyle: 'bento-sun'
    },
    wireframe: {
      bg: '#f5f3fa',
      accent: '#f87171',
      text: '#1e1b4b',
      style: 'wf-bento-grid'
    }
  },

  'glass-aurora': {
    id: 'glass-aurora',
    name: 'Glass Aurora',
    category: 'business',
    categoryLabel: 'Business',
    badge: 'Design 11',
    description: 'Translucent frosted glass over subtle aurora mesh layers with gentle borders and depth.',
    theme: {
      baseMode: 'dark',
      primaryColor: '#38bdf8',
      backgroundColor: '#0b0d1e',
      textColor: '#f8fafc',
      accentColor: '#a855f7',
      fontFamily: 'Plus Jakarta Sans',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
    },
    layoutType: 'glassmorphism',
    supportedSections: ['glass-header', 'open-badge', 'glass-call-wa', 'glass-services', 'glass-rating-hours', 'contact-list', 'social-grid'],
    ctaStyle: {
      primaryText: 'Call us',
      primaryStyle: 'glass-panel-btn',
      secondaryText: 'WhatsApp',
      secondaryStyle: 'glass-panel-btn'
    },
    wireframe: {
      bg: '#0b0d1e',
      accent: '#38bdf8',
      text: '#f8fafc',
      style: 'wf-glass-aurora'
    }
  },

  'luxe-foil': {
    id: 'luxe-foil',
    name: 'Luxe Foil',
    category: 'business',
    categoryLabel: 'Business',
    badge: 'Design 12',
    description: 'Deep matte black with gold foil lettering, hairline metallic borders, and understated luxury.',
    theme: {
      baseMode: 'dark',
      primaryColor: '#d4af37',
      backgroundColor: '#080808',
      textColor: '#f5f5f5',
      accentColor: '#e5c468',
      fontFamily: 'Plus Jakarta Sans',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
    },
    layoutType: 'business-hub',
    supportedSections: ['luxe-header', 'open-badge', 'luxe-call-wa', 'luxe-services', 'luxe-rating-hours', 'contact-list', 'social-grid'],
    ctaStyle: {
      primaryText: 'Call us',
      primaryStyle: 'luxe-dark-gold',
      secondaryText: 'WhatsApp',
      secondaryStyle: 'luxe-dark-gold'
    },
    wireframe: {
      bg: '#080808',
      accent: '#d4af37',
      text: '#f5f5f5',
      style: 'wf-luxe-foil'
    }
  },

  // ============================================================================
  // INDUSTRY SPECIALS (4)
  // ============================================================================
  'skyline': {
    id: 'skyline',
    name: 'Skyline',
    category: 'industry',
    categoryLabel: 'Industry · Real Estate',
    badge: 'Design 13',
    description: 'High-end real estate consultant identity with listings showcase, sales track-record, and site visits.',
    theme: {
      baseMode: 'dark',
      primaryColor: '#2563eb',
      backgroundColor: '#0d1526',
      textColor: '#f8fafc',
      accentColor: '#38bdf8',
      fontFamily: 'Plus Jakarta Sans',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
    },
    layoutType: 'industry-special',
    industryModule: 'real-estate',
    supportedSections: ['skyline-header', 'stats-trio', 'featured-listings', 'cta-site-visit', 'actions-secondary', 'contact-list', 'social-grid'],
    ctaStyle: {
      primaryText: 'Book a site visit',
      primaryStyle: 'blue-solid',
      secondaryText: 'Call',
      secondaryStyle: 'dark-outline'
    },
    wireframe: {
      bg: '#0d1526',
      accent: '#2563eb',
      text: '#f8fafc',
      style: 'wf-skyline'
    }
  },

  'atelier': {
    id: 'atelier',
    name: 'Atelier',
    category: 'industry',
    categoryLabel: 'Industry · Fashion',
    badge: 'Design 14',
    description: 'Editorial haute couture aesthetics with lookbook highlights, bespoke services, and fitting appointments.',
    theme: {
      baseMode: 'light',
      primaryColor: '#e0533c',
      backgroundColor: '#faf7f2',
      textColor: '#1a1a1a',
      accentColor: '#1c1917',
      fontFamily: 'Playfair Display',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap'
    },
    layoutType: 'industry-special',
    industryModule: 'fashion',
    supportedSections: ['atelier-header', 'lookbook-gallery', 'services-editorial-table', 'cta-fitting', 'actions-secondary', 'contact-list', 'social-grid'],
    ctaStyle: {
      primaryText: 'Book a fitting',
      primaryStyle: 'coral-statement',
      secondaryText: 'Call studio',
      secondaryStyle: 'soft-outline'
    },
    wireframe: {
      bg: '#faf7f2',
      accent: '#e0533c',
      text: '#1a1a1a',
      style: 'wf-atelier'
    }
  },

  'care-plus': {
    id: 'care-plus',
    name: 'Care Plus',
    category: 'industry',
    categoryLabel: 'Industry · Healthcare',
    badge: 'Design 15',
    description: 'Calm, trustworthy medical UI with live next-slot badge, conditions treated, clinic timings, and appointments.',
    theme: {
      baseMode: 'light',
      primaryColor: '#0d9488',
      backgroundColor: '#f8fbfc',
      textColor: '#0f172a',
      accentColor: '#0284c7',
      fontFamily: 'Plus Jakarta Sans',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
    },
    layoutType: 'industry-special',
    industryModule: 'healthcare',
    supportedSections: ['doctor-header', 'next-slot-card', 'conditions-tags', 'clinic-timings-card', 'cta-appointment', 'actions-secondary', 'contact-list', 'social-grid'],
    ctaStyle: {
      primaryText: 'Book appointment',
      primaryStyle: 'teal-solid',
      secondaryText: 'Call clinic',
      secondaryStyle: 'white-outline'
    },
    wireframe: {
      bg: '#f8fbfc',
      accent: '#0d9488',
      text: '#0f172a',
      style: 'wf-care-plus'
    }
  },

  'roast-and-co': {
    id: 'roast-and-co',
    name: 'Roast & Co.',
    category: 'industry',
    categoryLabel: 'Industry · Cafe',
    badge: 'Design 16',
    description: 'Warm cafe & roastery aesthetic with WhatsApp ordering, coffee menu, Wi-Fi badge, and stamp loyalty card.',
    theme: {
      baseMode: 'dark',
      primaryColor: '#d4a373',
      backgroundColor: '#1b140e',
      textColor: '#f5ebe0',
      accentColor: '#84cc16',
      fontFamily: 'Plus Jakarta Sans',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
    },
    layoutType: 'industry-special',
    industryModule: 'cafe',
    supportedSections: ['cafe-header', 'cafe-badges-row', 'action-cafe-pair', 'menu-section', 'loyalty-card', 'contact-list', 'social-grid'],
    ctaStyle: {
      primaryText: 'Order on WhatsApp',
      primaryStyle: 'cafe-whatsapp',
      secondaryText: 'Directions',
      secondaryStyle: 'cafe-outline'
    },
    wireframe: {
      bg: '#1b140e',
      accent: '#d4a373',
      text: '#f5ebe0',
      style: 'wf-roast-and-co'
    }
  },

  'raftcon-luxury': {
    id: 'raftcon-luxury',
    name: 'Raftcon Luxury',
    category: 'industry',
    categoryLabel: 'Industry · Construction & Infrastructure',
    badge: 'Design 17',
    description: 'High-end dark graphite and champagne-gold corporate profile with dual contacts, engineering metrics, services, and project showcase.',
    theme: {
      baseMode: 'dark',
      primaryColor: '#ffe0b5',
      backgroundColor: '#1f1e1c',
      textColor: '#f3ede2',
      accentColor: '#a08d73',
      fontFamily: 'Plus Jakarta Sans',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
    },
    layoutType: 'industry-special',
    industryModule: 'construction' as any,
    supportedSections: ['raftcon-header', 'contact-duo', 'actions-grid', 'about-raftcon', 'metrics-grid', 'services-pills', 'projects-list', 'safety-mission', 'cta-brochure'],
    ctaStyle: {
      primaryText: 'Save Contact',
      primaryStyle: 'gold-solid-pill',
      secondaryText: 'View Brochure',
      secondaryStyle: 'gold-outline-pill'
    },
    wireframe: {
      bg: '#1f1e1c',
      accent: '#ffe0b5',
      text: '#f3ede2',
      style: 'wf-raftcon-luxury'
    }
  },

  'atg-study-abroad': {
    id: 'atg-study-abroad',
    name: 'ATG Study Abroad',
    category: 'industry',
    categoryLabel: 'Industry · Study Abroad',
    badge: 'Design 18',
    description: 'International study consultancy card with destinations directory, test prep coaching classes, and guide downloads.',
    theme: {
      baseMode: 'light',
      primaryColor: '#82be00',
      backgroundColor: '#f6f7f3',
      textColor: '#111827',
      accentColor: '#161a16',
      fontFamily: 'Playfair Display',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap'
    },
    layoutType: 'industry-special',
    industryModule: 'study-abroad' as any,
    supportedSections: ['atg-header', 'metrics-bar', 'cta-buttons', 'destinations', 'test-prep', 'free-guides', 'about-atg', 'contact-list', 'social-row'],
    ctaStyle: {
      primaryText: 'Find out which country suits you',
      primaryStyle: 'lime-solid',
      secondaryText: 'Chat on WhatsApp for instant guidance',
      secondaryStyle: 'dark-solid'
    },
    wireframe: {
      bg: '#f6f7f3',
      accent: '#82be00',
      text: '#111827',
      style: 'wf-atg-study-abroad'
    }
  },

  'spice-route': {
    id: 'spice-route',
    name: 'Spice Route Restaurant',
    category: 'industry',
    categoryLabel: 'Industry · Restaurant',
    badge: 'Design 19',
    description: 'Warm espresso and terracotta family restaurant identity featuring chef signatures, dining amenities, operating hours, and guest reviews.',
    theme: {
      baseMode: 'light',
      primaryColor: '#c04c24',
      backgroundColor: '#eae3d7',
      textColor: '#1f1915',
      accentColor: '#231815',
      fontFamily: 'Playfair Display',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap'
    },
    layoutType: 'industry-special',
    industryModule: 'restaurant' as any,
    supportedSections: ['restaurant-header', 'action-grid-2x2', 'chef-signatures', 'dining-options', 'opening-hours', 'guest-reviews', 'contact-list', 'social-row'],
    ctaStyle: {
      primaryText: 'View menu',
      primaryStyle: 'terracotta-solid',
      secondaryText: 'Book a table',
      secondaryStyle: 'white-bordered'
    },
    wireframe: {
      bg: '#eae3d7',
      accent: '#c04c24',
      text: '#1f1915',
      style: 'wf-spice-route'
    }
  },

  'interior-luxury': {
    id: 'interior-luxury',
    name: 'Interior Luxury',
    category: 'industry',
    categoryLabel: 'Industry Specials',
    badge: 'Design 17',
    description: 'High-end interior architecture & styling profile with warm espresso, ivory and brushed brass palette, project showcase, and process timeline.',
    theme: {
      baseMode: 'light',
      primaryColor: '#c29a67',
      backgroundColor: '#fbf9f5',
      textColor: '#1a1614',
      accentColor: '#9b7647',
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      fontUrl: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap'
    },
    layoutType: 'industry-special',
    supportedSections: ['hero', 'stats', 'actions', 'marquee', 'philosophy', 'services', 'film', 'portfolio', 'process', 'materials', 'quote', 'faq', 'contact'],
    ctaStyle: {
      primaryText: 'Book Consultation',
      primaryStyle: 'btn-luxury-brass',
      secondaryText: 'Save Contact',
      secondaryStyle: 'btn-luxury-outline'
    },
    wireframe: {
      bg: '#fbf9f5',
      accent: '#c29a67',
      text: '#1a1614',
      style: 'wf-interior-luxury'
    }
  },

  'mahadev-spa': {
    id: 'mahadev-spa',
    name: 'Mahadev Spa',
    category: 'industry',
    categoryLabel: 'Industry Specials',
    badge: 'Design 20',
    description: 'Calm, women-only massage & spa profile with real-time status, treatment booking, and directions.',
    theme: {
      baseMode: 'light',
      primaryColor: '#3f5143',
      backgroundColor: '#f6efe6',
      textColor: '#2f3a2f',
      accentColor: '#b9825f',
      fontFamily: 'Cormorant Garamond',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Inter:wght@400;500;600&display=swap'
    },
    layoutType: 'industry-special',
    supportedSections: ['hero-badge', 'status-indicator', 'action-grid', 'marquee-ticker', 'promise-banner', 'services-list', 'gallery-grid', 'how-it-works', 'feature-trio', 'opening-hours', 'location-card', 'qr-share', 'floating-booking-bar', 'booking-bottom-sheet'],
    industryModule: 'healthcare',
    ctaStyle: {
      primaryText: 'Book Appointment',
      primaryStyle: 'rounded-pill-deep',
      secondaryText: 'Call',
      secondaryStyle: 'rounded-pill-outline'
    },
    wireframe: {
      bg: '#f6efe6',
      accent: '#3f5143',
      text: '#2f3a2f',
      style: 'wf-mahadev-spa'
    }
  },

  'ambros-flagship': {
    id: 'ambros-flagship',
    name: 'Ambros Flagship',
    category: 'business',
    categoryLabel: 'Brand Showcase',
    badge: 'Flagship',
    description: 'Crafted with Purpose — mobile-first high-impact studio identity with 3D metal card, process timeline, and 3-step booking bottom sheet.',
    theme: {
      baseMode: 'light',
      primaryColor: '#0c7c59',
      backgroundColor: '#ffffff',
      textColor: '#0a0a0a',
      accentColor: '#19b583',
      fontFamily: 'Sora',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;800&family=Inter:wght@400;500;600&display=swap'
    },
    layoutType: 'business-hub',
    supportedSections: ['hero-animated', 'action-grid', 'marquee-ticker', 'services-dark', 'metal-nfc-card', 'process-timeline', 'cta-lead', 'floating-dock', 'booking-modal', 'toast-notification'],
    ctaStyle: {
      primaryText: 'Book a Demo',
      primaryStyle: 'rounded-dock',
      secondaryText: 'Share',
      secondaryStyle: 'rounded-dock-outline'
    },
    wireframe: {
      bg: '#ffffff',
      accent: '#0c7c59',
      text: '#0a0a0a',
      style: 'wf-ambros-flagship'
    }
  },

  'mira-auto-garage': {
    id: 'mira-auto-garage',
    name: 'Mira Auto Garage',
    category: 'industry',
    categoryLabel: 'Industry Specials',
    badge: 'Design 21',
    description: 'Atul Shakti vehicle service & spare parts digital profile with WhatsApp enquiry sheet, Hindi/English repair menu, and quick actions.',
    theme: {
      baseMode: 'dark',
      primaryColor: '#f58220',
      backgroundColor: '#071633',
      textColor: '#f3f6ff',
      accentColor: '#17a257',
      fontFamily: 'Barlow Condensed',
      fontUrl: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Hind:wght@400;500;600&display=swap'
    },
    layoutType: 'industry-special',
    supportedSections: ['hero-animated', 'stats-strip', 'action-grid', 'service-tiles', 'spare-parts-list', 'repairs-list', 'promises-strip', 'location-card', 'contact-list', 'enquiry-modal', 'floating-bar', 'toast-notification'],
    ctaStyle: {
      primaryText: 'Call Now',
      primaryStyle: 'rounded-pill-orange',
      secondaryText: 'WhatsApp',
      secondaryStyle: 'rounded-pill-green'
    },
    wireframe: {
      bg: '#071633',
      accent: '#f58220',
      text: '#f3f6ff',
      style: 'wf-mira-auto-garage'
    }
  }
};

/**
 * Normalizes any design identifier or display name to canonical design definition.
 * Falls back to 'mint-haven' for legacy / unknown designs.
 */
export function resolveCardDesign(rawNameOrId?: string | null): CardDesignDefinition {
  if (!rawNameOrId || typeof rawNameOrId !== 'string') {
    return CARD_DESIGNS['mint-haven'];
  }

  const clean = rawNameOrId.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  // Exact ID match
  if (CARD_DESIGNS[clean]) {
    return CARD_DESIGNS[clean];
  }

  // Name match
  const matchByName = Object.values(CARD_DESIGNS).find(
    d => d.name.toLowerCase() === rawNameOrId.trim().toLowerCase()
  );
  if (matchByName) {
    return matchByName;
  }

  // Legacy aliases & industry shortcuts
  if (clean === 'mahadev' || clean === 'mahadev-spa' || clean === 'mahadevspa' || clean === 'mahadev-spa-centre' || clean.includes('mahadev')) {
    return CARD_DESIGNS['mahadev-spa'];
  }
  if (clean === 'mira' || clean === 'mira-auto' || clean === 'mira-auto-garage' || clean === 'miraautogarage' || clean === 'design-21' || clean.includes('mira-auto')) {
    return CARD_DESIGNS['mira-auto-garage'];
  }
  if (clean === 'ambros-flagship' || clean === 'ambros-crafted' || clean === 'ambros-purpose' || clean === 'flagship' || clean === 'crafted-with-purpose') {
    return CARD_DESIGNS['ambros-flagship'];
  }
  if (clean === 'interior' || clean === 'interior-luxury' || clean === 'maison-aurelle' || clean === 'maisonaurelle') {
    return CARD_DESIGNS['interior-luxury'];
  }
  if (clean === 'raftcon' || clean === 'raftcon-luxury' || clean === 'raftcon-construction') return CARD_DESIGNS['raftcon-luxury'];
  if (clean === 'atg' || clean === 'atg-study-abroad' || clean === 'atgstudyabroad' || clean === 'atg-study' || clean === 'study-abroad') return CARD_DESIGNS['atg-study-abroad'];
  if (clean === 'spice-route' || clean === 'spiceroute' || clean === 'spice-route-restaurant' || clean === 'spicerouterestaurant' || clean === 'restaurant') return CARD_DESIGNS['spice-route'];
  if (clean === 'design-1' || clean === 'mint') return CARD_DESIGNS['mint-haven'];
  if (clean === 'design-2' || clean === 'evergreen') return CARD_DESIGNS['evergreen'];
  if (clean === 'roast' || clean === 'roast-co') return CARD_DESIGNS['roast-and-co'];

  return CARD_DESIGNS['mint-haven'];
}

/**
 * Returns list of designs grouped by category for visual galleries
 */
export function getDesignsByCategory(): Record<CardCategory, CardDesignDefinition[]> {
  const grouped: Record<CardCategory, CardDesignDefinition[]> = {
    personal: [],
    business: [],
    industry: []
  };

  Object.values(CARD_DESIGNS).forEach(design => {
    grouped[design.category].push(design);
  });

  return grouped;
}

/**
 * Single Authoritative Ambros Studio Customer Payload
 * Verified from canonical studio assets (contact.html, app/contact/page.tsx, components/DigitalCard.tsx, and migrations)
 */
export const AUTHORITATIVE_AMBROS_CUSTOMER = {
  fullName: "Ambros Studio",
  designation: "Creative & Digital Team",
  company: "Ambros Studio",
  description: "Bespoke websites, high-impact digital campaigns, and luxury contactless NFC business cards crafted with purpose.",
  phone: "+91 91577 78915",
  whatsapp: "919157778915",
  email: "ambrosstudioltd@gmail.com",
  website: "https://ambrosstudio.com",
  address: "3rd Floor, VIP Gallaria, 214, near Zen Hospital, Althan, Surat, Gujarat 395017",
  socialInstagram: "https://www.instagram.com/ambros.studio",
  socialLinkedIn: "https://linkedin.com/company/ambrosstudio",
  cardDesign: "ambros-flagship",
  profileSlug: "ambros-studio",
  avatarUrl: "/assets/ambros-crafted-hero.jpg",
  is_active: true,
  customSettings: {
    appearance: {
      primaryColor: "#10b981",
      backgroundColor: "#faf6ee",
      textColor: "#1e293b",
      fontFamily: "Plus Jakarta Sans"
    },
    links: [
      { id: "1", type: "phone", label: "Call Studio", value: "+91 91577 78915", enabled: true, order: 0 },
      { id: "2", type: "whatsapp", label: "Chat on WhatsApp", value: "919157778915", enabled: true, order: 1 },
      { id: "3", type: "email", label: "Email Team", value: "ambrosstudioltd@gmail.com", enabled: true, order: 2 },
      { id: "4", type: "website", label: "Visit Website", value: "https://ambrosstudio.com", enabled: true, order: 3 },
      { id: "5", type: "instagram", label: "Instagram", value: "https://www.instagram.com/ambros.studio", enabled: true, order: 4 },
      { id: "6", type: "linkedin", label: "LinkedIn", value: "https://linkedin.com/company/ambrosstudio", enabled: true, order: 5 }
    ]
  }
};

/**
 * 16 Canonical Design-Specific Fictional Demo Profiles
 * Provides coherent, industry-appropriate showroom demo content without presenting
 * invented credentials as verified real-world facts.
 */
export const CANONICAL_DEMO_PROFILES: Record<string, any> = {
  'mint-haven': {
    fullName: "Maya Patel",
    designation: "Holistic Wellness & Brand Consultant",
    company: "Solstice Living Studio",
    description: "Guiding mindful brands and conscious founders through holistic design, wellness workshops, and visual identity.",
    phone: "+91 98200 12345",
    whatsapp: "919820012345",
    email: "maya@solsticeliving.demo",
    website: "https://solsticeliving.demo",
    address: "Demo Studio, Althan, Surat",
    socialInstagram: "https://instagram.com/maya.wellness",
    socialLinkedIn: "https://linkedin.com/in/mayapatel-demo",
    cardDesign: "mint-haven",
    profileSlug: "demo-mint-haven",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#10b981", backgroundColor: "#faf6ee", textColor: "#1e293b", fontFamily: "Inter" },
      links: [
        { id: "1", type: "phone", label: "Call Maya", value: "+91 98200 12345", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "Chat on WhatsApp", value: "919820012345", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Email Maya", value: "maya@solsticeliving.demo", enabled: true, order: 2 },
        { id: "4", type: "website", label: "Explore Studio", value: "https://solsticeliving.demo", enabled: true, order: 3 }
      ]
    }
  },

  'evergreen': {
    fullName: "Vikram Nair",
    designation: "Principal Sustainable Architect",
    company: "Terraform Ecology Works",
    description: "Pioneering low-carbon residential architecture, passive solar design, and native biophilic environments.",
    phone: "+91 98200 23456",
    whatsapp: "919820023456",
    email: "vikram@terraform.demo",
    website: "https://terraform.demo",
    address: "Demo Eco Hub, Pune",
    socialInstagram: "https://instagram.com/terraform.design",
    socialLinkedIn: "https://linkedin.com/in/vikramnair-demo",
    cardDesign: "evergreen",
    profileSlug: "demo-evergreen",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#1b3a2f", backgroundColor: "#ffffff", textColor: "#111827", fontFamily: "Plus Jakarta Sans" },
      links: [
        { id: "1", type: "phone", label: "Direct Call", value: "+91 98200 23456", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "WhatsApp Desk", value: "919820023456", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Project Inquiry", value: "vikram@terraform.demo", enabled: true, order: 2 },
        { id: "4", type: "website", label: "Architecture Portfolio", value: "https://terraform.demo", enabled: true, order: 3 }
      ]
    }
  },

  'noir-gold': {
    fullName: "Alexander Sterling",
    designation: "Founder & CEO",
    company: "Your Business",
    description: "I help clients grow with simple, reliable service. Save my details to your phone or reach me in one tap.",
    phone: "+91 98765 43210",
    whatsapp: "919876543210",
    email: "hello@yourbusiness.com",
    website: "https://www.yourbusiness.com",
    address: "Your Office, 4th Floor, Your Road, Your City 395001",
    socialLinkedIn: "https://linkedin.com",
    socialInstagram: "https://instagram.com",
    cardDesign: "noir-gold",
    profileSlug: "demo-noir-gold",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#d9b062", backgroundColor: "#0b0d12", textColor: "#f2ede2", fontFamily: "Libre Baskerville" },
      industry: {
        type: "personal",
        data: {
          status: "Available today, 10 am to 6 pm",
          stats: [
            { num: "12+", label: "Years" },
            { num: "340", label: "Clients" },
            { num: "4.9", label: "Rating" }
          ],
          services: [
            { name: "Business consulting", sub: "1:1 sessions" },
            { name: "Growth strategy", sub: "Quarterly plans" },
            { name: "Team workshops", sub: "Half or full day" },
            { name: "Ongoing advisory", sub: "Monthly retainer" }
          ],
          reviews: [
            { quote: "Clear advice, no jargon. Our revenue grew within two quarters.", author: "Client Name, Company" },
            { quote: "Always reachable and always prepared. A rare combination.", author: "Client Name, Company" },
            { quote: "Our team finally has a plan everyone understands.", author: "Client Name, Company" }
          ]
        }
      },
      links: [
        { id: "1", type: "email", label: "Email", value: "hello@yourbusiness.com", enabled: true, order: 0 },
        { id: "2", type: "phone", label: "Call", value: "+91 98765 43210", enabled: true, order: 1 },
        { id: "3", type: "whatsapp", label: "WhatsApp", value: "919876543210", enabled: true, order: 2 },
        { id: "4", type: "website", label: "Website", value: "https://www.yourbusiness.com", enabled: true, order: 3 }
      ]
    }
  },

  'emerald-ivory': {
    fullName: "Rohan Singhania",
    designation: "Executive Strategist & Board Advisor",
    company: "Singhania Corporate Advisory",
    description: "Facilitating corporate transformations, ESG governance frameworks, and high-stakes executive alignment.",
    phone: "+91 98200 45678",
    whatsapp: "919820045678",
    email: "rohan@singhania.demo",
    website: "https://singhania.demo",
    socialInstagram: "https://instagram.com/singhania.advisory",
    socialLinkedIn: "https://linkedin.com/in/rohansinghania-demo",
    cardDesign: "emerald-ivory",
    profileSlug: "demo-emerald-ivory",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#0f382c", backgroundColor: "#faf7f2", textColor: "#15241f", fontFamily: "Plus Jakarta Sans" },
      industry: {
        type: "general",
        data: {
          stats: [
            { num: "15+", label: "Yrs Advisory" },
            { num: "40+", label: "Corporate Boards" },
            { num: "98%", label: "Retention" }
          ]
        }
      },
      links: [
        { id: "1", type: "phone", label: "Call Consultant", value: "+91 98200 45678", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "WhatsApp Me", value: "919820045678", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Executive Inquiry", value: "rohan@singhania.demo", enabled: true, order: 2 },
        { id: "4", type: "website", label: "Advisory Dossier", value: "https://singhania.demo", enabled: true, order: 3 }
      ]
    }
  },

  'neon-pulse': {
    fullName: "Kai Vance",
    designation: "Lead Creative Technologist & Sound Designer",
    company: "PulseLab Interactive",
    description: "Blending generative audio, interactive 3D web environments, and cybernetic brand experiences.",
    phone: "+91 98200 56789",
    whatsapp: "919820056789",
    email: "kai@pulselab.demo",
    website: "https://pulselab.demo",
    socialInstagram: "https://instagram.com/pulselab.demo",
    socialLinkedIn: "https://linkedin.com/in/kaivance-demo",
    cardDesign: "neon-pulse",
    profileSlug: "demo-neon-pulse",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#8b5cf6", backgroundColor: "#0a0b16", textColor: "#f1f5f9", fontFamily: "Plus Jakarta Sans" },
      industry: {
        type: "general",
        data: {
          stats: [
            { num: "120+", label: "Shipped Builds" },
            { num: "14", label: "Design Awards" },
            { num: "Global", label: "Clients" }
          ]
        }
      },
      links: [
        { id: "1", type: "phone", label: "Direct Call", value: "+91 98200 56789", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "Chat on WhatsApp", value: "919820056789", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Collaborate", value: "kai@pulselab.demo", enabled: true, order: 2 },
        { id: "4", type: "website", label: "Interactive Portfolio", value: "https://pulselab.demo", enabled: true, order: 3 }
      ]
    }
  },

  'mono-studio': {
    fullName: "Marcus Chen",
    designation: "Architectural Photographer & Visual Artist",
    company: "Studio Monochrome",
    description: "Documenting spatial geometry, brutalist structures, and modern minimalist interiors on medium format film.",
    phone: "+91 98200 67890",
    whatsapp: "919820067890",
    email: "marcus@monostudio.demo",
    website: "https://monostudio.demo",
    socialInstagram: "https://instagram.com/chen.visuals",
    socialLinkedIn: "https://linkedin.com/in/marcuschen-demo",
    cardDesign: "mono-studio",
    profileSlug: "demo-mono-studio",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#171717", backgroundColor: "#ffffff", textColor: "#0a0a0a", fontFamily: "Plus Jakarta Sans" },
      industry: {
        type: "general",
        data: {
          stats: [
            { num: "8", label: "Solo Shows" },
            { num: "240+", label: "Features" },
            { num: "Global", label: "Galleries" }
          ]
        }
      },
      links: [
        { id: "1", type: "phone", label: "Call Studio", value: "+91 98200 67890", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "WhatsApp Inquiries", value: "919820067890", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Print & Commission", value: "marcus@monostudio.demo", enabled: true, order: 2 },
        { id: "4", type: "website", label: "Selected Works", value: "https://monostudio.demo", enabled: true, order: 3 }
      ]
    }
  },

  'classic-navy': {
    fullName: "Apex Wealth Partners",
    designation: "Private Wealth & Trust Management",
    company: "Apex Wealth Partners",
    description: "Bespoke wealth structuring, trust administration, and private capital protection for generational enterprises.",
    phone: "+91 98200 70001",
    whatsapp: "919820070001",
    email: "contact@apexwealth.demo",
    website: "https://apexwealth.demo",
    address: "Nariman Point, Financial District, Mumbai",
    socialInstagram: "https://instagram.com/apexwealth.demo",
    socialLinkedIn: "https://linkedin.com/company/apexwealth-demo",
    cardDesign: "classic-navy",
    profileSlug: "demo-classic-navy",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#c5a880", backgroundColor: "#0c1427", textColor: "#f8fafc", fontFamily: "Plus Jakarta Sans" },
      industry: {
        type: "business",
        data: {
          services: [
            { name: "Trust Structuring", subtitle: "Generational" },
            { name: "Private Equity", subtitle: "Direct Deals" },
            { name: "Tax Governance", subtitle: "Compliance" },
            { name: "Estate Planning", subtitle: "Bespoke" },
            { name: "Family Office", subtitle: "Full Suite" },
            { name: "Liquidity Advisory", subtitle: "Capital" }
          ],
          hours: [
            { days: "Monday – Friday", hours: "9:00 am – 6:00 pm" },
            { days: "Saturday – Sunday", hours: "By Appointment Only" }
          ]
        }
      },
      links: [
        { id: "1", type: "phone", label: "Call Reception", value: "+91 98200 70001", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "WhatsApp Desk", value: "919820070001", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Private Email", value: "contact@apexwealth.demo", enabled: true, order: 2 },
        { id: "4", type: "website", label: "Institutional Portal", value: "https://apexwealth.demo", enabled: true, order: 3 },
        { id: "5", type: "maps", label: "Mumbai Offices", value: "Nariman Point, Mumbai", enabled: true, order: 4 }
      ]
    }
  },

  'fresh-mint': {
    fullName: "Verve Digital Studio",
    designation: "Growth Marketing & Product Engineering",
    company: "Verve Digital Studio",
    description: "Performance acquisition, high-converting web apps, and data-driven customer acquisition for scaling SaaS teams.",
    phone: "+91 98200 80002",
    whatsapp: "919820080002",
    email: "hello@vervedigital.demo",
    website: "https://vervedigital.demo",
    address: "Tech Hub, Althan Corridor, Surat",
    socialInstagram: "https://instagram.com/vervedigital.demo",
    socialLinkedIn: "https://linkedin.com/company/vervedigital-demo",
    cardDesign: "fresh-mint",
    profileSlug: "demo-fresh-mint",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#059669", backgroundColor: "#f0fdf4", textColor: "#064e3b", fontFamily: "Plus Jakarta Sans" },
      industry: {
        type: "business",
        data: {
          services: [
            { name: "Full-Funnel Growth", subtitle: "Acquisition" },
            { name: "Product UI/UX", subtitle: "Design Systems" },
            { name: "Next.js Apps", subtitle: "Fast Builds" },
            { name: "SEO Architecture", subtitle: "Organic" },
            { name: "Lifecycle Flows", subtitle: "Retention" },
            { name: "Analytics Setup", subtitle: "Clean Data" }
          ],
          hours: [
            { days: "Monday – Friday", hours: "9:30 am – 6:30 pm" },
            { days: "Saturday", hours: "10:00 am – 2:00 pm" }
          ]
        }
      },
      links: [
        { id: "1", type: "phone", label: "Call Agency", value: "+91 98200 80002", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "Chat on WhatsApp", value: "919820080002", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Project Briefs", value: "hello@vervedigital.demo", enabled: true, order: 2 },
        { id: "4", type: "website", label: "Case Studies", value: "https://vervedigital.demo", enabled: true, order: 3 }
      ]
    }
  },

  'bold-pop': {
    fullName: "KINETIC Brand Lab",
    designation: "Brand Identity & Packaging Studio",
    company: "KINETIC Brand Lab",
    description: "High-voltage packaging, rebellious visual systems, and unforgettable consumer product identities.",
    phone: "+91 98200 90003",
    whatsapp: "919820090003",
    email: "studio@kineticlab.demo",
    website: "https://kineticlab.demo",
    address: "Design District, Lower Parel, Mumbai",
    socialInstagram: "https://instagram.com/kineticlab.demo",
    socialLinkedIn: "https://linkedin.com/company/kineticlab-demo",
    cardDesign: "bold-pop",
    profileSlug: "demo-bold-pop",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#ea580c", backgroundColor: "#fff7ed", textColor: "#7c2d12", fontFamily: "Plus Jakarta Sans" },
      industry: {
        type: "business",
        data: {
          services: [
            { name: "Brand Identity", subtitle: "Visual Systems" },
            { name: "CPG Packaging", subtitle: "Shelf Impact" },
            { name: "Retail Activation", subtitle: "Pop-ups" },
            { name: "3D Prototyping", subtitle: "Renderings" },
            { name: "Creative Direction", subtitle: "Campaigns" },
            { name: "Custom Fonts", subtitle: "Typography" }
          ],
          hours: [
            { days: "Monday – Friday", hours: "10:00 am – 7:00 pm" },
            { days: "Saturday", hours: "Creative Sprints" }
          ]
        }
      },
      links: [
        { id: "1", type: "phone", label: "Call Studio", value: "+91 98200 90003", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "WhatsApp Us", value: "919820090003", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Studio Deck", value: "studio@kineticlab.demo", enabled: true, order: 2 },
        { id: "4", type: "website", label: "Our Portfolio", value: "https://kineticlab.demo", enabled: true, order: 3 }
      ]
    }
  },

  'bento-grid': {
    fullName: "Polymath Systems",
    designation: "Digital Product Engineering & UX Studio",
    company: "Polymath Systems",
    description: "End-to-end digital craft: from modular design systems and cloud architectures to micro-interactions.",
    phone: "+91 98200 10004",
    whatsapp: "919820010004",
    email: "team@polymathsystems.demo",
    website: "https://polymathsystems.demo",
    socialInstagram: "https://instagram.com/polymathsystems.demo",
    socialLinkedIn: "https://linkedin.com/company/polymathsystems-demo",
    cardDesign: "bento-grid",
    profileSlug: "demo-bento-grid",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#4f46e5", backgroundColor: "#f8fafc", textColor: "#0f172a", fontFamily: "Plus Jakarta Sans" },
      industry: {
        type: "business",
        data: {
          services: [
            { name: "Design Systems", subtitle: "Figma to Code" },
            { name: "Cloud Native Apps", subtitle: "Scalable" },
            { name: "Mobile Native", subtitle: "iOS & Android" },
            { name: "AI Pipelines", subtitle: "Intelligent" },
            { name: "Micro-Interactions", subtitle: "Tactile" },
            { name: "Performance Audits", subtitle: "Fast CWV" }
          ]
        }
      },
      links: [
        { id: "1", type: "phone", label: "Direct Call", value: "+91 98200 10004", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "Chat on WhatsApp", value: "919820010004", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Email Engineering", value: "team@polymathsystems.demo", enabled: true, order: 2 },
        { id: "4", type: "website", label: "Polymath Lab", value: "https://polymathsystems.demo", enabled: true, order: 3 }
      ]
    }
  },

  'glass-aurora': {
    fullName: "Aether Dynamics",
    designation: "Next-Gen Financial Technology",
    company: "Aether Dynamics",
    description: "Institutional digital asset infrastructure, zero-knowledge verification systems, and smart treasury protocols.",
    phone: "+91 98200 20005",
    whatsapp: "919820020005",
    email: "desk@aetherdynamics.demo",
    website: "https://aetherdynamics.demo",
    address: "Global FinTech Hub, Mumbai",
    socialInstagram: "https://instagram.com/aetherdynamics.demo",
    socialLinkedIn: "https://linkedin.com/company/aetherdynamics-demo",
    cardDesign: "glass-aurora",
    profileSlug: "demo-glass-aurora",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#38bdf8", backgroundColor: "#080c18", textColor: "#f8fafc", fontFamily: "Plus Jakarta Sans" },
      industry: {
        type: "business",
        data: {
          services: [
            { name: "Treasury Protocols", subtitle: "Automated" },
            { name: "ZK Audits", subtitle: "Provable" },
            { name: "API Gateways", subtitle: "Low Latency" },
            { name: "Custody Systems", subtitle: "Multi-Sig" },
            { name: "Settlement Desk", subtitle: "Instant" },
            { name: "Liquidity Routing", subtitle: "Optimized" }
          ],
          hours: [
            { days: "Global Trading Desk", hours: "24 / 7 Operations" },
            { days: "Client Advisory Desk", hours: "Mon – Fri: 9:00 am – 6:00 pm" }
          ]
        }
      },
      links: [
        { id: "1", type: "phone", label: "Trading Desk", value: "+91 98200 20005", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "WhatsApp Desk", value: "919820020005", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Institutional Inquiries", value: "desk@aetherdynamics.demo", enabled: true, order: 2 },
        { id: "4", type: "website", label: "Protocol Specs", value: "https://aetherdynamics.demo", enabled: true, order: 3 }
      ]
    }
  },

  'luxe-foil': {
    fullName: "Aurum & Co. Private Jewellers",
    designation: "High Jewellery & Bespoke Gemstones",
    company: "Aurum & Co.",
    description: "Handcrafted high jewellery, rare certified gemstones, and private atelier appointments by invitation.",
    phone: "+91 98200 30006",
    whatsapp: "919820030006",
    email: "concierge@aurumjewellers.demo",
    website: "https://aurumjewellers.demo",
    address: "Diamond District, Surat",
    socialInstagram: "https://instagram.com/aurumjewellers.demo",
    socialLinkedIn: "https://linkedin.com/company/aurumjewellers-demo",
    cardDesign: "luxe-foil",
    profileSlug: "demo-luxe-foil",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#d4af37", backgroundColor: "#0d0c0a", textColor: "#fdf8ee", fontFamily: "Plus Jakarta Sans" },
      industry: {
        type: "business",
        data: {
          services: [
            { name: "Bespoke Commissions", subtitle: "Haute Joaillerie" },
            { name: "Rare Gemstones", subtitle: "Sourced Direct" },
            { name: "Heirloom Redesign", subtitle: "Atelier Crafted" },
            { name: "Private Vault", subtitle: "By Appointment" },
            { name: "Diamond Advisory", subtitle: "Certified" },
            { name: "Valuation", subtitle: "Insurance" }
          ],
          hours: [
            { days: "Tuesday – Saturday", hours: "11:00 am – 7:00 pm" },
            { days: "Private Viewings", hours: "By Invitation Only" }
          ]
        }
      },
      links: [
        { id: "1", type: "phone", label: "Private Concierge", value: "+91 98200 30006", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "WhatsApp Atelier", value: "919820030006", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Private Appointment", value: "concierge@aurumjewellers.demo", enabled: true, order: 2 },
        { id: "4", type: "website", label: "High Jewellery Salon", value: "https://aurumjewellers.demo", enabled: true, order: 3 }
      ]
    }
  },

  'skyline': {
    fullName: "Aarav Sharma",
    designation: "Senior Property Consultant & Luxury Realtor",
    company: "Skyline Realty & Advisory",
    description: "Advising buyers and investors on prime residential penthouses, sea-facing villas, and high-yield commercial assets across South Mumbai & Pune.",
    phone: "+91 98200 78901",
    whatsapp: "919820078901",
    email: "aarav@skylinerealty.demo",
    website: "https://skylinerealty.demo",
    address: "Level 14, Platina Tower, BKC, Mumbai",
    socialInstagram: "https://instagram.com/aarav.realty",
    socialLinkedIn: "https://linkedin.com/in/aaravsharma-realty",
    cardDesign: "skyline",
    profileSlug: "demo-skyline",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#2563eb", backgroundColor: "#090d16", textColor: "#f8fafc", fontFamily: "Plus Jakarta Sans" },
      industry: {
        type: "real-estate",
        data: {
          badges: ["Demo RERA · Sample Profile", "English · Hindi · Gujarati", "Bandra · Worli · Althan"],
          stats: [
            { num: "140+", label: "Homes Sold" },
            { num: "₹320Cr", label: "Closed Value" },
            { num: "9+ Yrs", label: "Experience" }
          ],
          listings: [
            { tag: "Sample Exclusive", price: "₹3.40 Cr", title: "3 BHK Sea-View Residence", location: "Bandra West, Mumbai · 1,650 sq ft", pills: ["Sea view", "2 parking", "Ready to move"] },
            { tag: "Sample New Launch", price: "₹1.85 Cr", title: "2 BHK Garden Penthouse", location: "VIP Road Corridor, Surat · 1,220 sq ft", pills: ["Clubhouse", "Pool", "Sample RERA"] },
            { tag: "Sample Lease", price: "₹65,000 / mo", title: "3 BHK High-Floor Suite", location: "Worli Sea Face, Mumbai · 1,500 sq ft", pills: ["Furnished", "Serviced", "Immediate"] }
          ]
        }
      },
      links: [
        { id: "1", type: "phone", label: "Call Consultant", value: "+91 98200 78901", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "WhatsApp Listings", value: "919820078901", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Property Inquiry", value: "aarav@skylinerealty.demo", enabled: true, order: 2 },
        { id: "4", type: "website", label: "View Available Units", value: "https://skylinerealty.demo", enabled: true, order: 3 },
        { id: "5", type: "maps", label: "BKC Advisory Office", value: "Level 14, Platina Tower, BKC, Mumbai", enabled: true, order: 4 }
      ]
    }
  },

  'atelier': {
    fullName: "Elena Rostova",
    designation: "Haute Couture Designer & Creative Director",
    company: "Maison Elena Atelier",
    description: "Bespoke bridal wear, hand-draped silhouettes, and contemporary pret collections crafted for runway and editorial appearances.",
    phone: "+91 98200 89012",
    whatsapp: "919820089012",
    email: "studio@maisonelena.demo",
    website: "https://maisonelena.demo",
    address: "Colaba Atelier District, Mumbai",
    socialInstagram: "https://instagram.com/maisonelena.couture",
    socialLinkedIn: "https://linkedin.com/in/elenarostova-demo",
    cardDesign: "atelier",
    profileSlug: "demo-atelier",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#e0533c", backgroundColor: "#faf7f2", textColor: "#1a1a1a", fontFamily: "Playfair Display" },
      industry: {
        type: "fashion",
        data: {
          services: [
            { name: "Bespoke Couture", subtitle: "Handcrafted embroidery" },
            { name: "Bridal Trousseau", subtitle: "Full fitting suite" },
            { name: "Red Carpet Styling", subtitle: "1:1 Consultations" },
            { name: "Runway Edit", subtitle: "Limited capsule" }
          ]
        }
      },
      links: [
        { id: "1", type: "phone", label: "Call Studio", value: "+91 98200 89012", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "Book Fitting on WhatsApp", value: "919820089012", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Atelier Desk", value: "studio@maisonelena.demo", enabled: true, order: 2 },
        { id: "4", type: "website", label: "Lookbook & Catalog", value: "https://maisonelena.demo", enabled: true, order: 3 }
      ]
    }
  },

  'care-plus': {
    fullName: "Dr. Ananya Mehta",
    designation: "Consultant Dermatologist & Aesthetic Physician",
    company: "Care Plus Aesthetics & Skin Clinic",
    description: "Evidence-based clinical dermatology, laser aesthetics, and tailored restorative skin and hair care protocols.",
    phone: "+91 98200 90123",
    whatsapp: "919820090123",
    email: "consult@careplusclinic.demo",
    website: "https://careplusclinic.demo",
    address: "Althan Medical Enclave, Surat",
    socialInstagram: "https://instagram.com/drananyamehta.skin",
    socialLinkedIn: "https://linkedin.com/in/drananyamehta-demo",
    cardDesign: "care-plus",
    profileSlug: "demo-care-plus",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#0284c7", backgroundColor: "#f8fafc", textColor: "#0f172a", fontFamily: "Plus Jakarta Sans" },
      industry: {
        type: "healthcare",
        data: {
          nextSlot: "Sample Slot: Today, 4:30 PM (Demo)",
          timings: "Mon – Sat: 10:00 am – 7:30 pm (Sample Schedule)",
          treatments: [
            "Clinical Dermatology",
            "Laser Resurfacing",
            "Hair Restoration",
            "Anti-Pigmentation",
            "Acne Protocol",
            "Barrier Repair"
          ]
        }
      },
      links: [
        { id: "1", type: "phone", label: "Call Clinic Desk", value: "+91 98200 90123", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "Book Consultation", value: "919820090123", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Clinical Appointments", value: "consult@careplusclinic.demo", enabled: true, order: 2 },
        { id: "4", type: "website", label: "Clinic Specialties", value: "https://careplusclinic.demo", enabled: true, order: 3 },
        { id: "5", type: "maps", label: "Directions to Clinic", value: "Althan Medical Enclave, Surat", enabled: true, order: 4 }
      ]
    }
  },

  'roast-and-co': {
    fullName: "Roast & Co.",
    designation: "Artisan Coffee Roasters & Micro-Bakery",
    company: "Roast & Co. Coffee Lab",
    description: "Small-batch single-origin coffees, precision manual brews, and sourdough bakes served in an industrial sunlit brew bar.",
    phone: "+91 98200 01234",
    whatsapp: "919820001234",
    email: "hello@roastandco.demo",
    website: "https://roastandco.demo",
    address: "VIP Gallaria Corridor, Althan, Surat",
    socialInstagram: "https://instagram.com/roastandco.lab",
    socialLinkedIn: "https://linkedin.com/company/roastandco-demo",
    cardDesign: "roast-and-co",
    profileSlug: "demo-roast-and-co",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: { primaryColor: "#d4a373", backgroundColor: "#1b140e", textColor: "#f5ebe0", fontFamily: "Plus Jakarta Sans" },
      industry: {
        type: "cafe",
        data: {
          badges: ["Sample Open · Till 10 PM", "★ 4.8 Sample Rating", "Free Gigabit Wi-Fi"],
          loyalty: "Sample Loyalty: Collect 8 stamps, get 1 free brew",
          menu: [
            { name: "Flat White", sub: "Double shot, silky microfoam", price: "₹190", popular: true },
            { name: "Specialty Cold Brew", sub: "Steeped 18 hours, citrus notes", price: "₹210", popular: true },
            { name: "Manual Pour-Over", sub: "Single-origin Ethiopian Yirgacheffe", price: "₹180" },
            { name: "Spanish Latte", sub: "Espresso with textured condensed milk", price: "₹220" },
            { name: "Almond Butter Croissant", sub: "Fresh daily bake, flaky layers", price: "₹160" },
            { name: "Truffle Mushroom Toast", sub: "Toasted sourdough with herb ricotta", price: "₹240" }
          ]
        }
      },
      links: [
        { id: "1", type: "whatsapp", label: "Order on WhatsApp", value: "919820001234", enabled: true, order: 0 },
        { id: "2", type: "phone", label: "Call Cafe", value: "+91 98200 01234", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Catering & Events", value: "hello@roastandco.demo", enabled: true, order: 2 },
        { id: "4", type: "website", label: "Weekly Roast Schedule", value: "https://roastandco.demo", enabled: true, order: 3 },
        { id: "5", type: "maps", label: "Find the Brew Bar", value: "VIP Gallaria Corridor, Althan, Surat", enabled: true, order: 4 }
      ]
    }
  },

  'raftcon-luxury': {
    fullName: "Raftcon Construction",
    designation: "Civil Engineering & Infrastructure",
    company: "Raftcon Construction",
    description: "Since 1990, Raftcon has grown into a fully integrated civil engineering company, building industrial, commercial and residential complexes, housing colonies, turnkey projects and chemical plants.",
    phone: "+91 99675 22999",
    whatsapp: "919967522999",
    email: "raftconconstruction@gmail.com",
    website: "https://raftconconstruction.ambrosstudio.com/brochure",
    address: "Surat, Gujarat, India",
    cardDesign: "raftcon-luxury",
    profileSlug: "tabrezqureshi",
    avatarUrl: "/assets/brochures/raftcon-brand-logo.png",
    is_active: true,
    customSettings: {
      appearance: {
        primaryColor: "#ffe0b5",
        backgroundColor: "#1f1e1c",
        textColor: "#f3ede2",
        fontFamily: "Plus Jakarta Sans"
      },
      industry: {
        type: "construction",
        data: {
          tagline: "Crafting Quality, Constructing Futures",
          contacts: [
            { name: "Ghulamsarwar Qureshi", phone: "(+91) 99675-22999", rawPhone: "+919967522999" },
            { name: "Tabrez Qureshi", phone: "(+91) 90040-00567", rawPhone: "+919004000567" }
          ],
          officePhone: "+91 99675 22999",
          rawOfficePhone: "+919967522999",
          metrics: [
            { value: "33+", label: "Completed projects" },
            { value: "07", label: "Cities" },
            { value: "01", label: "Ongoing project" },
            { value: "96%", label: "Customer retention" }
          ],
          heroMetric: { value: "35+ Years", label: "Of experience" },
          services: [
            "Industrial construction",
            "Industrial sheds",
            "Commercial complexes",
            "Residential projects",
            "Housing societies",
            "Property redevelopment",
            "Showrooms & workshops",
            "Godowns & warehouses",
            "Medical & educational",
            "Agricultural sheds",
            "Cattle & poultry farms"
          ],
          servicesSummary: "One team for architectural and structural design, RCC, masonry, electrical, plumbing, flooring and interiors.",
          projects: [
            { name: "Kataria Motors", meta: "Piplod, Surat · 2009" },
            { name: "Ashwarath Complex", meta: "Ahmedabad · 2010" },
            { name: "SMT N.M.P Pharmacy College", meta: "Educational · 2014" },
            { name: "Shiv Residency", meta: "Haldharu · 2023" },
            { name: "La Ceremony Banquet", meta: "Restaurant & banquet · 2025" }
          ],
          safety: "Safety is everyone's responsibility. Our goal is zero incidents and injuries, for our team and the public.",
          mission: "A skilled workforce, updated technology and streamlined processes, for quality and reliability on every build.",
          footerQuote: "Lets make success stories together",
          brochureUrl: "/brochure"
        }
      },
      links: [
        { id: "1", type: "phone", label: "Call Office", value: "+91 99675 22999", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "WhatsApp", value: "919967522999", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Email", value: "raftconconstruction@gmail.com", enabled: true, order: 2 }
      ]
    }
  },

  'atg-study-abroad': {
    fullName: "Aamir Shaikh",
    designation: "Founder, ATG Study Abroad",
    company: "ATG Study Abroad",
    description: "Across The Globe helps students study abroad with admissions and visa support for the UK, Australia, Dubai, Canada and Europe. More than 4,000 students have been guided by the team, from choosing a course to landing the visa.",
    phone: "+91 98989 79548",
    whatsapp: "919898979548",
    email: "info@atgstudyabroad.com",
    website: "https://atgstudyabroad.com",
    address: "Surat & Ahmedabad, Gujarat",
    socialInstagram: "https://instagram.com/atgstudyabroad",
    socialLinkedIn: "https://linkedin.com/company/atgstudyabroad",
    cardDesign: "atg-study-abroad",
    profileSlug: "aamirshaikh",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: {
        primaryColor: "#82be00",
        backgroundColor: "#f6f7f3",
        textColor: "#111827",
        fontFamily: "Playfair Display"
      },
      industry: {
        type: "study-abroad",
        data: {
          tagline: "On a mission, with a vision",
          metrics: [
            { value: "4,000+", label: "Students guided" },
            { value: "5+", label: "Study destinations" },
            { value: "5+", label: "Test prep courses" }
          ],
          ctaPrimary: {
            text: "Find out which country suits you",
            url: "https://wa.me/919898979548?text=Hi%2C%20I%20want%20to%20find%20out%20which%20country%20suits%20me%20for%20study%20abroad"
          },
          ctaWhatsApp: {
            text: "Chat on WhatsApp for instant guidance",
            url: "https://wa.me/919898979548"
          },
          destinationsTitle: "Popular study destinations",
          destinations: [
            { code: "CA", title: "Study in Canada", sub: "Courses, eligibility and intakes", url: "https://wa.me/919898979548?text=Tell%20me%20about%20Study%20in%20Canada" },
            { code: "UK", title: "Study in the UK", sub: "Top universities and scholarships", url: "https://wa.me/919898979548?text=Tell%20me%20about%20Study%20in%20the%20UK" },
            { code: "AU", title: "Study in Australia", sub: "Eligibility, courses and universities", url: "https://wa.me/919898979548?text=Tell%20me%20about%20Study%20in%20Australia" },
            { code: "EU", title: "Study in Europe", sub: "Low-tuition and English programs", url: "https://wa.me/919898979548?text=Tell%20me%20about%20Study%20in%20Europe" },
            { code: "AE", title: "Study in Dubai", sub: "Programs and admissions", url: "https://wa.me/919898979548?text=Tell%20me%20about%20Study%20in%20Dubai" }
          ],
          testPrepTitle: "Test preparation",
          coachingHeading: "Book a coaching class for",
          coachingCourses: ["IELTS", "PTE", "CELPIP", "TOEFL", "GRE"],
          coachingCta: {
            text: "Book coaching class",
            url: "https://wa.me/919898979548?text=I%20would%20like%20to%20book%20a%20test%20prep%20coaching%20class"
          },
          testPrepBatches: [
            { title: "Basic English class", sub: "Join the next batch", url: "https://wa.me/919898979548?text=Inquiry%20for%20Basic%20English%20class" },
            { title: "Study + Work", sub: "Russia, Singapore, Mauritius, Canada", url: "https://wa.me/919898979548?text=Inquiry%20for%20Study%20and%20Work%20programs" }
          ],
          freeGuidesTitle: "Free guides",
          freeGuides: [
            { title: "7 things to get right before you apply abroad", sub: "Free guide", buttonText: "Download", url: "https://wa.me/919898979548?text=Please%20send%20me%20the%20Free%20Guide:%207%20things%20to%20get%20right%20before%20you%20apply%20abroad" },
            { title: "CELPIP Writing Masterbook", sub: "Task strategies", buttonText: "Download", url: "https://wa.me/919898979548?text=Please%20send%20me%20the%20CELPIP%20Writing%20Masterbook" }
          ],
          aboutTitle: "About ATG Study Abroad",
          aboutText: "Across The Globe helps students study abroad with admissions and visa support for the UK, Australia, Dubai, Canada and Europe. More than 4,000 students have been guided by the team, from choosing a course to landing the visa.",
          contactTitle: "Get in touch"
        }
      },
      links: [
        { id: "1", type: "phone", label: "Call", value: "+91 98989 79548", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "WhatsApp", value: "919898979548", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Email", value: "info@atgstudyabroad.com", enabled: true, order: 2 },
        { id: "4", type: "instagram", label: "Instagram", value: "@atgstudyabroad", enabled: true, order: 3 }
      ]
    }
  },

  'spice-route': {
    fullName: "Spice Route",
    designation: "Family restaurant",
    company: "Spice Route Restaurant",
    description: "Slow-cooked Gujarati and North Indian food, made fresh every day.",
    phone: "+91 98765 43210",
    whatsapp: "919876543210",
    email: "hello@spiceroute.com",
    website: "https://spiceroute.com",
    address: "Surat, Gujarat",
    socialInstagram: "https://instagram.com/spiceroute",
    socialLinkedIn: "https://linkedin.com/company/spiceroute",
    cardDesign: "spice-route",
    profileSlug: "spiceroute",
    avatarUrl: "",
    is_active: true,
    customSettings: {
      appearance: {
        primaryColor: "#c04c24",
        backgroundColor: "#eae3d7",
        textColor: "#1f1915",
        fontFamily: "Playfair Display"
      },
      industry: {
        type: "restaurant",
        data: {
          overline: "Family restaurant",
          restaurantName: "Spice Route",
          tagline: "Slow-cooked Gujarati and North Indian food, made fresh every day.",
          badges: ["Open till 11 pm", "★ 4.5", "Family seating"],
          quickActions: [
            { label: "View menu", type: "menu", url: "#menu" },
            { label: "Book a table", type: "book", url: "https://wa.me/919876543210?text=I%20would%20like%20to%20book%20a%20table%20at%20Spice%20Route" },
            { label: "Order on WhatsApp", type: "whatsapp", url: "https://wa.me/919876543210?text=Hi%2C%20I%20want%20to%20place%20a%20food%20order" },
            { label: "Directions", type: "directions", url: "https://maps.google.com/?q=Spice+Route+Restaurant" }
          ],
          menuTitle: "Chef's signatures",
          menuItems: [
            { name: "Paneer Lababdar", desc: "Creamy tomato gravy, house butter", price: "₹320", isVeg: true },
            { name: "Dal Tadka Special", desc: "Smoked and finished with ghee", price: "₹220", isVeg: true },
            { name: "Chicken Dum Biryani", desc: "Slow-cooked, served with raita", price: "₹360", isVeg: false },
            { name: "Kesar Phirni", desc: "Saffron, set in clay", price: "₹140", isVeg: true }
          ],
          diningOptionsTitle: "Dining options",
          diningOptions: ["Dine-in", "Takeaway", "Home delivery", "Family seating", "Private events", "Parking"],
          hoursTitle: "Opening hours",
          hoursList: [
            { label: "Lunch", time: "12 pm to 3 pm" },
            { label: "Dinner", time: "7 pm to 11 pm" },
            { label: "Saturday and Sunday", time: "12 pm to 11:30 pm" }
          ],
          hoursNotice: "Tables for six or more: please book a day ahead.",
          reviewsTitle: "Guest reviews",
          reviews: [
            { quote: "Food tastes like home. The dal tadka is the best in the city.", author: "Guest Name" },
            { quote: "Warm service and delicious family dining experience.", author: "Guest Name" }
          ],
          contactTitle: "Get in touch"
        }
      },
      links: [
        { id: "1", type: "phone", label: "Call", value: "+91 98765 43210", enabled: true, order: 0 },
        { id: "2", type: "instagram", label: "Instagram", value: "@spiceroute", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Email", value: "hello@spiceroute.com", enabled: true, order: 2 }
      ]
    }
  },

  'interior-luxury': {
    fullName: "Maison Aurelle",
    designation: "Luxury Interior Architects",
    company: "Maison Aurelle Studio",
    description: "Spaces shaped by light, material and the quiet art of living well. Bespoke residential interiors and turnkey execution.",
    phone: "+910000000000",
    whatsapp: "910000000000",
    email: "hello@maisonaurelle.com",
    website: "https://maisonaurelle.com",
    address: "Mumbai, India",
    socialInstagram: "maisonaurelle",
    cardDesign: "interior-luxury",
    profileSlug: "maisonaurelle",
    avatarUrl: "/assets/interior/hero.jpg",
    is_active: true,
    customSettings: {
      appearance: {
        primaryColor: "#c29a67",
        backgroundColor: "#fbf9f5",
        textColor: "#1a1614"
      },
      links: [
        { id: "1", type: "phone", label: "Call", value: "+910000000000", enabled: true, order: 0 },
        { id: "2", type: "whatsapp", label: "WhatsApp", value: "910000000000", enabled: true, order: 1 },
        { id: "3", type: "email", label: "Email", value: "hello@maisonaurelle.com", enabled: true, order: 2 }
      ]
    }
  },

  'mahadev-spa': {
    fullName: "Mahadev Spa Centre",
    designation: "Women's Massage & Spa",
    company: "Mahadev Spa Centre",
    description: "A calm, women-only massage and spa centre in Sanawad, Madhya Pradesh. Book your appointment in one tap.",
    phone: "+91 70005 27974",
    whatsapp: "917000527974",
    email: "",
    website: "https://ambrosstudio.com/c/mahadev-spa",
    address: "53G9+H7 Sanawad, Madhya Pradesh",
    socialInstagram: "",
    socialLinkedIn: "",
    cardDesign: "mahadev-spa",
    profileSlug: "mahadev-spa",
    avatarUrl: "/assets/mahadev/hero-bg.jpg",
    is_active: true,
    customSettings: {
      appearance: {
        primaryColor: "#3f5143",
        backgroundColor: "#f6efe6",
        textColor: "#2f3a2f"
      },
      place: "53G9+H7 Sanawad, Madhya Pradesh",
      hours: { 1: [9, 19], 2: [9, 19], 3: [9, 19], 4: [9, 19], 5: [9, 19], 6: [9, 19], 0: [10, 18] },
      services: [
        { name: "Full Body Massage", duration: "60 min", desc: "Slow, flowing strokes to ease the whole body.", price: "" },
        { name: "Deep Tissue Massage", duration: "60 min", desc: "Firm, focused pressure for tight, tired muscles.", price: "" },
        { name: "Head, Neck & Shoulder", duration: "30 min", desc: "Relief for desk-day stiffness and tension.", price: "" },
        { name: "Foot Reflexology", duration: "30 min", desc: "Pressure-point care for tired feet and legs.", price: "" },
        { name: "Aromatherapy Massage", duration: "60 min", desc: "Soothing oils and a gentle, calming scent.", price: "" },
        { name: "Ayurvedic Oil Massage", duration: "60 min", desc: "A traditional warm-oil massage for deep rest.", price: "" }
      ]
    }
  },

  'ambros-flagship': {
    fullName: "Ambros Studio",
    designation: "Creative & Digital Team",
    company: "Ambros Studio",
    description: "Websites, Meta ads and digital identities for brands that want to be remembered.",
    phone: "+91 91577 78915",
    whatsapp: "919157778915",
    email: "ambrosstudioltd@gmail.com",
    website: "https://ambrosstudio.com",
    address: "VIP Gallaria, Althan, Surat, Gujarat 395017",
    socialInstagram: "https://www.instagram.com/ambros.studio",
    socialLinkedIn: "https://linkedin.com/company/ambrosstudio",
    cardDesign: "ambros-flagship",
    profileSlug: "ambros-studio",
    avatarUrl: "/assets/ambros-crafted-hero.jpg",
    is_active: true,
    customSettings: {
      appearance: {
        primaryColor: "#0c7c59",
        backgroundColor: "#ffffff",
        textColor: "#0a0a0a",
        fontFamily: "Sora"
      }
    }
  },

  'mira-auto-garage': {
    fullName: "Mira Auto Garage",
    designation: "Atul Shakti Dealer Line · Since 2008",
    company: "Mira Auto Garage",
    description: "Service and spare parts for Atul vehicles in Ahmedabad.",
    phone: "+91 79848 22750",
    whatsapp: "917984822750",
    email: "",
    website: "https://ambrosstudio.com/c/mira-auto-garage",
    address: "Bombay Hotel Maniyar (next to petrol pump), Narol, Ahmedabad, Gujarat",
    socialInstagram: "https://www.instagram.com/mira.auto.garage01",
    socialLinkedIn: "",
    cardDesign: "mira-auto-garage",
    profileSlug: "mira-auto-garage",
    avatarUrl: "/assets/mira/logo.webp",
    is_active: true,
    customSettings: {
      appearance: {
        primaryColor: "#f58220",
        backgroundColor: "#071633",
        textColor: "#f3f6ff",
        fontFamily: ""
      },
      links: [
        { id: "link_alt_phone", type: "phone", label: "Alternative Phone", value: "+91 82007 19347", enabled: true, order: 0 }
      ],
      altPhone: "+91 82007 19347",
      instagramHandle: "@mira.auto.garage01",
      heroBgUrl: "/assets/mira/hero-bg.jpg"
    }
  }
};

/**
 * Single Authoritative Raftcon Profile Payload
 */
export const AUTHORITATIVE_RAFTCON_CUSTOMER = CANONICAL_DEMO_PROFILES['raftcon-luxury'];
export const AUTHORITATIVE_ATG_CUSTOMER = CANONICAL_DEMO_PROFILES['atg-study-abroad'];
export const AUTHORITATIVE_SPICE_ROUTE_CUSTOMER = CANONICAL_DEMO_PROFILES['spice-route'];
export const AUTHORITATIVE_INTERIOR_CUSTOMER = CANONICAL_DEMO_PROFILES['interior-luxury'];
export const AUTHORITATIVE_MAHADEV_CUSTOMER = CANONICAL_DEMO_PROFILES['mahadev-spa'];
export const AUTHORITATIVE_MIRA_CUSTOMER = CANONICAL_DEMO_PROFILES['mira-auto-garage'];

/**
 * Returns the coherent fictional demo profile for any design.
 */
export function getDemoProfile(rawNameOrId?: string | null): any {
  const design = resolveCardDesign(rawNameOrId);
  const demo = CANONICAL_DEMO_PROFILES[design.id] || CANONICAL_DEMO_PROFILES['mint-haven'];
  return {
    ...demo,
    cardDesign: design.id,
  };
}

