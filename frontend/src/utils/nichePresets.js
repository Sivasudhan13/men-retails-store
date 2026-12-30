export const NICHE_NAV_LINKS = {
  jerseys: [
    { label: 'Club Jerseys', to: '/shop?category=Club+Jerseys' },
    { label: 'Retro Jerseys', to: '/shop?category=Retro+Jerseys' },
    { label: 'Home Kits', to: '/shop?category=Home+Kits' }
  ],
  ladies: [
    { label: 'Sarees', to: '/shop?category=Sarees' },
    { label: 'Kurtis', to: '/shop?category=Kurtis' },
    { label: 'Ethnic Wear', to: '/shop?category=Ethnic+Wear' }
  ],
  mens: [
    { label: 'Shirts', to: '/shop?category=Shirts' },
    { label: 'T-Shirts', to: '/shop?category=T-Shirts' },
    { label: 'Trousers', to: '/shop?category=Trousers' }
  ],
  kids: [
    { label: 'Boys', to: '/shop?category=Boys+Clothing' },
    { label: 'Girls', to: '/shop?category=Girls+Clothing' },
    { label: 'Kids Ethnic', to: '/shop?category=Kids+Ethnic+Wear' }
  ],
  family: [
    { label: "Men's", to: "/shop?category=Men's+Collection" },
    { label: "Women's", to: "/shop?category=Women's+Collection" },
    { label: 'Family Sets', to: '/shop?category=Family+Matching+Sets' }
  ]
};

export const NICHE_HERO_SLIDES = {
  jerseys: [
    {
      id: 'end-of-season',
      badge: 'End Of Season Sale — Live',
      headline: 'MORE THAN A GAME.',
      subheadline:
        'Wear Your Football Passion. Explore 100+ matchday club jerseys, retro shirts, and national kits.',
      ctaPrimary: { label: 'Explore Collection', to: '/shop' },
      ctaSecondary: { label: 'Club Jerseys', to: '/shop?category=Club+Jerseys' },
      image: '/images/hero/slide-1.jpg'
    },
    {
      id: 'vintage-94',
      badge: 'Archival Drop // Retro',
      headline: 'VINTAGE & RETRO.',
      subheadline:
        'Folded collars, heavyweight jacquard knits, and silhouettes inspired by iconic football nights.',
      ctaPrimary: { label: 'Retro Jerseys', to: '/shop?category=Retro+Jerseys' },
      ctaSecondary: { label: 'Home Kits', to: '/shop?category=Home+Kits' },
      image: '/images/hero/slide-2.jpg'
    }
  ],
  ladies: [
    {
      id: 'ladies-ethnic',
      badge: 'End Of Season Sale — Live',
      headline: 'GRACE IN EVERY DRAPE.',
      subheadline:
        'Explore 100+ curated sarees, kurtis, dresses, and co-ord sets crafted for modern elegance.',
      ctaPrimary: { label: 'Explore Collection', to: '/shop' },
      ctaSecondary: { label: 'Shop Sarees', to: '/shop?category=Sarees' },
      image: '/images/ladies/ladies-01.jpg'
    },
    {
      id: 'ladies-sets',
      badge: 'New Festive Arrivals',
      headline: 'KURTIS & CO-ORD SETS.',
      subheadline:
        'Breathable Chanderi kurtis and coordinated festive ensembles ready for every celebration.',
      ctaPrimary: { label: 'Shop Kurtis', to: '/shop?category=Kurtis' },
      ctaSecondary: { label: 'Co-ord Sets', to: '/shop?category=Co-ord+Sets' },
      image: '/images/ladies/ladies-04.jpg'
    }
  ],
  mens: [
    {
      id: 'mens-edit',
      badge: 'End Of Season Sale — Live',
      headline: 'CRAFTED FOR EVERYDAY.',
      subheadline:
        'Explore 100+ tailored shirts, heavyweight tees, polos, and relaxed trousers built for modern wardrobes.',
      ctaPrimary: { label: 'Shop Menswear', to: '/shop' },
      ctaSecondary: { label: 'Shop Shirts', to: '/shop?category=Shirts' },
      image: '/images/mens/mens-01.jpg'
    },
    {
      id: 'mens-tees',
      badge: 'Essential Drop',
      headline: 'TEES, POLOS & TROUSERS.',
      subheadline:
        '240gsm combed cotton tees paired with wide-leg pleated chinos and textured knit polos.',
      ctaPrimary: { label: 'Shop T-Shirts', to: '/shop?category=T-Shirts' },
      ctaSecondary: { label: 'Shop Trousers', to: '/shop?category=Trousers' },
      image: '/images/mens/mens-06.jpg'
    }
  ],
  kids: [
    {
      id: 'kids-edit',
      badge: 'End Of Season Sale — Live',
      headline: 'MADE FOR PLAY & JOY.',
      subheadline:
        'Explore 100+ ultra-soft cotton tees, girls dresses, festive junior kurtas, and matching co-ord sets.',
      ctaPrimary: { label: 'Shop Kids Wear', to: '/shop' },
      ctaSecondary: { label: 'Boys Clothing', to: '/shop?category=Boys+Clothing' },
      image: '/images/kids/kids-06.jpg'
    },
    {
      id: 'kids-festive',
      badge: 'Junior Festive Edit',
      headline: 'CELEBRATION & COMFORT.',
      subheadline:
        'Gentle cotton-silk ethnic sets and breathable everyday co-ords for kids.',
      ctaPrimary: { label: 'Kids Ethnic', to: '/shop?category=Kids+Ethnic+Wear' },
      ctaSecondary: { label: 'Girls Clothing', to: '/shop?category=Girls+Clothing' },
      image: '/images/kids/kids-02.jpg'
    }
  ],
  family: [
    {
      id: 'family-edit',
      badge: 'Family Store — All Departments',
      headline: 'STYLE FOR EVERYONE.',
      subheadline:
        "One destination for Men's Collection, Women's Collection, Boys, Girls & Family Matching Sets.",
      ctaPrimary: { label: 'Explore All', to: '/shop' },
      ctaSecondary: { label: 'Family Sets', to: '/shop?category=Family+Matching+Sets' },
      image: '/images/ladies/ladies-01.jpg'
    },
    {
      id: 'family-festive',
      badge: 'Complete Wardrobe',
      headline: 'MENS · WOMENS · KIDS.',
      subheadline:
        '100+ curated silhouettes across festive sets, casual pairings, and matching family looks.',
      ctaPrimary: { label: "Men's Collection", to: "/shop?category=Men's+Collection" },
      ctaSecondary: { label: "Women's Collection", to: "/shop?category=Women's+Collection" },
      image: '/images/mens/mens-01.jpg'
    }
  ]
};

