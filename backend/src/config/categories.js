export const NICHE_CATEGORIES = {
  jerseys: [
    { name: 'Club Jerseys', slug: 'club-jerseys', subtitle: 'Matchday club silhouettes', image: '/images/products/jersey-01.jpg' },
    { name: 'National Team Jerseys', slug: 'national-team-jerseys', subtitle: 'International tournament kits', image: '/images/products/jersey-02.jpg' },
    { name: 'Retro Jerseys', slug: 'retro-jerseys', subtitle: 'Archival 90s cuts & weaves', image: '/images/products/jersey-06.jpg' },
    { name: 'Home Kits', slug: 'home-kits', subtitle: 'Classic home colors', image: '/images/products/jersey-07.jpg' },
    { name: 'Away Kits', slug: 'away-kits', subtitle: 'Crisp away-day editions', image: '/images/products/jersey-08.jpg' },
    { name: 'Training Jerseys', slug: 'training-jerseys', subtitle: 'Lightweight warmup tops', image: '/images/products/jersey-09.jpg' },
    { name: 'Goalkeeper Jerseys', slug: 'goalkeeper-jerseys', subtitle: 'Long-sleeve pitch editions', image: '/images/products/jersey-10.jpg' },
    { name: 'Fan Edition Jerseys', slug: 'fan-edition-jerseys', subtitle: 'Everyday supporter cuts', image: '/images/products/jersey-11.jpg' }
  ],
  ladies: [
    { name: 'Sarees', slug: 'sarees', subtitle: 'Draped silk & organza weaves', image: '/images/ladies/ladies-01.jpg' },
    { name: 'Kurtis', slug: 'kurtis', subtitle: 'Everyday cotton & embroidered cuts', image: '/images/ladies/ladies-05.jpg' },
    { name: 'Ethnic Wear', slug: 'ethnic-wear', subtitle: 'Handcrafted festive silhouettes', image: '/images/ladies/ladies-04.jpg' },
    { name: 'Dresses', slug: 'dresses', subtitle: 'Modern boutique silhouettes', image: '/images/ladies/ladies-06.jpg' },
    { name: 'Co-ord Sets', slug: 'co-ord-sets', subtitle: 'Coordinated 2-piece & 3-piece sets', image: '/images/ladies/ladies-02.jpg' },
    { name: 'Tops', slug: 'tops', subtitle: 'Contemporary everyday tops', image: '/images/ladies/ladies-03.jpg' },
    { name: 'Skirts', slug: 'skirts', subtitle: 'Flowing festive & casual skirts', image: '/images/ladies/ladies-05.jpg' },
    { name: 'Jackets', slug: 'jackets', subtitle: 'Tailored ethnic & casual layers', image: '/images/ladies/ladies-06.jpg' }
  ],
  mens: [
    { name: 'Shirts', slug: 'shirts', subtitle: 'Tailored linen & oxford shirts', image: '/images/mens/mens-01.jpg' },
    { name: 'T-Shirts', slug: 't-shirts', subtitle: 'Heavyweight oversized & crewnecks', image: '/images/mens/mens-08.jpg' },
    { name: 'Trousers', slug: 'trousers', subtitle: 'Relaxed chinos & tailored fits', image: '/images/mens/mens-06.jpg' },
    { name: 'Polos', slug: 'polos', subtitle: 'Collared pique polos', image: '/images/mens/mens-02.jpg' },
    { name: 'Jeans', slug: 'jeans', subtitle: 'Selvedge & washed denim', image: '/images/mens/mens-05.jpg' },
    { name: 'Hoodies', slug: 'hoodies', subtitle: 'Heavyweight fleece layers', image: '/images/mens/mens-08.jpg' },
    { name: 'Jackets', slug: 'jackets', subtitle: 'Structured overshirts & outerwear', image: '/images/mens/mens-01.jpg' },
    { name: 'Ethnic Wear', slug: 'ethnic-wear', subtitle: 'Festive kurtas & sets', image: '/images/mens/mens-02.jpg' }
  ],
  kids: [
    { name: 'Boys Clothing', slug: 'boys-clothing', subtitle: 'Play-ready boys outfits', image: '/images/kids/kids-06.jpg' },
    { name: 'Girls Clothing', slug: 'girls-clothing', subtitle: 'Soft breathable girls wear', image: '/images/kids/kids-02.jpg' },
    { name: 'Kids Ethnic Wear', slug: 'kids-ethnic-wear', subtitle: 'Festive kurtas & celebration sets', image: '/images/kids/kids-03.jpg' },
    { name: 'Co-ord Sets', slug: 'co-ord-sets', subtitle: 'Matching everyday two-piece sets', image: '/images/kids/kids-01.jpg' },
    { name: 'T-Shirts', slug: 't-shirts', subtitle: 'Soft cotton everyday tees', image: '/images/kids/kids-06.jpg' },
    { name: 'Dresses', slug: 'dresses', subtitle: 'Breezy cotton party dresses', image: '/images/kids/kids-02.jpg' },
    { name: 'Party Wear', slug: 'party-wear', subtitle: 'Special occasion outfits', image: '/images/kids/kids-03.jpg' },
    { name: 'Baby Wear', slug: 'baby-wear', subtitle: 'Gentle organic essentials', image: '/images/kids/kids-01.jpg' }
  ],
  family: [
    { name: "Men's Collection", slug: 'mens-collection', subtitle: 'Shirts, tees & tailored pants', image: '/images/mens/mens-01.jpg' },
    { name: "Women's Collection", slug: 'womens-collection', subtitle: 'Sarees, kurtis & ethnic sets', image: '/images/ladies/ladies-01.jpg' },
    { name: 'Boys Collection', slug: 'boys-collection', subtitle: 'Casual & festive boys wear', image: '/images/kids/kids-06.jpg' },
    { name: 'Girls Collection', slug: 'girls-collection', subtitle: 'Dresses & co-ord sets', image: '/images/kids/kids-02.jpg' },
    { name: 'Family Matching Sets', slug: 'family-matching-sets', subtitle: 'Coordinated family outfits', image: '/images/kids/kids-01.jpg' },
    { name: 'Festive Sets', slug: 'festive-sets', subtitle: 'Celebration-ready ethnic looks', image: '/images/ladies/ladies-04.jpg' },
    { name: 'Casual Sets', slug: 'casual-sets', subtitle: 'Everyday relaxed pairings', image: '/images/mens/mens-06.jpg' },
    { name: 'Couple Wear', slug: 'couple-wear', subtitle: 'Matching duo silhouettes', image: '/images/ladies/ladies-05.jpg' }
  ]
};

export function getCategoriesForNiche(niche = 'jerseys') {
  return NICHE_CATEGORIES[niche] || NICHE_CATEGORIES.jerseys;
}

export const STORE_CATEGORIES = NICHE_CATEGORIES.jerseys;