export const NICHE_SHELVES = {
  jerseys: [
    {
      eyebrow: 'Matchday & Clubs',
      title: 'Club & National Jerseys',
      viewAllTo: '/shop?category=Club+Jerseys',
      categories: ['Club Jerseys', 'National Team Jerseys', 'Home Kits', 'Away Kits']
    },
    {
      eyebrow: 'Heritage & Training',
      title: 'Retro & Training Kits',
      viewAllTo: '/shop?category=Retro+Jerseys',
      categories: ['Retro Jerseys', 'Training Jerseys', 'Goalkeeper Jerseys', 'Fan Edition Jerseys']
    }
  ],
  ladies: [
    {
      eyebrow: 'Everyday & Festive',
      title: 'Sarees, Kurtis & Ethnic Wear',
      viewAllTo: '/shop?category=Sarees',
      categories: ['Sarees', 'Kurtis', 'Ethnic Wear']
    },
    {
      eyebrow: 'Modern & Coordinated',
      title: 'Dresses, Tops & Co-ord Sets',
      viewAllTo: '/shop?category=Dresses',
      categories: ['Dresses', 'Tops', 'Co-ord Sets', 'Skirts', 'Jackets']
    }
  ],
  mens: [
    {
      eyebrow: 'Tailored & Casual',
      title: 'Shirts, Polos & Jackets',
      viewAllTo: '/shop?category=Shirts',
      categories: ['Shirts', 'Polos', 'Jackets', 'Ethnic Wear']
    },
    {
      eyebrow: 'Core Essentials',
      title: 'T-Shirts, Jeans & Trousers',
      viewAllTo: '/shop?category=T-Shirts',
      categories: ['T-Shirts', 'Jeans', 'Trousers', 'Hoodies']
    }
  ],
  kids: [
    {
      eyebrow: 'Everyday Comfort',
      title: 'Boys & Girls Clothing',
      viewAllTo: '/shop?category=Boys+Clothing',
      categories: ['Boys Clothing', 'Girls Clothing', 'T-Shirts', 'Dresses']
    },
    {
      eyebrow: 'Celebration & Sets',
      title: 'Kids Ethnic & Co-ord Sets',
      viewAllTo: '/shop?category=Kids+Ethnic+Wear',
      categories: ['Kids Ethnic Wear', 'Co-ord Sets', 'Party Wear', 'Baby Wear']
    }
  ],
  family: [
    {
      eyebrow: 'All Departments',
      title: "Men's & Women's Collections",
      viewAllTo: "/shop?category=Men's+Collection",
      categories: ["Men's Collection", "Women's Collection", 'Couple Wear']
    },
    {
      eyebrow: 'Kids & Matching',
      title: 'Kids & Family Matching Sets',
      viewAllTo: '/shop?category=Family+Matching+Sets',
      categories: ['Boys Collection', 'Girls Collection', 'Family Matching Sets', 'Festive Sets', 'Casual Sets']
    }
  ]
};

export const NICHE_CURATED_STORIES = {
  jerseys: [
    {
      tag: 'Story 01',
      title: 'THE ARRIVAL',
      description: 'Clean matchday silhouettes engineered for modern terracewear.',
      to: '/shop?category=Club+Jerseys',
      image: '/images/products/jersey-01.jpg'
    },
    {
      tag: 'Story 02',
      title: 'ARCHIVE 94',
      description: 'Heavyweight vintage knits & folded collars inspired by classic eras.',
      to: '/shop?category=Retro+Jerseys',
      image: '/images/products/jersey-06.jpg'
    },
    {
      tag: 'Story 03',
      title: 'TRAINING & AWAY',
      description: 'Lightweight pitch kits built for matchday and everyday wear.',
      to: '/shop?category=Away+Kits',
      image: '/images/products/jersey-08.jpg'
    }
  ],
  ladies: [
    {
      tag: 'Story 01',
      title: 'SILK & ORGANZA',
      description: 'Draped sarees with woven borders and timeless festive grace.',
      to: '/shop?category=Sarees',
      image: '/images/ladies/ladies-01.jpg'
    },
    {
      tag: 'Story 02',
      title: 'CHANDERI KURTIS',
      description: 'Breathable everyday kurtis crafted with subtle tonal embroidery.',
      to: '/shop?category=Kurtis',
      image: '/images/ladies/ladies-05.jpg'
    },
    {
      tag: 'Story 03',
      title: 'CO-ORD SETS',
      description: 'Coordinated ethnic sets designed for effortless celebration.',
      to: '/shop?category=Co-ord+Sets',
      image: '/images/ladies/ladies-04.jpg'
    }
  ],
  mens: [
    {
      tag: 'Story 01',
      title: 'LINEN & OXFORD',
      description: 'Tailored button-downs built for workdays and weekend escapes.',
      to: '/shop?category=Shirts',
      image: '/images/mens/mens-01.jpg'
    },
    {
      tag: 'Story 02',
      title: '240GSM ESSENTIALS',
      description: 'Heavyweight combed cotton tees with relaxed dropped shoulders.',
      to: '/shop?category=T-Shirts',
      image: '/images/mens/mens-08.jpg'
    },
    {
      tag: 'Story 03',
      title: 'PLEATED DRAPE',
      description: 'Wide-leg street trousers and knit polos with refined texture.',
      to: '/shop?category=Trousers',
      image: '/images/mens/mens-06.jpg'
    }
  ],
  kids: [
    {
      tag: 'Story 01',
      title: 'PLAYDAY COTTON',
      description: 'Ultra-soft tees and breathable playwear for active days.',
      to: '/shop?category=Boys+Clothing',
      image: '/images/kids/kids-06.jpg'
    },
    {
      tag: 'Story 02',
      title: 'SUNSHINE DRESSES',
      description: 'Breezy cotton dresses and matching sets for girls.',
      to: '/shop?category=Girls+Clothing',
      image: '/images/kids/kids-02.jpg'
    },
    {
      tag: 'Story 03',
      title: 'JUNIOR FESTIVE',
      description: 'Soft cotton-silk kurtas and celebration outfits for kids.',
      to: '/shop?category=Kids+Ethnic+Wear',
      image: '/images/kids/kids-03.jpg'
    }
  ],
  family: [
    {
      tag: "Men's Edit",
      title: 'MENSWEAR COLLECTION',
      description: 'Tailored shirts, oversized tees, and relaxed trousers.',
      to: "/shop?category=Men's+Collection",
      image: '/images/mens/mens-01.jpg'
    },
    {
      tag: "Women's Edit",
      title: 'ETHNIC & SAREES',
      description: 'Handcrafted kurtis, silk sarees, and festive sets.',
      to: "/shop?category=Women's+Collection",
      image: '/images/ladies/ladies-01.jpg'
    },
    {
      tag: 'Family Edit',
      title: 'MATCHING SETS',
      description: 'Coordinated family outfits for celebrations and travel.',
      to: '/shop?category=Family+Matching+Sets',
      image: '/images/kids/kids-01.jpg'
    }
  ]
};

export const NICHE_PREFOOTER_PHOTOS = {
  jerseys: {
    left: ['/images/products/jersey-01.jpg', '/images/instagram/reel-01.jpg', '/images/products/jersey-06.jpg'],
    right: ['/images/products/jersey-02.jpg', '/images/instagram/reel-03.jpg', '/images/products/jersey-07.jpg']
  },
  ladies: {
    left: ['/images/ladies/ladies-01.jpg', '/images/ladies/ladies-04.jpg', '/images/ladies/ladies-05.jpg'],
    right: ['/images/ladies/ladies-02.jpg', '/images/ladies/ladies-06.jpg', '/images/ladies/ladies-03.jpg']
  },
  mens: {
    left: ['/images/mens/mens-01.jpg', '/images/mens/mens-08.jpg', '/images/mens/mens-05.jpg'],
    right: ['/images/mens/mens-02.jpg', '/images/mens/mens-06.jpg', '/images/mens/mens-01.jpg']
  },
  kids: {
    left: ['/images/kids/kids-01.jpg', '/images/kids/kids-02.jpg', '/images/kids/kids-03.jpg'],
    right: ['/images/kids/kids-06.jpg', '/images/kids/kids-03.jpg', '/images/kids/kids-01.jpg']
  },
  family: {
    left: ['/images/mens/mens-01.jpg', '/images/ladies/ladies-01.jpg', '/images/kids/kids-06.jpg'],
    right: ['/images/ladies/ladies-04.jpg', '/images/mens/mens-06.jpg', '/images/kids/kids-02.jpg']
  }
};
