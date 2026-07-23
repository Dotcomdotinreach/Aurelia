const fs = require('fs');
const path = require('path');

const baseUrl = 'https://www.aureliaestates.com';

// Helper to make directory recursive
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// Helper to clean paths relative to the current file depth
function getRelativePath(depth) {
  return '../'.repeat(depth) || './';
}

function getCityName(title, region) {
  const tLower = title.toLowerCase();
  if (tLower.includes('puyloubier')) return 'Puyloubier';
  if (tLower.includes('marseille')) return 'Marseille';
  if (tLower.includes('cucuron')) return 'Cucuron';
  if (tLower.includes('puyricard')) return 'Puyricard';
  if (tLower.includes('gordes')) return 'Gordes';
  if (tLower.includes('caromb')) return 'Caromb';
  if (tLower.includes('vaugines')) return 'Vaugines';
  if (tLower.includes('châteauneuf')) return 'Châteauneuf-du-Pape';
  if (tLower.includes('rochefort')) return 'Rochefort-du-Gard';
  if (tLower.includes('puy-sainte-réparade') || tLower.includes('le puy')) return 'Le Puy-Sainte-Réparade';
  
  if (tLower.includes('legend hill')) return 'Black River';
  if (tLower.includes('savannah')) return 'Tamarin';
  if (tLower.includes('harmonie')) return 'Black River';
  if (tLower.includes('blue vista')) return 'Peyrebere';
  if (tLower.includes('valriche')) return 'Bel Ombre';
  if (tLower.includes('palmaris')) return 'Palmar';
  
  if (region === 'mauritius') return 'Mauritius';
  return 'Provence';
}

function loadData() {
  const dataDir = path.join(__dirname, '..', 'data');
  const properties = JSON.parse(fs.readFileSync(path.join(dataDir, 'properties.json'), 'utf8') || '{}');
  const projects = JSON.parse(fs.readFileSync(path.join(dataDir, 'projects.json'), 'utf8') || '{}');
  const news = JSON.parse(fs.readFileSync(path.join(dataDir, 'news.json'), 'utf8') || '{}');
  return { properties, projects, news };
}

// Renders the common Head elements
function renderHead(title, locale, depth, extraHead = '') {
  const rel = getRelativePath(depth);
  
  // Font preloads and stylesheet links
  return `
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | Aurelia Luxury Estates</title>
    <meta name="description" content="Welcome to Aurelia Luxury Estates — luxury real estate in Mauritius and Provence.">
    <link rel="stylesheet" href="${rel}css/main.css?v=1.2.5">
    <link rel="icon" type="image/png" href="https://res.cloudinary.com/elementary-media/image/upload/v1775209565/routeroyal/organisations/flig032vqbk70a502bbb8on9/Branding/Logo/assets/favicon/favicon_32x32.png">
    ${extraHead}
  `;
}

// Renders header
function renderHeader(locale, depth, currentPath) {
  const rel = getRelativePath(depth);
  
  const translations = {
    en: {
      collection: 'The Collection',
      firm: 'The Firm',
      mauritius: 'Mauritius',
      provence: 'Provence',
      valuations: 'Valuations',
      journal: 'Journal',
      contact: 'Contact',
      private: 'Private Access',
      close: 'Close',
      privacy: 'Privacy Policy',
      quote: '"Luxury is in each detail."',
      author: 'Hubert de Givenchy'
    },
    fr: {
      collection: 'La Collection',
      firm: 'Le Cabinet',
      mauritius: 'Maurice',
      provence: 'Provence',
      valuations: 'Estimations',
      journal: 'Journal',
      contact: 'Contact',
      private: 'Accès Privé',
      close: 'Fermer',
      privacy: 'Politique de Confidentialité',
      quote: '"Le luxe est dans chaque détail."',
      author: 'Hubert de Givenchy'
    }
  };

  const t = translations[locale];
  
  const otherLocale = locale === 'en' ? 'fr' : 'en';
  let otherUrl = '';
  if (currentPath === '') {
    otherUrl = `${rel}${otherLocale}/`;
  } else {
    otherUrl = `${rel}${otherLocale}/${currentPath}`;
  }

  // Determine if transparent header is needed (only on home page)
  const isHome = currentPath === '';
  const headerClass = isHome ? 'site-header header-transparent' : 'site-header';

  return `
    <header class="${headerClass}">
      <div class="container header-container">
        <button class="menu-toggle-btn" id="menu-toggle-btn" aria-label="Open Menu">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu"><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="18" y2="18"></line></svg>
          <span class="menu-btn-text">Menu</span>
        </button>

        <a href="${rel}${locale}/" class="site-logo">
          <svg class="site-logo-svg" viewBox="0 0 180 50" fill="none" xmlns="http://www.w3.org/2000/svg" style="pointer-events: none;">
            <text x="50%" y="26" font-family="'DM Serif Display', 'Playfair Display', serif" font-size="22" font-style="normal" font-weight="400" fill="currentColor" text-anchor="middle" letter-spacing="0.12em">AURELIA</text>
            <text x="50%" y="40" font-family="'Inter', sans-serif" font-size="8" font-weight="300" fill="currentColor" text-anchor="middle" letter-spacing="0.32em" opacity="0.8">LUXURY ESTATES</text>
          </svg>
        </a>

        <div class="header-actions">
          <div class="currency-selector" id="currency-selector" aria-label="EUR - Select currency">
            <span id="currency-current">EUR</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down"><path d="m6 9 6 6 6-6"></path></svg>
            <div class="currency-dropdown" id="currency-dropdown">
              <div class="currency-dropdown-item" data-currency="EUR">EUR (€)</div>
              <div class="currency-dropdown-item" data-currency="USD">USD ($)</div>
              <div class="currency-dropdown-item" data-currency="GBP">GBP (£)</div>
            </div>
          </div>

          <a href="${otherUrl}" class="lang-switch">${locale === 'en' ? 'FR' : 'EN'}</a>

          <a class="btn-signin" href="${rel}${locale}/login/">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            <span class="hidden md:inline">${locale === 'en' ? 'Sign In' : 'Connexion'}</span>
          </a>

          <button class="search-btn" id="search-btn-header" aria-label="Search">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
          </button>
        </div>
      </div>

      <!-- Search Overlay Panel -->
      <div class="search-overlay" id="search-overlay">
        <button class="close-search-btn" id="close-search-btn" aria-label="Close Search">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x"><line x1="18" x2="6" y1="6" y2="18"></line><line x1="6" x2="18" y1="6" y2="18"></line></svg>
        </button>
        <div class="search-container">
          <form class="search-form" id="search-form">
            <input type="text" id="search-input" class="search-input" placeholder="${locale === 'en' ? 'Search properties (e.g. Villa, Provence)...' : 'Rechercher des propriétés (ex. Villa, Provence)...'}" autocomplete="off">
            <button type="submit" class="search-submit-btn" aria-label="Submit Search">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
            </button>
          </form>
          <div class="search-suggestions" id="search-suggestions">
            <span class="suggestion-title">${locale === 'en' ? 'Popular:' : 'Populaire :'}</span>
            <span class="suggestion-tag" data-query="Provence">Provence</span>
            <span class="suggestion-tag" data-query="Mauritius">${locale === 'en' ? 'Mauritius' : 'Maurice'}</span>
            <span class="suggestion-tag" data-query="Villa">Villa</span>
            <span class="suggestion-tag" data-query="Mas">Mas</span>
            <span class="suggestion-tag" data-query="Marseille">Marseille</span>
          </div>
        </div>
      </div>

      <!-- Sliding Menu Overlay -->
      <div class="menu-overlay" id="menu-overlay"></div>

      <!-- Sliding Menu Panel -->
      <div class="sliding-menu" id="sliding-menu">
        <div class="menu-aesthetic-panel">
          <img src="${rel}images/menu_aesthetic.png" alt="Menu Aesthetic">
          <div class="menu-aesthetic-quote">
            <p class="quote-text">${t.quote}</p>
            <p class="quote-author">${t.author}</p>
          </div>
        </div>
        <div class="menu-links-panel">
          <button class="close-menu-btn" id="close-menu-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x"><line x1="18" x2="6" y1="6" y2="18"></line><line x1="6" x2="18" y1="6" y2="18"></line></svg>
            <span>${t.close}</span>
          </button>
          <nav class="sliding-menu-nav">
            <a href="${rel}${locale}/properties/" class="sliding-menu-link"><span class="num">01</span><span>${t.collection}</span></a>
            <a href="${rel}${locale}/projects/" class="sliding-menu-link"><span class="num">02</span><span>${locale === 'en' ? 'New Developments' : 'Programmes Neufs'}</span></a>
            <a href="${rel}${locale}/about/" class="sliding-menu-link"><span class="num">03</span><span>${t.firm}</span></a>
            <a href="${rel}${locale}/properties/?region=mauritius" class="sliding-menu-link"><span class="num">04</span><span>${t.mauritius}</span></a>
            <a href="${rel}${locale}/properties/?region=provence" class="sliding-menu-link"><span class="num">05</span><span>${t.provence}</span></a>
            <a href="${rel}${locale}/valuations/" class="sliding-menu-link"><span class="num">06</span><span>${t.valuations}</span></a>
            <a href="${rel}${locale}/news/" class="sliding-menu-link"><span class="num">07</span><span>${t.journal}</span></a>
            <a href="${rel}${locale}/contact/" class="sliding-menu-link"><span class="num">08</span><span>${t.contact}</span></a>
          </nav>
          <div class="sliding-menu-footer">
            <p>© ${new Date().getFullYear()} Aurelia Luxury Estates</p>
            <a href="${rel}${locale}/privacy/">${t.privacy}</a>
          </div>
        </div>
      </div>
    </header>
  `;
}

// Renders footer
function renderFooter(locale, depth) {
  const rel = getRelativePath(depth);
  
  const translations = {
    en: {
      hq: 'Head Office',
      hqAddr: '123 Prestige Avenue<br>Your City, Country',
      io: 'Indian Ocean Office',
      ioAddr: '123 Prestige Avenue<br>Your City, Country',
      editorial: 'Editorial',
      collection: 'Collection',
      discover: 'Discover',
      corporate: 'Corporate',
      journal: 'The Journal',
      mauritius: 'Mauritius',
      provence: 'Provence',
      guides: 'Buyer Guides',
      areas: 'Area Guides',
      about: 'About',
      contact: 'Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      gdpr: 'GDPR',
      cookies: 'Cookies',
      legal: 'Legal Notice'
    },
    fr: {
      hq: 'Siège Social',
      hqAddr: '123 Prestige Avenue<br>Votre Ville, Pays',
      io: 'Bureau Océan Indien',
      ioAddr: '123 Prestige Avenue<br>Votre Ville, Pays',
      editorial: 'Éditorial',
      collection: 'Collection',
      discover: 'Découvrir',
      corporate: 'Entreprise',
      journal: 'Le Journal',
      mauritius: 'Maurice',
      provence: 'Provence',
      guides: "Guides de l'Acheteur",
      areas: 'Guides des Régions',
      about: 'À Propos',
      contact: 'Contact',
      privacy: 'Politique de Confidentialité',
      terms: "Conditions d'Utilisation",
      gdpr: 'RGPD',
      cookies: 'Cookies',
      legal: 'Mentions Légales'
    }
  };

  const t = translations[locale];

  return `
    <footer class="site-footer">
      <div class="container footer-newsletter-row">
        <div class="newsletter-info">
          <h4 class="newsletter-title">${locale === 'en' ? 'Live Inspired' : 'Vivez Inspiré'}</h4>
          <p class="newsletter-text">
            ${locale === 'en' ? 'Subscribe to receive our latest property selections and market insights.' : 'Inscrivez-vous pour recevoir notre sélection de biens et nos analyses de marché.'}
          </p>
        </div>
        <div class="newsletter-form-wrapper">
          <form class="newsletter-form" onsubmit="event.preventDefault(); alert('${locale === 'en' ? 'Thank you for subscribing!' : 'Merci pour votre inscription !'}'); this.reset();">
            <input type="email" placeholder="${locale === 'en' ? 'Your email address' : 'Votre adresse e-mail'}" required class="newsletter-input">
            <button type="submit" class="newsletter-btn">
              ${locale === 'en' ? 'Subscribe' : 'S\'abonner'}
            </button>
          </form>
        </div>
      </div>
      
      <div class="container footer-top">
        <div>
          <h4 class="footer-title">${t.hq}</h4>
          <p class="footer-text">${t.hqAddr}</p>
        </div>
        <div>
          <h4 class="footer-title">${t.io}</h4>
          <p class="footer-text">${t.ioAddr}</p>
        </div>
        <div>
          <h4 class="footer-title">${t.collection}</h4>
          <ul class="footer-list">
            <li><a href="${rel}${locale}/properties/?region=mauritius">${t.mauritius}</a></li>
            <li><a href="${rel}${locale}/properties/?region=provence">${t.provence}</a></li>
            <li><a href="${rel}${locale}/projects/">${locale === 'en' ? 'New Developments' : 'Programmes Neufs'}</a></li>
            <li><a href="${rel}${locale}/news/">${t.journal}</a></li>
          </ul>
        </div>
        <div>
          <h4 class="footer-title">${t.corporate}</h4>
          <ul class="footer-list">
            <li><a href="${rel}${locale}/about/">${t.about}</a></li>
            <li><a href="${rel}${locale}/contact/">${t.contact}</a></li>
          </ul>
        </div>
      </div>
      
      <div class="container footer-bottom">
        <p class="footer-copyright">© ${new Date().getFullYear()} Aurelia Luxury Estates. All rights reserved.</p>
        <div class="footer-legal-links">
          <a href="${rel}${locale}/privacy/">${t.privacy}</a>
          <a href="${rel}${locale}/terms/">${t.terms}</a>
          <a href="${rel}${locale}/gdpr/">${t.gdpr}</a>
          <a href="${rel}${locale}/cookies/">${t.cookies}</a>
          <a href="${rel}${locale}/legal/">${t.legal}</a>
        </div>
      </div>
    </footer>
    <a href="https://wa.me/33616641604?text=Bonjour%2C%20I'm%20interested%20in%20learning%20more%20about%20your%20properties." class="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-11.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
      </svg>
    </a>
    <script src="${rel}js/app.js?v=1.0.2"></script>
  `;
}

// Base page wrapper template
function compileTemplate(title, bodyContent, locale, depth, currentPath = '', extraHead = '') {
  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
  ${renderHead(title, locale, depth, extraHead)}
</head>
<body>
  ${renderHeader(locale, depth, currentPath)}
  
  <main>
    ${bodyContent}
  </main>

  ${renderFooter(locale, depth)}
</body>
</html>`;
}

// Generate the Home Page
function generateHome(properties, projects, news, locale) {
  const t = {
    en: {
      heroSubtitle: 'Aurelia Luxury Estates',
      heroTitle: 'Live Exceptionally',
      heroDesc: 'Discover extraordinary residences, landmark estates, and investment opportunities curated for discerning buyers around the world.',
      heroDiscover: 'Discover',
      heroCtaPrimary: 'Explore Properties',
      heroCtaSecondary: 'Speak With an Advisor',
      introLead: 'A Tale of Two Worlds',
      introText: 'Where architecture, craftsmanship, and lifestyle come together. Our carefully selected portfolio showcases residences that embody timeless design, remarkable locations, and enduring value. Every property is chosen to inspire confidence, elevate everyday living, and create meaningful long-term investments.',
      introSubtext: 'Curated properties. Delivered with precision.',
      sigSubtitle: 'Curated Highlights',
      sigTitle: 'Featured Collection',
      sellingLead: 'Selling Distinction',
      sellingSub: 'Every successful sale begins with understanding the story behind a property. Our experienced advisors create tailored marketing strategies that connect exceptional homes with the right buyers.',
      sellingBtn: 'Contact Our Agency',
      expSubtitle: 'Our Expertise',
      expTitle: 'Our Expertise',
      exp1Title: 'Prestige Property Sales',
      exp1Text: 'Exclusive representation for luxury homes and estates.',
      exp2Title: 'Investment Advisory',
      exp2Text: 'Helping investors identify high-potential opportunities.',
      exp3Title: 'Market Intelligence',
      exp3Text: 'Data-driven insights and valuation expertise.',
      exp4Title: 'Bespoke Property Search',
      exp4Text: 'A personalised search based on your lifestyle and goals.',
      teamSubtitle: 'Team',
      teamTitle: 'Our Experts',
      teamSubheading: 'Bringing together expertise in luxury real estate across two continents',
      consultTitle: 'Interested in Our Properties?',
      consultText: 'Browse our curated collection or schedule a confidential consultation with our advisors.',
      consultBtnContact: 'Speak With an Advisor',
      consultBtnProps: 'Explore Properties'
    },
    fr: {
      heroSubtitle: 'Aurelia Luxury Estates',
      heroTitle: 'Vivez l\'Exception',
      heroDesc: 'Découvrez des résidences extraordinaires, des domaines historiques et des opportunités d\'investissement sélectionnés pour des acquéreurs exigeants du monde entier.',
      heroDiscover: 'Découvrir',
      heroCtaPrimary: 'Explorer les Propriétés',
      heroCtaSecondary: 'Parler avec un Conseiller',
      introLead: 'L\'écho de deux mondes',
      introText: 'Quand l\'architecture, l\'artisanat et l\'art de vivre se rencontrent. Notre portefeuille rigoureusement sélectionné présente des résidences qui incarnent un design intemporel, des emplacements remarquables et une valeur durable. Chaque propriété est choisie pour inspirer confiance, sublimer le quotidien et constituer un investissement pérenne à long terme.',
      introSubtext: 'Des propriétés sélectionnées. Livrées avec précision.',
      sigSubtitle: 'Coups de Cœur',
      sigTitle: 'Collection Exclusive',
      sellingLead: 'L\'Art de Vendre',
      sellingSub: 'Chaque vente réussie commence par la compréhension de l\'histoire unique d\'une propriété. Nos conseillers expérimentés conçoivent des stratégies marketing sur mesure pour mettre en relation des demeures d\'exception avec les acquéreurs idéaux.',
      sellingBtn: 'Contacter Notre Agence',
      expSubtitle: 'Notre Expertise',
      expTitle: 'Savoir-faire',
      exp1Title: 'Vente de Biens de Prestige',
      exp1Text: 'Représentation exclusive pour des demeures et domaines de prestige.',
      exp2Title: 'Conseil en Investissement',
      exp2Text: 'Accompagner les investisseurs dans l\'identification d\'opportunités à fort potentiel.',
      exp3Title: 'Analyse du Marché',
      exp3Text: 'Des analyses fondées sur les données et une expertise en estimation.',
      exp4Title: 'Recherche de Biens Sur Mesure',
      exp4Text: 'Une recherche personnalisée alignée sur votre style de vie et vos objectifs.',
      teamSubtitle: 'Équipe',
      teamTitle: 'Nos Experts',
      teamSubheading: 'Des spécialistes de l\'immobilier de prestige, en Provence et à l\'île Maurice.',
      consultTitle: 'Intéressé par nos propriétés ?',
      consultText: 'Parcourez notre collection exclusive ou planifiez une consultation confidentielle avec nos conseillers.',
      consultBtnContact: 'Parler avec un Conseiller',
      consultBtnProps: 'Explorer les Propriétés'
    }
  }[locale];

  // Select the specific 3 signature properties
  const propList = [];
  const allProps = Object.values(properties);
  
  const puyloubier = allProps.find(p => p.en && p.en.title && p.en.title.toLowerCase().includes('puyloubier'));
  const marseille = allProps.find(p => p.en && p.en.title && p.en.title.toLowerCase().includes('marseille'));
  const cucuron = allProps.find(p => p.en && p.en.title && p.en.title.toLowerCase().includes('cucuron'));
  
  if (puyloubier) propList.push(puyloubier);
  if (marseille) propList.push(marseille);
  if (cucuron) propList.push(cucuron);
  
  // Fallback
  while (propList.length < 3 && allProps.length > 0) {
    const nextProp = allProps.find(p => !propList.includes(p));
    if (nextProp) propList.push(nextProp);
    else break;
  }
  
  const rel = '../';
  let signatureCards = '';
  propList.forEach(p => {
    const pLocale = p[locale] || p.en;
    let imgUrl = p.images && p.images.length > 0 ? p.images[0] : '';
    if (imgUrl && !imgUrl.startsWith('http')) {
      imgUrl = rel + imgUrl;
    }
    const region = pLocale.specs.region || p.en.specs.region || '';
    
    const city = getCityName(pLocale.title || p.en.title, region);
    const country = region === 'mauritius' ? (locale === 'en' ? 'Mauritius' : 'Île Maurice') : 'France';
    const locationText = city ? `${city}, ${country}` : country;
    
    const priceText = p.price ? `${p.priceCurrency === 'EUR' ? '€' : p.priceCurrency}${p.price.toLocaleString()}` : (locale === 'en' ? 'Price on Request' : 'Prix sur Demande');
    
    signatureCards += `
      <a href="./properties/${p.id}/" class="signature-card group" data-search-info="${encodeURIComponent(pLocale.paragraphs.join(' '))}">
        <div class="card-image-wrapper">
          ${imgUrl ? `<img src="${imgUrl}" class="card-img" alt="${pLocale.title}">` : ''}
          <div class="flag-strip flag-${region === 'mauritius' ? 'mu' : 'fr'}">
            ${region === 'mauritius' ? `
              <div class="flag-strip-segment segment-1"></div>
              <div class="flag-strip-segment segment-2"></div>
              <div class="flag-strip-segment segment-3"></div>
              <div class="flag-strip-segment segment-4"></div>
            ` : `
              <div class="flag-strip-segment segment-1"></div>
              <div class="flag-strip-segment segment-2"></div>
              <div class="flag-strip-segment segment-3"></div>
            `}
          </div>
          <div class="card-location-overlay">
            ${locationText}
          </div>
          <div class="card-hover-overlay">
            <div class="card-hover-circle">
              <span>${locale === 'en' ? 'View' : 'Voir'}</span>
            </div>
          </div>
        </div>
        <div class="card-info">
          <div class="card-divider-wrapper">
            <div class="card-divider-line"></div>
          </div>
          <div class="card-title-row">
            <h3 class="card-title">${pLocale.title}</h3>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="card-arrow-icon"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
          </div>
          <div class="card-specs-row">
            <span>${pLocale.specs.bedrooms || 0} ${locale === 'en' ? 'Beds' : 'Chambres'}</span>
            <span class="specs-bullet">|</span>
            <span>${region === 'mauritius' ? (locale === 'en' ? 'Mauritius' : 'Île Maurice') : 'France'}</span>
            <span class="specs-bullet">|</span>
            <span class="price-val-converted" data-price-eur="${p.price || ''}">${priceText}</span>
          </div>
        </div>
      </a>
    `;
  });

  const bodyContent = `
    <!-- Hero Section -->
    <section class="hero">
      <video autoplay muted loop playsinline preload="auto" class="hero-video-bg">
        <source src="https://res.cloudinary.com/elementary-media/video/upload/f_auto,q_auto,vc_auto,w_1920/v1769763005/worlds_apart__one_standard_full_ick3gg.mp4" type="video/mp4">
      </video>
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="mb-8">
          <p class="hero-eyebrow font-sans text-xs md:text-sm uppercase tracking-[0.4em]">${t.heroSubtitle}</p>
        </div>
        <h1 class="hero-title">${t.heroTitle}</h1>
        <p class="hero-description mt-8 font-sans font-light text-lg md:text-xl text-stone-200 max-w-xl">${t.heroDesc}</p>
        <div class="hero-ctas mt-10 flex flex-wrap gap-4 justify-center">
          <a href="./properties/" class="hero-btn-primary">${t.heroCtaPrimary}</a>
          <a href="./contact/" class="hero-btn-secondary">${t.heroCtaSecondary}</a>
        </div>
      </div>
      <div class="hero-discover-wrapper">
        <a href="#intro-section" class="hero-discover-link flex flex-col items-center gap-2 animate-bounce opacity-60">
          <span class="text-xs uppercase tracking-widest font-sans">${t.heroDiscover}</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
        </a>
      </div>
    </section>

    <!-- Intro section -->
    <section class="intro-section" id="intro-section">
      <div class="intro-container">
        <h2 class="intro-lead">${t.introLead}</h2>
        <div class="intro-divider"></div>
        <p class="intro-text">${t.introText}</p>
        <p class="intro-subtext">${t.introSubtext}</p>
      </div>
    </section>

    <!-- Signature Selection Grid (Horizontal scroll view) -->
    <section class="signature-section">
      <div class="container">
        <div class="section-hdr">
          <div>
            <span class="section-subtitle">${t.sigSubtitle}</span>
            <div class="section-title-divider"></div>
            <h2 class="section-title">${t.sigTitle}</h2>
          </div>
          <div class="scroll-indicator-wrapper hidden md:flex">
            <span>Scroll</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right animate-pulse"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
          </div>
        </div>
      </div>
      <div class="signature-scroll-wrapper">
        <div class="signature-scroll-container">
          ${signatureCards}
        </div>
      </div>
    </section>

    <!-- Showcase banner -->
    <section class="showcase-banner">
      <div class="showcase-banner-bg-wrapper">
        <img src="https://res.cloudinary.com/elementary-media/image/upload/v1782233757/routeroyal/organisations/flig032vqbk70a502bbb8on9/properties/cmpiufe7t00og02p6md73i0ab/Route%20de%20Villelaure_STONE%20INVESTMENT__MG_1835-HDR.jpg.jpg" class="showcase-banner-img" alt="Selling Distinction">
        <div class="showcase-banner-overlay"></div>
      </div>
      <div class="showcase-banner-content text-center">
        <h2 class="showcase-banner-title">${t.sellingLead}</h2>
        <p class="showcase-banner-subtitle">${t.sellingSub}</p>
        <div class="pt-8">
          <a href="./contact/" class="showcase-banner-btn">${t.sellingBtn}</a>
        </div>
      </div>
    </section>

    <!-- Expertise Section -->
    <section class="expertise-section" id="services">
      <div class="container">
        <div class="section-hdr">
          <div>
            <span class="section-subtitle">${t.expSubtitle}</span>
            <h2 class="section-title">${t.expTitle}</h2>
          </div>
        </div>
        
        <div class="expertise-grid">
          <!-- Card 01: Prestige Property Sales -->
          <div class="expertise-item-dark">
            <div class="expertise-item-top">
              <span class="expertise-num-dark">01</span>
              <div class="expertise-icon-circle">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-crown" aria-hidden="true"><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"></path><path d="M5 21h14"></path></svg>
              </div>
            </div>
            <div class="expertise-item-middle">
              <span class="expertise-sub-num">01</span>
              <h3 class="expertise-title-dark">${t.exp1Title}</h3>
            </div>
            <div class="expertise-item-bottom">
              <p class="expertise-text-dark">${t.exp1Text}</p>
            </div>
          </div>

          <!-- Card 02: Property Valuations -->
          <div class="expertise-item-light">
            <div class="expertise-item-top">
              <span class="expertise-num-light">02</span>
              <div class="expertise-icon-light">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-check" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="m9 15 2 2 4-4"></path></svg>
              </div>
            </div>
            <div class="expertise-item-content">
              <h3 class="expertise-title-light">${t.exp2Title}</h3>
              <p class="expertise-text-light">${t.exp2Text}</p>
            </div>
          </div>

          <!-- Card 03: Mauritius Investment -->
          <div class="expertise-item-light">
            <div class="expertise-item-top">
              <span class="expertise-num-light">03</span>
              <div class="expertise-icon-light">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-globe" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
              </div>
            </div>
            <div class="expertise-item-content">
              <h3 class="expertise-title-light">${t.exp3Title}</h3>
              <p class="expertise-text-light">${t.exp3Text}</p>
            </div>
          </div>

          <!-- Card 04: Architectural Properties -->
          <div class="expertise-item-light">
            <div class="expertise-item-top">
              <span class="expertise-num-light">04</span>
              <div class="expertise-icon-light">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-landmark" aria-hidden="true"><path d="M10 18v-7"></path><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"></path><path d="M14 18v-7"></path><path d="M18 18v-7"></path><path d="M3 22h18"></path><path d="M6 18v-7"></path></svg>
              </div>
            </div>
            <div class="expertise-item-content">
              <h3 class="expertise-title-light">${t.exp4Title}</h3>
              <p class="expertise-text-light">${t.exp4Text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team section -->
    <section class="team-section">
      <div class="container max-w-7xl px-6 lg:px-12">
        <div class="section-hdr" style="margin-bottom: 5rem;">
          <div>
            <span class="section-subtitle">${t.teamSubtitle}</span>
            <h2 class="section-title">${t.teamTitle}</h2>
            <p class="section-lead-desc">${t.teamSubheading}</p>
          </div>
        </div>
        
        <div class="team-grid">
          <!-- Jonathan Parker -->
          <div class="team-member-card">
            <div class="team-member-inner-grid">
              <div class="team-member-image-wrapper">
                <img src="../images/team_pierre.png" alt="Jonathan Parker" class="team-member-image">
              </div>
              <div class="team-member-info">
                <h3 class="team-member-name">Jonathan Parker</h3>
                <p class="team-member-role">${locale === 'en' ? 'Senior Property Advisor' : 'Conseiller Immobilier Senior'}</p>
                <p class="team-member-bio">${locale === 'en' 
                  ? "Combines local expertise with international market knowledge to deliver a seamless buying and selling experience."
                  : "Combine expertise locale et connaissance du marché international pour offrir une expérience d'achat et de vente fluide."
                }</p>
                <div class="team-member-contacts">
                  <a href="mailto:j.parker@aureliaestates.com">j.parker@aureliaestates.com</a>
                  <a href="tel:+000000000000">+00 0000 000000</a>
                </div>
              </div>
            </div>
          </div>

          <!-- Sophia Laurent -->
          <div class="team-member-card">
            <div class="team-member-inner-grid">
              <div class="team-member-image-wrapper">
                <img src="../images/team_noel.png" alt="Sophia Laurent" class="team-member-image">
              </div>
              <div class="team-member-info">
                <h3 class="team-member-name">Sophia Laurent</h3>
                <p class="team-member-role">${locale === 'en' ? 'Senior Property Advisor' : 'Conseillère Immobilière Senior'}</p>
                <p class="team-member-bio">${locale === 'en'
                  ? "Combines local expertise with international market knowledge to deliver a seamless buying and selling experience."
                  : "Combine expertise locale et connaissance du marché international pour offrir une expérience d'achat et de vente fluide."
                }</p>
                <div class="team-member-contacts">
                  <a href="mailto:s.laurent@aureliaestates.com">s.laurent@aureliaestates.com</a>
                  <a href="tel:+000000000000">+00 0000 000000</a>
                </div>
              </div>
            </div>
          </div>

          <!-- Daniel Mercer -->
          <div class="team-member-card">
            <div class="team-member-inner-grid">
              <div class="team-member-image-wrapper">
                <img src="../images/team_bertrand.png" alt="Daniel Mercer" class="team-member-image">
              </div>
              <div class="team-member-info">
                <h3 class="team-member-name">Daniel Mercer</h3>
                <p class="team-member-role">${locale === 'en' ? 'Senior Property Advisor' : 'Conseiller Immobilier Senior'}</p>
                <p class="team-member-bio">${locale === 'en'
                  ? "Combines local expertise with international market knowledge to deliver a seamless buying and selling experience."
                  : "Combine expertise locale et connaissance du marché international pour offrir une expérience d'achat et de vente fluide."
                }</p>
                <div class="team-member-contacts">
                  <a href="mailto:d.mercer@aureliaestates.com">d.mercer@aureliaestates.com</a>
                  <a href="tel:+000000000000">+00 0000 000000</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Consultation banner -->
    <section class="consultation-section">
      <div class="container max-w-4xl text-center">
        <h2>${t.consultTitle}</h2>
        <p>${t.consultText}</p>
        <div class="consultation-btns">
          <a href="./contact/" class="btn-premium-dark">${t.consultBtnContact}</a>
          <a href="./properties/" class="btn-premium-outline">${t.consultBtnProps}</a>
        </div>
      </div>
    </section>
  `;

  return compileTemplate(locale === 'en' ? 'Home' : 'Accueil', bodyContent, locale, 1, '');
}

// Generate the About page
function generateAbout(locale) {
  const t = {
    en: {
      established: 'Est. 2008',
      title: 'The Firm',
      subtitle: 'Crafted Around Trust',
      bannerText: 'Quality always comes before quantity.',
      standardEyebrow: 'Our Philosophy',
      standardTitle: 'Our Commitments',
      privateOfficeEyebrow: 'Private Office',
      privateOfficeTitle: 'Begin Your <span class="italic text-stone-600">Legacy</span>',
      privateOfficeDesc: 'Whether you are acquiring, selling, or investing, our advisors are ready to guide your next chapter.',
      btnContact: 'Speak With an Advisor',
      btnCollection: 'Explore Properties',
      
      // Philosophy Timeline Items
      timelineItems: [
        {
          tag: 'Curation',
          title: 'Thoughtful Curation',
          desc: "Every property is assessed for design quality, location, lifestyle, and future value.",
          image: 'https://res.cloudinary.com/elementary-media/image/upload/v1772711298/damodash_minimal_interior_looking_our_onto_the_beach_in_mauri_d0bc9fd7-c734-40b3-86ee-bce9f921f258_1_u4talg.png',
          caption: 'Thoughtful Curation'
        },
        {
          tag: 'Presentation',
          title: 'Exceptional Presentation',
          desc: 'Every property is assessed for design quality, location, lifestyle, and future value.',
          image: 'https://res.cloudinary.com/elementary-media/image/upload/v1772711530/damodash_view_of_Provence_from_beautiful_old_stone_windows_8k_bea5f924-6796-4177-bf08-65806b649580_3_i0qe6c.png',
          caption: 'Exceptional Presentation'
        },
        {
          tag: 'Assistance',
          title: 'Personal Assistance',
          desc: 'Every property is assessed for design quality, location, lifestyle, and future value.',
          image: 'https://res.cloudinary.com/elementary-media/image/upload/v1772712224/damodash_a_beautiful_binder_and_contract_on_a_desk_in_a_beaut_d67003a6-00f9-4c8a-a8ec-d2c1d8153a19_0_yqr529.png',
          caption: 'Personal Assistance'
        },
        {
          tag: 'Appreciation',
          title: 'Architectural Appreciation',
          desc: 'Every property is assessed for design quality, location, lifestyle, and future value.',
          image: 'https://res.cloudinary.com/elementary-media/image/upload/v1772712402/damodash_architectural_masterpiece_in_provence_france_--v_7_9e30d5b2-8f58-4f98-849a-7d1d0f3d92b8_1_h0j8zg.png',
          caption: 'Architectural Appreciation'
        }
      ],
      
      // Commitments List
      commitments: [
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-eye"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
          title: 'Transparency',
          desc: 'Open and clear communication throughout every stage of the transaction.'
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-award"><circle cx="12" cy="8" r="7"/><path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.12"/></svg>`,
          title: 'Excellence',
          desc: 'A standard of service that consistently exceeds expectations.'
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-check"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
          title: 'Discretion',
          desc: 'Absolute confidentiality for our clients and their assets.'
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-zap"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
          title: 'Innovation',
          desc: 'Utilising modern technology and marketing to showcase our properties.'
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-globe"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
          title: 'Global Reach',
          desc: 'Connecting properties with qualified international buyers.'
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
          title: 'Client Care',
          desc: 'Dedicated support tailored to your unique requirements and goals.'
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-scale"><path d="m16 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/></svg>`,
          title: 'Integrity',
          desc: 'An unwavering commitment to honest and ethical practice.'
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trending-up"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
          title: 'Results',
          desc: 'Achieving success through strategic negotiation and marketing.'
        }
      ]
    },
    fr: {
      established: 'Depuis 2008',
      title: 'La Marque',
      subtitle: 'Fondé sur la Confiance',
      bannerText: 'La qualité prime toujours sur la quantité.',
      standardEyebrow: 'Notre Philosophie',
      standardTitle: 'Nos Engagements',
      privateOfficeEyebrow: 'Cabinet Privé',
      privateOfficeTitle: 'Commencez Votre <span class="italic text-stone-600">Histoire</span>',
      privateOfficeDesc: 'Que vous soyez dans une démarche d\'acquisition, de vente ou d\'investissement, nos conseillers sont prêts à guider votre prochain chapitre.',
      btnContact: 'Parler avec un Conseiller',
      btnCollection: 'Explorer les Propriétés',
      
      // Philosophy Timeline Items
      timelineItems: [
        {
          tag: 'Sélection',
          title: 'Sélection Rigoureuse',
          desc: "Chaque propriété est évaluée pour la qualité de son design, son emplacement, son style de vie et sa valeur future.",
          image: 'https://res.cloudinary.com/elementary-media/image/upload/v1772711298/damodash_minimal_interior_looking_our_onto_the_beach_in_mauri_d0bc9fd7-c734-40b3-86ee-bce9f921f258_1_u4talg.png',
          caption: 'Sélection Rigoureuse'
        },
        {
          tag: 'Présentation',
          title: 'Présentation d\'Exception',
          desc: 'Chaque propriété est évaluée pour la qualité de son design, son emplacement, son style de vie et sa valeur future.',
          image: 'https://res.cloudinary.com/elementary-media/image/upload/v1772711530/damodash_view_of_Provence_from_beautiful_old_stone_windows_8k_bea5f924-6796-4177-bf08-65806b649580_3_i0qe6c.png',
          caption: 'Présentation d\'Exception'
        },
        {
          tag: 'Accompagnement',
          title: 'Accompagnement Personnalisé',
          desc: 'Chaque propriété est évaluée pour la qualité de son design, son emplacement, son style de vie et sa valeur future.',
          image: 'https://res.cloudinary.com/elementary-media/image/upload/v1772712224/damodash_a_beautiful_binder_and_contract_on_a_desk_in_a_beaut_d67003a6-00f9-4c8a-a8ec-d2c1d8153a19_0_yqr529.png',
          caption: 'Accompagnement Personnalisé'
        },
        {
          tag: 'Appréciation',
          title: 'Appréciation Architecturale',
          desc: 'Chaque propriété est évaluée pour la qualité de son design, son emplacement, son style de vie et sa valeur future.',
          image: 'https://res.cloudinary.com/elementary-media/image/upload/v1772712402/damodash_architectural_masterpiece_in_provence_france_--v_7_9e30d5b2-8f58-4f98-849a-7d1d0f3d92b8_1_h0j8zg.png',
          caption: 'Appréciation Architecturale'
        }
      ],
      
      // Commitments List
      commitments: [
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-eye"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
          title: 'Transparence',
          desc: 'Une communication claire et ouverte à chaque étape de la transaction.'
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-award"><circle cx="12" cy="8" r="7"/><path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.12"/></svg>`,
          title: 'Excellence',
          desc: 'Un standard of service qui dépasse constamment les attentes.'
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-check"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
          title: 'Discrétion',
          desc: 'Une confidentialité absolue pour nos clients et leur patrimoine.'
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-zap"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
          title: 'Innovation',
          desc: 'L\'utilisation de technologies et de stratégies marketing modernes pour valoriser nos biens.'
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-globe"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
          title: 'Portée Globale',
          desc: 'Mise en relation des propriétés avec des acquéreurs internationaux qualifiés.'
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
          title: 'Service Client',
          desc: 'Un accompagnement dédié et adapté à vos besoins et objectifs uniques.'
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-scale"><path d="m16 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/></svg>`,
          title: 'Intégrité',
          desc: 'Un engagement inébranlable pour une pratique honnête et éthique.'
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trending-up"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
          title: 'Résultats',
          desc: 'Atteindre le succès par une négociation stratégique et un marketing ciblé.'
        }
      ]
    }
  }[locale];


  let timelineHtml = '';
  t.timelineItems.forEach((item, idx) => {
    timelineHtml += `
      <div class="philosophy-item ${idx === 0 ? 'active' : ''}" data-index="${idx}">
        <span class="philosophy-item-tag">${item.tag}</span>
        <h3 class="philosophy-item-title">${item.title}</h3>
        <p class="philosophy-item-desc">${item.desc}</p>
      </div>
    `;
  });

  let imagesHtml = '';
  t.timelineItems.forEach((item, idx) => {
    imagesHtml += `
      <img src="${item.image}" alt="${item.caption}" class="philosophy-img ${idx === 0 ? 'active-img' : 'hidden-img'}" data-index="${idx}">
    `;
  });

  let commitmentsHtml = '';
  t.commitments.forEach(c => {
    commitmentsHtml += `
      <div class="commitment-card">
        ${c.icon}
        <h4 class="commitment-card-title">${c.title}</h4>
        <p class="commitment-card-desc">${c.desc}</p>
      </div>
    `;
  });

  const content = `
    <!-- Header Hero -->
    <header class="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-stone-900" style="position:relative; min-height:85vh; display:flex; align-items:center; justify-content:center; overflow:hidden;">
      <div class="absolute inset-0" style="position:absolute; inset:0; z-index:1;">
        <img src="https://res.cloudinary.com/elementary-media/image/upload/v1772710942/damodash_luxury_real_estate_in_provence_france_editorial_8k_p_ee1096af-06e9-4e5c-a27f-d98428fdfa1c_2_nii047.png" alt="Aurelia Luxury Estates" class="object-cover" style="width:100%; height:100%; object-fit:cover; opacity:0.5;">
      </div>
      <div class="absolute inset-0 bg-stone-900/50" style="position:absolute; inset:0; background-color:rgba(28, 25, 23, 0.4); z-index:2;"></div>
      <div class="relative z-10 text-center space-y-8 px-6 max-w-4xl" style="position:relative; z-index:3; text-align:center; max-width:56rem; padding:0 1.5rem; display:flex; flex-direction:column; gap:1.5rem; align-items:center;">
        <p class="hero-eyebrow" style="margin-bottom:0.5rem;">${t.established}</p>
        <h1 class="hero-title" style="margin:0;">${t.title}</h1>
        <p class="hero-description" style="margin:0 auto; max-width:38rem;">${t.subtitle}</p>
      </div>
      <div class="absolute bottom-12 animate-bounce text-stone-300" style="position:absolute; bottom:3rem; z-index:3; color:#d6d3d1;">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-down"><line x1="12" x2="12" y1="5" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
      </div>
    </header>

    <!-- Section 1: Full Banner -->
    <section style="padding: 6rem 0;">
      <div class="container" style="padding:0;">
        <div style="position:relative; width:100%; aspect-ratio:21/9; overflow:hidden; background-color:#1c1917;">
          <img src="https://res.cloudinary.com/elementary-media/image/upload/v1772711298/damodash_minimal_interior_looking_our_onto_the_beach_in_mauri_d0bc9fd7-c734-40b3-86ee-bce9f921f258_1_u4talg.png" alt="Aurelia Luxury Estates - Luxury real estate" style="width:100%; height:100%; object-fit:cover; opacity:0.9; filter:grayscale(100%); transition: all 1s ease;" onmouseover="this.style.opacity='1'; this.style.filter='grayscale(0%)'" onmouseout="this.style.opacity='0.9'; this.style.filter='grayscale(100%)'">
          <div style="position:absolute; inset:0; background-color:rgba(28,25,23,0.3); pointer-events:none;"></div>
          <div style="position:absolute; inset:0; display:flex; items-center:center; align-items:center; justify-content:center; pointer-events:none;">
            <p style="font-family:var(--font-serif); font-size:clamp(2rem, 5vw, 4.5rem); color:#fff; font-style:italic; text-align:center; margin:0;">${t.bannerText}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: Interactive Philosophy Timeline -->
    <section class="philosophy-section">
      <div class="container">
        <div class="mb-24" style="max-width:48rem; margin-bottom:6rem;">
          <h2 style="font-family:var(--font-serif); font-size:clamp(2.5rem, 5vw, 3.5rem); color:#1c1917; margin-bottom:2rem;">${locale === 'en' ? 'The Art of Selection' : "L'art de la sélection"}</h2>
          <p style="font-family:var(--font-sans); color:#57534e; font-size:1.15rem; font-weight:300;">
            ${locale === 'en' 
              ? 'What is rare is precious. Each property we represent is chosen with care and given the time, attention and discretion it deserves.'
              : 'Ce qui est rare est précieux. Chaque propriété que nous représentons est choisie avec soin et reçoit le temps, l’attention et la discrétion qu’elle mérite.'}
          </p>
        </div>
        <div class="philosophy-grid">
          <div class="philosophy-left">
            <div class="philosophy-image-container">
              ${imagesHtml}
              <div class="philosophy-caption-box">
                <p id="philosophy-active-caption">${t.timelineItems[0].caption}</p>
              </div>
            </div>
          </div>
          <div class="philosophy-right" id="philosophy-items-container">
            ${timelineHtml}
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Commitments Standard Grid -->
    <section style="background-color:#1c1917; padding:8rem 0; color:#fff;">
      <div class="container">
        <div style="text-align:center; margin-bottom:5rem;">
          <span style="font-family:var(--font-sans); color:#a8a29e; text-transform:uppercase; letter-spacing:0.3em; font-size:0.8rem; font-weight:500;">${t.standardEyebrow}</span>
          <h2 style="font-family:var(--font-serif); font-size:clamp(2.2rem, 4vw, 3.2rem); color:#fff; margin-top:1.5rem; font-style:italic; font-weight:300;">${t.standardTitle}</h2>
        </div>
        <div class="commitments-grid">
          ${commitmentsHtml}
        </div>
      </div>
    </section>

    <!-- Section 4: Private Office CTA -->
    <section style="padding: 10rem 0; background-color:#f5f5f4; position:relative; overflow:hidden; display:flex; align-items:center; justify-content:center;">
      <div class="cta-spinner" style="position:absolute; top:50%; left:50%; width:60vw; height:60vw; border:1px solid #e7e5e4; border-radius:50%; opacity:0.2; pointer-events:none;"></div>
      <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); width:40vw; height:40vw; border:1px solid #e7e5e4; border-radius:50%; opacity:0.4; pointer-events:none;"></div>
      <div class="container" style="position:relative; z-index:10; max-width:42rem; text-align:center; display:flex; flex-direction:column; gap:2rem; align-items:center;">
        <p style="font-family:var(--font-sans); font-size:0.75rem; text-transform:uppercase; letter-spacing:0.4em; color:#78716c; font-weight:500; margin:0;">${t.privateOfficeEyebrow}</p>
        <h2 style="font-family:var(--font-serif); font-size:clamp(2.5rem, 5vw, 4rem); color:#1c1917; line-height:1; margin:0;">${t.privateOfficeTitle}</h2>
        <p style="font-family:var(--font-sans); font-weight:300; color:#57534e; font-size:1.1rem; line-height:1.7; margin:0 auto; max-width:32rem;">${t.privateOfficeDesc}</p>
        <div style="display:flex; flex-direction:column; gap:1.5rem; width:100%; justify-content:center; margin-top:1.5rem;" class="md:flex-row">
          <a class="btn-dark" href="../contact/" style="padding: 1.2rem 3rem; text-align:center; display:inline-block; font-size:0.75rem; text-transform:uppercase; letter-spacing:0.15em; font-weight:500; background-color:#1c1917; color:#fff;">${t.btnContact}</a>
          <a class="btn-outline" href="../properties/" style="padding: 1.2rem 3rem; text-align:center; display:inline-block; font-size:0.75rem; text-transform:uppercase; letter-spacing:0.15em; font-weight:500; border:1px solid #1c1917; color:#1c1917; background:transparent;">${t.btnCollection}</a>
        </div>
      </div>
    </section>
  `;
  return compileTemplate(locale === 'en' ? 'The Firm' : 'Le Cabinet', content, locale, 2, 'about/');
}

// Generate the Valuations page
function generateValuations(locale) {
  const t = {
    en: {
      eyebrow: 'Strategic Advisory',
      title: 'Precision & Value',
      subtitle: 'Independent advice supported by market knowledge and detailed analysis.',
      
      scienceTitle: 'The Science of <br><span class="italic text-stone-500">Evaluation</span>',
      scienceP1: 'A precise valuation acts as the cornerstone of a successful transaction. It bridges the gap between market reality and the unique narrative of your property.',
      scienceP2: 'Our approach is data-driven yet human-centric. We verify every estimate against realized sales, ensuring that when we speak of value, we speak of certainty.',
      scienceQuote: '"The majority of our transactions align perfectly with our initial estimates. This precision is why our clients trust us with their legacy."',
      
      methodologyEyebrow: 'Methodology',
      methodologyTitle: 'The Anatomy of Value',
      methodologyItems: [
        {
          num: '01',
          title: 'Context & Location',
          desc: 'Evaluating surroundings, accessibility, and long-term demand.',
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin methodology-icon"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>`
        },
        {
          num: '02',
          title: 'Property Character',
          desc: 'Assessing design, condition, architecture, and uniqueness.',
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sliders methodology-icon"><line x1="4" x2="4" y1="21" y2="14"></line><line x1="4" x2="4" y1="10" y2="3"></line><line x1="12" x2="12" y1="21" y2="12"></line><line x1="12" x2="12" y1="8" y2="3"></line><line x1="20" x2="20" y1="21" y2="16"></line><line x1="20" x2="20" y1="12" y2="3"></line><line x1="2" x2="6" y1="14" y2="14"></line><line x1="10" x2="14" y1="8" y2="8"></line><line x1="18" x2="22" y1="16" y2="16"></line></svg>`
        },
        {
          num: '03',
          title: 'Market Analysis',
          desc: 'Comparing current sales, trends, and buyer activity.',
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search methodology-icon"><circle cx="11" cy="11" r="8"></circle><line x1="21" x2="16.65" y1="21" y2="16.65"></line></svg>`
        },
        {
          num: '04',
          title: 'Buyer Behaviour',
          desc: 'Understanding demand, expectations, and purchasing patterns.',
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-smile methodology-icon"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" x2="9.01" y1="9" y2="9"></line><line x1="15" x2="15.01" y1="9" y2="9"></line></svg>`
        }
      ],
      
      exclusivityEyebrow: 'Sole Agent Contract',
      exclusivityTitle: 'The Power of Exclusivity',
      exclusivityDesc: 'The benefits of an exclusive mandate are often overlooked, yet they are the catalyst for exceptional results. We owe you success.',
      
      cards: [
        {
          badge: 'Our Obligation',
          title: 'Commitment',
          items: [
            'Dedicated strategy and premium marketing.'
          ]
        },
        {
          badge: 'Buyer Perception',
          title: 'Confidence',
          items: [
            'Transparent communication and trusted guidance.'
          ]
        },
        {
          badge: 'Proven Outcomes',
          title: 'Results',
          items: [
            'Focused negotiation designed to maximise value.'
          ]
        }
      ],
      
      ctaTitle: 'Request a Confidential Valuation',
      ctaDesc: 'We invite you to contact us for a confidential assessment of your property.',
      ctaBtn: 'Request Valuation'
    },
    fr: {
      eyebrow: 'Conseil Stratégique',
      title: 'Précision & Valeur',
      subtitle: 'Un conseil indépendant appuyé par une connaissance approfondie du marché et une analyse détaillée.',
      
      scienceTitle: 'L\'art de <br><span class="italic text-stone-500">l\'estimation</span>',
      scienceP1: 'Une estimation précise est le point de départ d\'une transaction réussie. Elle permet de relier la réalité du marché au caractère, à l\'adresse et au potentiel de votre propriété.',
      scienceP2: 'Notre approche associe l\'analyse du marché à une lecture attentive de chaque propriété. L\'estimation s\'appuie sur des ventes réalisées, afin d\'établir une valeur juste, solide et défendable.',
      scienceQuote: '« La plupart de nos transactions confirment nos estimations initiales. Cette précision fonde la confiance de nos clients lorsqu\'ils nous confient une part de leur patrimoine. »',
      
      methodologyEyebrow: 'Méthodologie',
      methodologyTitle: 'L\'Anatomie de la Valeur',
      methodologyItems: [
        {
          num: '01',
          title: 'Contexte et emplacement',
          desc: 'Évaluation de l\'environnement, de l\'accessibilité et de la demande à long terme.',
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin methodology-icon"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>`
        },
        {
          num: '02',
          title: 'Caractère du bien',
          desc: 'Analyse du design, de l\'état, de l\'architecture et de la singularité.',
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sliders methodology-icon"><line x1="4" x2="4" y1="21" y2="14"></line><line x1="4" x2="4" y1="10" y2="3"></line><line x1="12" x2="12" y1="21" y2="12"></line><line x1="12" x2="12" y1="8" y2="3"></line><line x1="20" x2="20" y1="21" y2="16"></line><line x1="20" x2="20" y1="12" y2="3"></line><line x1="2" x2="6" y1="14" y2="14"></line><line x1="10" x2="14" y1="8" y2="8"></line><line x1="18" x2="22" y1="16" y2="16"></line></svg>`
        },
        {
          num: '03',
          title: 'Analyse du marché',
          desc: 'Comparaison des ventes récentes, des tendances et de l\'activité des acheteurs.',
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search methodology-icon"><circle cx="11" cy="11" r="8"></circle><line x1="21" x2="16.65" y1="21" y2="16.65"></line></svg>`
        },
        {
          num: '04',
          title: 'Comportement des acheteurs',
          desc: 'Compréhension de la demande, des attentes et des comportements d\'achat.',
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-smile methodology-icon"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" x2="9.01" y1="9" y2="9"></line><line x1="15" x2="15.01" y1="9" y2="9"></line></svg>`
        }
      ],
      
      exclusivityEyebrow: 'Mandat Exclusif',
      exclusivityTitle: 'La Force de l\'Exclusivité',
      exclusivityDesc: 'Les avantages d\'un mandat exclusif sont souvent méconnus, ils sont pourtant le moteur de résultats exceptionnels. Nous vous devons la réussite.',
      
      cards: [
        {
          badge: 'Obligation',
          title: 'Engagement',
          items: [
            'Stratégie dédiée et marketing de prestige.'
          ]
        },
        {
          badge: 'Perception de l\'Acquéreur',
          title: 'Confiance',
          items: [
            'Communication transparente et conseils de confiance.'
          ]
        },
        {
          badge: 'Résultats Validés',
          title: 'Résultats',
          items: [
            'Négociation ciblée visant à maximiser la valeur.'
          ]
        }
      ],
      
      ctaTitle: 'Demander une Estimation Confidentielle',
      ctaDesc: 'Nous vous invitons à nous contacter pour une estimation confidentielle de votre propriété.',
      ctaBtn: 'Demander une Estimation'
    }
  }[locale];

  let methodologyHtml = '';
  t.methodologyItems.forEach(item => {
    methodologyHtml += `
      <div class="methodology-cell">
        <span class="methodology-num">${item.num}</span>
        ${item.icon}
        <h4 style="font-family:var(--font-serif); font-size:1.5rem; color:#1c1917; margin-bottom:1rem; font-weight:600;">${item.title}</h4>
        <p style="font-family:var(--font-sans); color:#57534e; font-size:0.875rem; line-height:1.7; font-weight:300;">${item.desc}</p>
      </div>
    `;
  });

  let cardsHtml = '';
  t.cards.forEach(card => {
    let listHtml = '';
    card.items.forEach(li => {
      listHtml += `
        <li class="exclusivity-item">
          <div class="exclusivity-dot"></div>
          <span class="exclusivity-text">${li}</span>
        </li>
      `;
    });
    
    cardsHtml += `
      <div class="exclusivity-card">
        <div class="exclusivity-card-header">
          <span class="exclusivity-card-badge">${card.badge}</span>
          <h4 class="exclusivity-card-title">${card.title}</h4>
        </div>
        <ul class="exclusivity-list">
          ${listHtml}
        </ul>
      </div>
    `;
  });

  const content = `
    <!-- Header Hero -->
    <header class="relative w-full h-[85vh] overflow-hidden bg-stone-900" style="position:relative; height:80vh; display:flex; align-items:center; justify-content:center; overflow:hidden;">
      <div class="absolute inset-0" style="position:absolute; inset:0; z-index:1;">
        <img src="https://res.cloudinary.com/elementary-media/image/upload/v1769766718/Generated_Image_January_30_2026_-_1_49PM_vdtcoc.jpg" alt="Strategic Advisory" class="object-cover" style="width:100%; height:100%; object-fit:cover; opacity:0.4;">
      </div>
      <div class="absolute inset-0 bg-stone-900/50" style="position:absolute; inset:0; background-color:rgba(28, 25, 23, 0.4); z-index:2;"></div>
      <div class="container text-center" style="position:relative; z-index:3; display:flex; flex-direction:column; gap:1.5rem; align-items:center; max-width:48rem;">
        <span style="font-family:var(--font-sans); color:#d6d3d1; text-transform:uppercase; letter-spacing:0.3em; font-size:0.8rem; font-weight:500;">${t.eyebrow}</span>
        <h1 style="font-family:var(--font-serif); font-size:clamp(3rem, 6vw, 5.5rem); color:#fff; font-weight:300; margin:0; line-height:1.1;">${t.title}</h1>
        <p style="font-family:var(--font-sans); color:#d6d3d1; font-weight:300; font-size:1.1rem; line-height:1.7; margin:0; max-width:32rem;">${t.subtitle}</p>
      </div>
    </header>

    <!-- Section 2: The Science of Evaluation -->
    <section style="padding:8rem 0; background-color:#fff;">
      <div class="container">
        <div class="contact-layout">
          <div style="position:sticky; top:120px;">
            <span style="display:block; width:3rem; height:2px; background-color:#1c1917; margin-bottom:2rem;"></span>
            <h2 style="font-family:var(--font-serif); font-size:clamp(2.5rem, 5vw, 3.5rem); color:#1c1917; line-height:1.2; margin:0;">${t.scienceTitle}</h2>
          </div>
          <div style="display:flex; flex-direction:column; gap:2.5rem;">
            <p style="font-family:var(--font-sans); color:#57534e; font-size:1.15rem; font-weight:300; line-height:1.8;">${t.scienceP1}</p>
            <p style="font-family:var(--font-sans); color:#57534e; font-size:1.15rem; font-weight:300; line-height:1.8;">${t.scienceP2}</p>
            <div class="valuations-quote-box">${t.scienceQuote}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Methodology Anatomy of Value -->
    <section style="padding:8rem 0; border-top:1px solid #e7e5e4; background-color:#fff;">
      <div class="container">
        <div style="text-align:center; margin-bottom:6rem;">
          <span style="font-family:var(--font-sans); color:#a8a29e; text-transform:uppercase; letter-spacing:0.3em; font-size:0.8rem; font-weight:500;">${t.methodologyEyebrow}</span>
          <h3 style="font-family:var(--font-serif); font-size:clamp(2.2rem, 4vw, 3rem); color:#1c1917; margin-top:1rem; font-weight:300;">${t.methodologyTitle}</h3>
        </div>
        <div class="valuations-methodology-grid">
          ${methodologyHtml}
        </div>
      </div>
    </section>

    <!-- Section 4: Sole Agent Contract Exclusivity -->
    <section style="background-color:#1c1917; padding:8rem 0; color:#fff;">
      <div class="container">
        <div style="border-bottom:1px solid #292524; padding-bottom:3rem; margin-bottom:5rem; display:flex; flex-direction:column; justify-content:space-between; gap:2rem;" class="md:flex-row md:items-end">
          <div style="max-width:36rem;">
            <span style="font-family:var(--font-sans); color:#a8a29e; text-transform:uppercase; letter-spacing:0.3em; font-size:0.8rem; font-weight:500;">${t.exclusivityEyebrow}</span>
            <h3 style="font-family:var(--font-serif); font-size:clamp(2.5rem, 5vw, 3.8rem); color:#fff; margin-top:1.5rem; line-height:1.1; font-weight:300;">${t.exclusivityTitle}</h3>
          </div>
          <p style="font-family:var(--font-sans); color:#a8a29e; font-size:0.875rem; font-weight:300; line-height:1.7; max-width:24rem; margin:0;" class="md:text-right">${t.exclusivityDesc}</p>
        </div>
        <div class="exclusivity-grid">
          ${cardsHtml}
        </div>
      </div>
    </section>

    <!-- Section 5: Begin Conversation CTA -->
    <section style="padding:10rem 0; background-color:#f5f5f4; position:relative; overflow:hidden; display:flex; align-items:center; justify-content:center;">
      <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); font-family:var(--font-serif); font-size:20vw; color:#e7e5e4; opacity:0.4; font-style:italic; font-weight:300; pointer-events:none; select-none:none;">Value</div>
      <div class="container" style="position:relative; z-index:10; max-width:42rem; text-align:center; display:flex; flex-direction:column; gap:2rem; align-items:center;">
        <h2 style="font-family:var(--font-serif); font-size:clamp(2.5rem, 5vw, 4rem); color:#1c1917; margin:0;">${t.ctaTitle}</h2>
        <p style="font-family:var(--font-sans); font-weight:300; color:#57534e; font-size:1.15rem; line-height:1.7; margin:0 auto; max-width:32rem;">${t.ctaDesc}</p>
        <div style="margin-top:1.5rem;">
          <a class="btn-dark" href="../contact/" style="padding: 1.2rem 3.5rem; text-align:center; display:inline-block; font-size:0.75rem; text-transform:uppercase; letter-spacing:0.15em; font-weight:500; background-color:#1c1917; color:#fff;">${t.ctaBtn}</a>
        </div>
      </div>
    </section>
  `;
  return compileTemplate(t.title, content, locale, 2, 'valuations/');
}

// Generate the Contact page
function generateContact(locale) {
  const t = {
    en: {
      title: 'Contact Us',
      subtitle: 'Speak with an advisor about your real estate plans. Our team is available for confidential guidance.',
      hqTitle: 'Aurelia Luxury Estates Headquarters',
      hqAddr: '64, rue Sainte<br>13001 Marseille - France',
      hqPhone: '+33 4 88 04 38 07',
      ioTitle: 'Indian Ocean Office',
      ioAddr: 'Black River Gorges<br>90403 Grande Rivière, Mauritius',
      partnersTitle: 'Our Partners',
      formTitle: 'Drop Us A Line',
      
      placeholderName: 'Name*',
      placeholderEmail: 'Email*',
      placeholderPhone: 'Phone Number',
      placeholderSubject: 'Subject',
      placeholderRef: 'Property Reference (Optional)',
      placeholderMessage: 'Message',
      
      checkboxPrivacy: 'I agree to the privacy policy. *',
      checkboxNewsletter: 'I authorize Aurelia Luxury Estates to contact me by email (selection of properties, newsletters, email alerts)',
      gdprNotice: '* The information collected is necessary for Aurelia Luxury Estates to answer your request. You can read our privacy notice by clicking on the link above. At any time, you have the right to access, modify and delete your data.',
      btn: 'Send Message',
      
      partners: [
        {
          name: 'Pierre Monville',
          role: 'Founder & Managing Director',
          email: 'p.monville@aureliaestates.com',
          phone: '+33 6 16 64 16 04',
          img: 'https://res.cloudinary.com/elementary-media/image/upload/v1772710329/Pierre_Monville_Mauritius_m0hy0d.png'
        },
        {
          name: 'Noël Castinel',
          role: 'Provence',
          email: 'n.castinel@aureliaestates.com',
          phone: '+33 6 12 56 46 20',
          img: 'https://res.cloudinary.com/elementary-media/image/upload/v1772710332/Noel_Castinel_Provence_m5rphc.png'
        },
        {
          name: 'Bertrand Meunier',
          role: 'Mauritius',
          email: 'b.meunier@aureliaestates.com',
          phone: '+230 54 93 95 90',
          img: 'https://res.cloudinary.com/elementary-media/image/upload/v1772710340/Bertrand_Meunier_Mauritius_biwlyu.png'
        }
      ]
    },
    fr: {
      title: 'Nous Contacter',
      subtitle: 'Échangez avec un conseiller sur vos projets immobiliers. Notre équipe est à votre disposition pour un accompagnement confidentiel.',
      hqTitle: 'Siège Social Aurelia Luxury Estates',
      hqAddr: '64, rue Sainte<br>13001 Marseille - France',
      hqPhone: '+33 4 88 04 38 07',
      ioTitle: 'Bureau Océan Indien',
      ioAddr: 'Black River Gorges<br>90403 Grande Rivière, Maurice',
      partnersTitle: 'Nos Associés',
      formTitle: 'Écrivez-nous',
      
      placeholderName: 'Nom*',
      placeholderEmail: 'Email*',
      placeholderPhone: 'Numéro de Téléphone',
      placeholderSubject: 'Sujet',
      placeholderRef: 'Référence du Bien (Optionnel)',
      placeholderMessage: 'Message',
      
      checkboxPrivacy: 'J\'accepte la politique de confidentialité. *',
      checkboxNewsletter: 'J\'autorise Aurelia Luxury Estates à me contacter par e-mail (sélection de propriétés, lettres d\'information, alertes e-mail)',
      gdprNotice: '* Les informations recueillies sont nécessaires au traitement de votre demande par Aurelia Luxury Estates. Vous pouvez consulter notre politique de confidentialité en cliquant sur le lien ci-dessus. Vous disposez à tout moment d\'un droit d\'accès, de rectification et de suppression.',
      btn: 'Envoyer le Message',
      
      partners: [
        {
          name: 'Pierre Monville',
          role: 'Associé Fondateur & Directeur',
          email: 'p.monville@aureliaestates.com',
          phone: '+33 6 16 64 16 04',
          img: 'https://res.cloudinary.com/elementary-media/image/upload/v1772710329/Pierre_Monville_Mauritius_m0hy0d.png'
        },
        {
          name: 'Noël Castinel',
          role: 'Provence',
          email: 'n.castinel@aureliaestates.com',
          phone: '+33 6 12 56 46 20',
          img: 'https://res.cloudinary.com/elementary-media/image/upload/v1772710332/Noel_Castinel_Provence_m5rphc.png'
        },
        {
          name: 'Bertrand Meunier',
          role: 'Maurice',
          email: 'b.meunier@aureliaestates.com',
          phone: '+230 54 93 95 90',
          img: 'https://res.cloudinary.com/elementary-media/image/upload/v1772710340/Bertrand_Meunier_Mauritius_biwlyu.png'
        }
      ]
    }
  }[locale];

  let partnersHtml = '';
  t.partners.forEach(p => {
    partnersHtml += `
      <div class="partner-card">
        <div class="partner-img-wrapper">
          <img src="${p.img}" alt="${p.name}" class="partner-img">
        </div>
        <div class="partner-info">
          <h4 class="partner-name">${p.name}</h4>
          <span class="partner-role">${p.role}</span>
          <div class="partner-contact-item" style="margin-bottom:0.25rem;">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
            <a href="mailto:${p.email}">${p.email}</a>
          </div>
          <div class="partner-contact-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            <a href="tel:${p.phone.replace(/\s+/g, '')}">${p.phone}</a>
          </div>
        </div>
      </div>
    `;
  });

  const content = `
    <section style="padding: 8rem 0; background-color:#fff;">
      <div class="container">
        <!-- Header title block -->
        <div class="contact-header">
          <h1 style="font-family:var(--font-serif); font-size:clamp(2.5rem, 5vw, 4rem); color:#1c1917; margin-bottom:1.5rem;">${t.title}</h1>
          <p style="font-family:var(--font-sans); color:#57534e; font-size:1.15rem; font-weight:300; max-width:42rem; line-height:1.7;">${t.subtitle}</p>
        </div>

        <div class="contact-layout">
          <!-- Left Column: Info & Partners -->
          <div style="display:flex; flex-direction:column; gap:4rem;">
            <!-- Offices Info -->
            <div style="display:grid; grid-template-columns:1fr; gap:3rem;" class="sm:grid-cols-2">
              <div>
                <h3 style="font-family:var(--font-serif); font-size:1.25rem; font-weight:600; color:#1c1917; margin-bottom:1rem;">${t.hqTitle}</h3>
                <p style="font-family:var(--font-sans); color:#57534e; font-size:0.9rem; line-height:1.7; font-weight:300; margin-bottom:0.75rem;">${t.hqAddr}</p>
                <p style="font-family:var(--font-sans); color:#1c1917; font-size:0.9rem; font-weight:500;">
                  <a href="tel:${t.hqPhone.replace(/\s+/g, '')}">${t.hqPhone}</a>
                </p>
              </div>
              <div>
                <h3 style="font-family:var(--font-serif); font-size:1.25rem; font-weight:600; color:#1c1917; margin-bottom:1rem;">${t.ioTitle}</h3>
                <p style="font-family:var(--font-sans); color:#57534e; font-size:0.9rem; line-height:1.7; font-weight:300;">${t.ioAddr}</p>
              </div>
            </div>

            <!-- Partners List -->
            <div>
              <h3 style="font-family:var(--font-serif); font-size:1.5rem; font-weight:500; color:#1c1917; border-bottom:1px solid #e7e5e4; padding-bottom:1rem; margin-bottom:1rem;">${t.partnersTitle}</h3>
              <div style="display:flex; flex-direction:column;">
                ${partnersHtml}
              </div>
            </div>
          </div>

          <!-- Right Column: Premium Form -->
          <div>
            <h3 style="font-family:var(--font-serif); font-size:1.8rem; color:#1c1917; margin-bottom:2.5rem;">${t.formTitle}</h3>
            <form class="space-y-8" id="contact-form-premium">
              <div style="display:grid; grid-template-columns:1fr; gap:2rem; margin-bottom:2rem;" class="md:grid-cols-2">
                <div class="premium-form-group">
                  <input type="text" placeholder="${t.placeholderName}" class="premium-input" required name="name">
                  <div class="premium-input-line"></div>
                </div>
                <div class="premium-form-group">
                  <input type="email" placeholder="${t.placeholderEmail}" class="premium-input" required name="email">
                  <div class="premium-input-line"></div>
                </div>
              </div>
              <div style="display:grid; grid-template-columns:1fr; gap:2rem; margin-bottom:2rem;" class="md:grid-cols-2">
                <div class="premium-form-group">
                  <input type="tel" placeholder="${t.placeholderPhone}" class="premium-input" name="phone">
                  <div class="premium-input-line"></div>
                </div>
                <div class="premium-form-group">
                  <input type="text" placeholder="${t.placeholderSubject}" class="premium-input" name="subject">
                  <div class="premium-input-line"></div>
                </div>
              </div>
              <div class="premium-form-group" style="margin-bottom:2rem;">
                <input type="text" placeholder="${t.placeholderRef}" class="premium-input" name="reference">
                <div class="premium-input-line"></div>
              </div>
              <div class="premium-form-group" style="margin-bottom:2.5rem;">
                <textarea placeholder="${t.placeholderMessage}" class="premium-input" style="min-height:100px; resize:none;" name="message" required></textarea>
                <div class="premium-input-line"></div>
              </div>
              
              <div style="display:flex; flex-direction:column; gap:1.5rem; margin-bottom:2.5rem;">
                <label class="premium-checkbox-label">
                  <input type="checkbox" class="premium-checkbox" required style="display:none;" name="privacy">
                  <div class="premium-checkbox-box">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <span style="font-family:var(--font-sans); font-size:0.85rem; color:#57534e; font-weight:300; line-height:1.5;">${t.checkboxPrivacy}</span>
                </label>
                <label class="premium-checkbox-label">
                  <input type="checkbox" class="premium-checkbox" style="display:none;" name="newsletter">
                  <div class="premium-checkbox-box">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <span style="font-family:var(--font-sans); font-size:0.85rem; color:#57534e; font-weight:300; line-height:1.5;">${t.checkboxNewsletter}</span>
                </label>
              </div>

              <p style="font-family:var(--font-sans); font-size:0.75rem; color:#78716c; font-style:italic; line-height:1.6; margin-bottom:2.5rem;">${t.gdprNotice}</p>

              <button type="submit" class="btn-dark" style="width:100%; padding:1.2rem; text-align:center; font-size:0.75rem; text-transform:uppercase; letter-spacing:0.15em; font-weight:500; background-color:#1c1917; color:#fff; display:flex; align-items:center; justify-content:center; gap:0.5rem;">
                ${t.btn}
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right"><line x1="5" x2="19" y1="12" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
  return compileTemplate(t.title, content, locale, 2, 'contact/');
}

// Generate the Properties archive list
function generateProperties(properties, locale) {
  const t = {
    en: {
      title: 'The Collection',
      subtitle: 'Browse a curated selection of luxury homes, villas, apartments, and investment residences.',
      regionAll: 'All Regions',
      regionProvence: 'Provence, France',
      regionMauritius: 'Mauritius',
      labelRegion: 'Region',
      labelBeds: 'Bedrooms',
      bedsAll: 'All Bedrooms',
      priceRequest: 'Price on Request'
    },
    fr: {
      title: 'La Collection',
      subtitle: 'Parcourez une sélection exclusive de maisons de prestige, villas, appartements et résidences d\'investissement.',
      regionAll: 'Toutes les Régions',
      regionProvence: 'Provence, France',
      regionMauritius: 'Maurice',
      labelRegion: 'Région',
      labelBeds: 'Chambres',
      bedsAll: 'Toutes',
      priceRequest: 'Prix sur Demande'
    }
  }[locale];

  let cardsHtml = '';
  Object.values(properties).forEach(p => {
    const pLocale = p[locale] || p.en;
    if (!pLocale) return;
    const rel = '../../';
    let imgUrl = p.images && p.images.length > 0 ? p.images[0] : '';
    if (imgUrl && !imgUrl.startsWith('http')) {
      imgUrl = rel + imgUrl;
    }
    const region = pLocale.specs.region || p.en.specs.region || '';
    
    const city = getCityName(pLocale.title || p.en.title, region);
    const country = region === 'mauritius' ? (locale === 'en' ? 'Mauritius' : 'Île Maurice') : 'France';
    const locationText = city ? `${city}, ${country}` : country;
    
    const priceText = p.price ? `${p.priceCurrency === 'EUR' ? '€' : p.priceCurrency}${p.price.toLocaleString()}` : (locale === 'en' ? 'Price on Request' : 'Prix sur Demande');

    cardsHtml += `
      <a href="./${p.id}/" class="property-card-link signature-card group" data-region="${region}" data-beds="${pLocale.specs.bedrooms || ''}" data-search-info="${encodeURIComponent(pLocale.paragraphs.join(' '))}">
        <div class="card-image-wrapper">
          ${imgUrl ? `<img src="${imgUrl}" class="card-img" alt="${pLocale.title}">` : ''}
          <div class="flag-strip flag-${region === 'mauritius' ? 'mu' : 'fr'}">
            ${region === 'mauritius' ? `
              <div class="flag-strip-segment segment-1"></div>
              <div class="flag-strip-segment segment-2"></div>
              <div class="flag-strip-segment segment-3"></div>
              <div class="flag-strip-segment segment-4"></div>
            ` : `
              <div class="flag-strip-segment segment-1"></div>
              <div class="flag-strip-segment segment-2"></div>
              <div class="flag-strip-segment segment-3"></div>
            `}
          </div>
          <div class="card-location-overlay">
            ${locationText}
          </div>
          <div class="card-hover-overlay">
            <div class="card-hover-circle">
              <span>${locale === 'en' ? 'View' : 'Voir'}</span>
            </div>
          </div>
        </div>
        <div class="card-info">
          <div class="card-divider-wrapper">
            <div class="card-divider-line"></div>
          </div>
          <div class="card-title-row">
            <h3 class="card-title">${pLocale.title}</h3>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="card-arrow-icon"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
          </div>
          <div class="card-specs-row">
            <span>${pLocale.specs.bedrooms || 0} ${locale === 'en' ? 'Beds' : 'Chambres'}</span>
            <span class="specs-bullet">|</span>
            <span>${region === 'mauritius' ? (locale === 'en' ? 'Mauritius' : 'Île Maurice') : 'France'}</span>
            <span class="specs-bullet">|</span>
            <span class="price-val-converted" data-price-eur="${p.price || ''}">${priceText}</span>
          </div>
        </div>
      </a>
    `;
  });

  const content = `
    <section class="subpage-header">
      <span class="subpage-subtitle">${locale === 'en' ? 'Portfolio' : 'Portefeuille'}</span>
      <h1 class="subpage-title">${t.title}</h1>
      <p class="subpage-lead">
        ${t.subtitle}
      </p>
    </section>

    <section class="container" style="margin-bottom: 6rem;">
      <!-- Filter controls -->
      <div class="filter-bar">
        <div class="filter-group">
          <label class="filter-label">${t.labelRegion}</label>
          <select id="filter-region" class="filter-select">
            <option value="all">${t.regionAll}</option>
            <option value="provence">${t.regionProvence}</option>
            <option value="mauritius">${t.regionMauritius}</option>
          </select>
        </div>
        <div class="filter-group">
          <label class="filter-label">${t.labelBeds}</label>
          <select id="filter-beds" class="filter-select">
            <option value="all">${t.bedsAll}</option>
            <option value="3">3 ${locale === 'en' ? 'Bedrooms' : 'Chambres'}</option>
            <option value="4">4 ${locale === 'en' ? 'Bedrooms' : 'Chambres'}</option>
            <option value="5">5 ${locale === 'en' ? 'Bedrooms' : 'Chambres'}</option>
            <option value="6">6+ ${locale === 'en' ? 'Bedrooms' : 'Chambres'}</option>
          </select>
        </div>
      </div>

      <!-- Properties Grid -->
      <div class="card-grid" id="properties-container">
        ${cardsHtml}
      </div>
    </section>

    <!-- Let Us Tell the Story of Your Property CTA -->
    <section class="showcase-banner" style="height: 50vh;">
      <div class="showcase-banner-bg-wrapper">
        <img src="https://res.cloudinary.com/elementary-media/image/upload/v1782233757/routeroyal/organisations/flig032vqbk70a502bbb8on9/properties/cmpiufe7t00og02p6md73i0ab/Route%20de%20Villelaure_STONE%20INVESTMENT__MG_1835-HDR.jpg.jpg" class="showcase-banner-img" alt="Contact Our Agency">
        <div class="showcase-banner-overlay"></div>
      </div>
      <div class="showcase-banner-content text-center">
        <h2 class="showcase-banner-title" style="font-size: clamp(2rem, 4vw, 3rem);">${locale === 'en' ? 'Let Us Tell the Story of Your Property' : 'L\'art de raconter l\'histoire de votre bien'}</h2>
        <div class="pt-8">
          <a href="../contact/" class="showcase-banner-btn">${locale === 'en' ? 'Contact Our Agency' : 'Contacter Notre Agence'}</a>
        </div>
      </div>
    </section>
  `;

  return compileTemplate(t.title, content, locale, 2, 'properties/');
}

// Generate the Property Detail page
function generatePropertyDetail(p, locale) {
  const pLocale = p[locale] || p.en;
  if (!pLocale) return '';
  
  const rel = '../../../';
  const title = pLocale.title;
  const priceText = p.price ? `${p.priceCurrency === 'EUR' ? '€' : p.priceCurrency}${p.price.toLocaleString()}` : (locale === 'en' ? 'Price on Request' : 'Prix sur Demande');
  
  const resolvedImages = p.images.map(img => img.startsWith('http') ? img : rel + img);
  
  let thumbsHtml = '';
  resolvedImages.forEach((img, idx) => {
    thumbsHtml += `
      <div class="thumb-item ${idx === 0 ? 'active' : ''}" data-full-src="${img}">
        <img src="${img}" alt="Thumbnail ${idx + 1}">
      </div>
    `;
  });

  let paragraphsHtml = '';
  pLocale.paragraphs.forEach(para => {
    paragraphsHtml += `<p>${para}</p>`;
  });

  const t = {
    en: {
      beds: 'Bedrooms',
      floor: 'Floor Area',
      land: 'Land Area',
      region: 'Region',
      interest: 'Interested?',
      contactDesc: 'Contact us for more information or to arrange a private viewing.',
      emailUs: 'Email Us',
      callUs: 'Call Us',
      provence: 'Provence, France',
      mauritius: 'Mauritius',
      back: 'Back to Collection'
    },
    fr: {
      beds: 'Chambres',
      floor: 'Surface Habitable',
      land: 'Terrain',
      region: 'Région',
      interest: 'Intéressé ?',
      contactDesc: 'Contactez-nous pour de plus amples informations ou pour organiser une visite.',
      emailUs: 'Nous Écrire',
      callUs: 'Nous Appeler',
      provence: 'Provence, France',
      mauritius: 'Maurice',
      back: 'Retour à la Collection'
    }
  }[locale];

  const mapHtmlExtra = p.lat && p.lng ? `
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <script>
      document.addEventListener('DOMContentLoaded', () => {
        const map = L.map('property-map', { scrollWheelZoom: false }).setView([${p.lat}, ${p.lng}], 13);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);
        L.marker([${p.lat}, ${p.lng}]).addTo(map);
      });
    </script>
  ` : '';

  const content = `
    <section class="container prop-detail-header">
      <a href="../" class="btn-outline" style="margin-bottom: 2rem; display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.6rem 1.2rem;">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
        ${t.back}
      </a>
      
      <div class="prop-detail-title-row">
        <div>
          <span class="card-location">${pLocale.address || ''}</span>
          <h1 style="margin-top: 0.5rem; font-size: clamp(2rem, 4vw, 3rem);">${title}</h1>
        </div>
        <div class="prop-detail-price"><span class="price-val-converted" data-price-eur="${p.price || ''}">${priceText}</span></div>
      </div>
    </section>

    <!-- Specs Bar -->
    <section class="container">
      <div class="prop-specs-bar">
        ${pLocale.specs.bedrooms ? `
          <div class="spec-box">
            <span class="spec-val">${pLocale.specs.bedrooms}</span>
            <span class="spec-lbl">${t.beds}</span>
          </div>
        ` : ''}
        ${pLocale.specs.floorArea ? `
          <div class="spec-box">
            <span class="spec-val">${pLocale.specs.floorArea} m²</span>
            <span class="spec-lbl">${t.floor}</span>
          </div>
        ` : ''}
        ${pLocale.specs.landArea ? `
          <div class="spec-box">
            <span class="spec-val">${pLocale.specs.landArea} ${pLocale.specs.landAreaUnit || (pLocale.specs.landArea < 100 ? 'ha' : 'm²')}</span>
            <span class="spec-lbl">${t.land}</span>
          </div>
        ` : ''}
        <div class="spec-box">
          <span class="spec-val" style="font-size: 1.25rem; font-family: var(--font-sans); margin-top: 0.6rem;">${pLocale.specs.region === 'mauritius' ? t.mauritius : t.provence}</span>
          <span class="spec-lbl" style="margin-top: 0.25rem;">${t.region}</span>
        </div>
      </div>
    </section>

    <!-- Gallery Section -->
    <section class="container gallery-container">
      <div class="gallery-main relative group" data-images="${encodeURIComponent(JSON.stringify(resolvedImages))}" style="position: relative; overflow: hidden; cursor: pointer; display: flex; justify-content: center; align-items: center;">
        ${p.images.length > 0 ? `
          <img src="${resolvedImages[0]}" id="main-gallery-img" alt="${title}">
          <div class="gallery-expand-btn" style="position: absolute; top: 1.5rem; right: 1.5rem; width: 40px; height: 40px; border-radius: 50%; background-color: rgba(255, 255, 255, 0.15); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 25; pointer-events: none; border: 1px solid rgba(255, 255, 255, 0.25); transition: background-color 0.3s;">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-maximize-2"><path d="M15 3h6v6"></path><path d="M9 21H3v-6"></path><path d="M21 3l-7 7"></path><path d="M3 21l7-7"></path></svg>
          </div>

        ` : ''}
      </div>
      <div class="gallery-thumbs">
        ${thumbsHtml}
      </div>
    </section>

    <!-- Description & Contact -->
    <section class="container section-padding" style="border-top: 1px solid hsl(var(--border));">
      <div class="grid-2">
        <div>
          <h2 style="font-size: 2.2rem; margin-bottom: 2rem;">${locale === 'en' ? 'About This Property' : 'À propos du bien'}</h2>
          <div class="markdown-content font-sans" style="line-height: 1.8; color: hsl(var(--muted-foreground));">
            ${paragraphsHtml}
          </div>
        </div>
        
        <div style="background-color: hsl(var(--secondary)); padding: 3rem; border: 1px solid hsl(var(--border));">
          <h3 style="margin-bottom: 1.5rem;">${t.interest}</h3>
          <p style="color: hsl(var(--muted-foreground)); margin-bottom: 2rem; font-family: var(--font-sans); line-height: 1.6;">${t.contactDesc}</p>
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <a href="mailto:p.monville@aureliaestates.com" class="btn-dark" style="text-align: center;">${t.emailUs}</a>
            <a href="tel:+33488043807" class="btn-outline" style="text-align: center;">${t.callUs}</a>
          </div>
          
          <div style="margin-top: 2rem; font-family: var(--font-sans); font-size: 0.85rem; border-top: 1px solid hsl(var(--border)); padding-top: 1.5rem;">
            <p style="margin-bottom: 0.5rem;"><strong>Email:</strong> p.monville@aureliaestates.com</p>
            <p><strong>Tel:</strong> +33 4 88 04 38 07</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Location map -->
    ${p.lat && p.lng ? `
      <section class="container section-padding" style="border-top: 1px solid hsl(var(--border));">
        <h2>${locale === 'en' ? 'Location' : 'Localisation'}</h2>
        <div class="map-container" id="property-map"></div>
      </section>
    ` : ''}
  `;

  return compileTemplate(title, content, locale, 3, `properties/${p.id}/`, mapHtmlExtra);
}

// Generate the news archive list
function generateNews(newsList, locale) {
  const t = locale === 'en' ? 'Journal' : 'Journal';
  const list = Object.values(newsList);
  if (list.length === 0) {
    return compileTemplate(t, '', locale, 2, 'news/');
  }
  
  // The first item is the featured article
  const featured = list[0];
  const featLocale = featured[locale] || featured.en;
  const featImg = featured.image || '';
  const featDesc = featLocale.paragraphs.length > 0 ? featLocale.paragraphs[0] : '';
  
  let gridHtml = '';
  for (let i = 1; i < list.length; i++) {
    const n = list[i];
    const nLocale = n[locale] || n.en;
    if (!nLocale) continue;
    const imgUrl = n.image || '';
    const desc = nLocale.paragraphs.length > 0 ? nLocale.paragraphs[0].substring(0, 150) + '...' : '';
    
    gridHtml += `
      <a href="./${n.slug}/" class="news-grid-item">
        <div class="news-grid-img-wrapper">
          ${imgUrl ? `<img src="${imgUrl}" class="news-grid-img" alt="${nLocale.title}">` : ''}
        </div>
        <span class="news-card-tag">${locale === 'en' ? 'Insights' : 'Actualités'}</span>
        <h3 class="news-grid-title">${nLocale.title}</h3>
        <p class="news-card-desc">${desc}</p>
      </a>
    `;
  }
  
  const content = `
    <section class="subpage-header" style="max-width:48rem; margin:0 auto; padding:6rem 1.5rem 3rem 1.5rem; text-align:center;">
      <span class="subpage-subtitle">${locale === 'en' ? 'Editorial' : 'Éditorial'}</span>
      <h1 class="subpage-title" style="font-family:var(--font-serif); font-size:clamp(2.5rem, 5vw, 4rem); color:#1c1917; margin-top:1rem; margin-bottom:2rem;">${t}</h1>
      <p class="subpage-lead" style="font-family:var(--font-sans); color:#78716c; font-size:1.15rem; font-weight:300; line-height:1.8;">
        ${locale === 'en' ? 'Insights, inspiration, and expert perspectives on luxury real estate.' : 'Analyses, inspirations et perspectives d\'experts sur l\'immobilier de prestige.'}
      </p>
    </section>

    <!-- Featured Article Section -->
    <section style="margin-bottom:6rem;">
      <div class="container">
        <a href="./${featured.slug}/" class="featured-article-link">
          <div class="featured-article-img-wrapper">
            ${featImg ? `<img src="${featImg}" class="featured-article-img" alt="${featLocale.title}">` : ''}
          </div>
          <div style="max-width:48rem;">
            <span class="news-card-tag">${locale === 'en' ? 'Insights' : 'Actualités'}</span>
            <h2 class="news-card-title">${featLocale.title}</h2>
            <p class="news-card-desc">${featDesc.substring(0, 200)}...</p>
          </div>
        </a>
      </div>
    </section>

    <!-- Remaining Grid Section -->
    <section style="margin-bottom:8rem;">
      <div class="container">
        <div class="grid-2">
          ${gridHtml}
        </div>
      </div>
    </section>
  `;
  
  return compileTemplate(t, content, locale, 2, 'news/');
}

// Generate the news detail page
function generateNewsDetail(n, locale) {
  const nLocale = n[locale] || n.en;
  if (!nLocale) return '';

  let paragraphsHtml = '';
  nLocale.paragraphs.forEach(para => {
    paragraphsHtml += `<p style="margin-bottom: 1.5rem; line-height: 1.8; font-size: 1.05rem;">${para}</p>`;
  });

  const content = `
    <section class="container prop-detail-header" style="max-width: 800px; margin-left: auto; margin-right: auto;">
      <a href="../" class="btn-outline" style="margin-bottom: 2rem; display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.6rem 1.2rem;">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
        ${locale === 'en' ? 'Back to Journal' : 'Retour au Journal'}
      </a>
      <h1 style="font-size: clamp(2rem, 5vw, 3.2rem); margin-top: 1rem; margin-bottom: 2rem;">${nLocale.title}</h1>
    </section>

    ${n.image ? `
      <section class="container" style="max-width: 800px; margin-bottom: 3rem;">
        <img src="${n.image}" alt="${nLocale.title}" style="width: 100%; aspect-ratio: 16/10; object-fit: cover;">
      </section>
    ` : ''}

    <section class="container" style="max-width: 800px; margin-bottom: 8rem; font-family: var(--font-sans); color: hsl(var(--foreground));">
      ${paragraphsHtml}
    </section>
  `;

  return compileTemplate(nLocale.title, content, locale, 3, `news/${n.slug}/`);
}

// Generate legal pages
function generateLegalPage(slug, title, locale) {
  const content = `
    <section class="prop-detail-header">
      <div class="container" style="max-width: 800px; text-align: center; padding: 4rem 0;">
        <h1 style="font-size: 3rem;">${title}</h1>
      </div>
    </section>
    <section class="container" style="max-width: 800px; margin-bottom: 8rem; font-family: var(--font-sans); color: hsl(var(--muted-foreground)); line-height: 1.8;">
      <p style="margin-bottom: 1.5rem;">
        This page details our policies regarding ${title.toLowerCase()} for the Aurelia Luxury Estates website.
      </p>
      <p>
        Aurelia Luxury Estates is committed to maintaining high standards of privacy, security, and integrity in our real estate activities in France, Provence, and Mauritius. For any inquiries, please contact our headquarters in Marseille, France.
      </p>
    </section>
  `;
  return compileTemplate(title, content, locale, 2, `${slug}/`);
}

// Generate login page
function generateLoginPage(locale) {
  const t = {
    en: {
      title: 'Private Access',
      subtitle: 'Enter your credentials to access our private portfolio.',
      email: 'Email Address',
      password: 'Password',
      signin: 'Sign In',
      forgot: 'Forgot Password?',
      back: 'Back to home'
    },
    fr: {
      title: 'Accès Privé',
      subtitle: 'Saisissez vos identifiants pour accéder à notre portefeuille privé.',
      email: 'Adresse Email',
      password: 'Mot de passe',
      signin: 'Se connecter',
      forgot: 'Mot de passe oublié ?',
      back: 'Retour à l\'accueil'
    }
  }[locale];

  const content = `
    <section class="container" style="max-width: 450px; margin: 10rem auto 8rem auto; font-family: var(--font-sans);">
      <div style="text-align: center; margin-bottom: 3rem;">
        <h1 style="font-family: var(--font-serif); font-size: 2.8rem; font-weight: 300; margin-bottom: 1rem; color: #1c1917;">${t.title}</h1>
        <p style="color: #666; font-size: 0.9rem; line-height: 1.5;">${t.subtitle}</p>
      </div>

      <form onsubmit="event.preventDefault(); alert('Login simulated successfully!');" style="display: flex; flex-direction: column; gap: 1.5rem;">
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          <label style="font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em; color: #333;">${t.email}</label>
          <input type="email" required style="width: 100%; padding: 0.8rem 1rem; border: 1px solid #ddd; background-color: #fafafa; font-family: inherit; font-size: 0.9rem; transition: border-color 0.3s;" onfocus="this.style.borderColor='#1c1917'" onblur="this.style.borderColor='#ddd'">
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <label style="font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em; color: #333;">${t.password}</label>
            <a href="#" style="font-size: 0.75rem; color: #888; text-decoration: underline;">${t.forgot}</a>
          </div>
          <input type="password" required style="width: 100%; padding: 0.8rem 1rem; border: 1px solid #ddd; background-color: #fafafa; font-family: inherit; font-size: 0.9rem; transition: border-color 0.3s;" onfocus="this.style.borderColor='#1c1917'" onblur="this.style.borderColor='#ddd'">
        </div>

        <button type="submit" class="btn-premium" style="width: 100%; padding: 1rem; margin-top: 1rem; background-color: #1c1917; color: #fff; border: none; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.15em; font-weight: 600; cursor: pointer; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">
          ${t.signin}
        </button>
      </form>

      <div style="text-align: center; margin-top: 2rem;">
        <a href="../" style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.1em; color: #666; display: inline-flex; align-items: center; gap: 0.5rem;">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
          ${t.back}
        </a>
      </div>
    </section>
  `;

  return compileTemplate(t.title, content, locale, 2, 'login/');
}

// Generate Projects listing page
function generateProjects(projectsList, locale) {
  const t = {
    en: {
      title: 'New Developments',
      subtitle: 'Discover our exclusive selection of newly developed off-plan real estate projects and properties in Mauritius.',
      viewDetails: 'View Development',
      back: 'Back to home'
    },
    fr: {
      title: 'Programmes Neufs',
      subtitle: 'Découvrez notre sélection exclusive de projets immobiliers neufs et sur plan à l\'Île Maurice.',
      viewDetails: 'Voir le Projet',
      back: 'Retour à l\'accueil'
    }
  }[locale];

  let cardsHtml = '';
  Object.values(projectsList).forEach(p => {
    const pLocale = p[locale] || p.en;
    if (!pLocale) return;
    const rel = '../../';
    let imgUrl = p.images && p.images.length > 0 ? p.images[0] : '';
    if (imgUrl && !imgUrl.startsWith('http')) {
      imgUrl = rel + imgUrl;
    }
    
    // Snippet of first paragraph
    let snippet = '';
    if (pLocale.paragraphs && pLocale.paragraphs.length > 0) {
      snippet = pLocale.paragraphs[0];
      if (snippet.length > 180) {
        snippet = snippet.substring(0, 180) + '...';
      }
    }

    cardsHtml += `
      <a href="./${p.id}/" class="property-card-link signature-card group">
        <div class="card-image-wrapper">
          ${imgUrl ? `<img src="${imgUrl}" class="card-img" alt="${pLocale.title}">` : ''}
          <div class="flag-strip flag-mu">
            <div class="flag-strip-segment segment-1"></div>
            <div class="flag-strip-segment segment-2"></div>
            <div class="flag-strip-segment segment-3"></div>
            <div class="flag-strip-segment segment-4"></div>
          </div>
          <div class="card-location-overlay">
            Mauritius
          </div>
          <div class="card-hover-overlay">
            <div class="card-hover-circle">
              <span>${locale === 'en' ? 'View' : 'Voir'}</span>
            </div>
          </div>
        </div>
        <div class="card-info">
          <div class="card-divider-wrapper">
            <div class="card-divider-line"></div>
          </div>
          <div class="card-title-row">
            <h3 class="card-title">${pLocale.title}</h3>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="card-arrow-icon"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
          </div>
          <p style="font-family: var(--font-sans); font-size: 0.85rem; color: #666; line-height: 1.5; margin-top: 0.75rem;">${snippet}</p>
        </div>
      </a>
    `;
  });

  const content = `
    <section class="subpage-header">
      <span class="subpage-subtitle">${locale === 'en' ? 'Developments' : 'Programmes'}</span>
      <h1 class="subpage-title">${t.title}</h1>
      <p class="subpage-lead">
        ${t.subtitle}
      </p>
    </section>

    <section class="container" style="margin-bottom: 6rem;">
      <div class="grid-3" id="projects-container">
        ${cardsHtml}
      </div>
    </section>
  `;

  return compileTemplate(t.title, content, locale, 2, 'projects/');
}

// Generate Individual Project detail page
function generateProjectDetail(p, locale) {
  const pLocale = p[locale] || p.en;
  const title = pLocale.title;
  const rel = '../../../';
  
  const t = {
    en: {
      back: 'Back to developments',
      contactTitle: 'Interested in this development?',
      contactSubtitle: 'Send an inquiry to receive the brochure, floor plans, and price list.',
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      message: 'Your Message',
      send: 'Send Inquiry',
      galleryTitle: 'Gallery',
      detailsTitle: 'Development Details',
      descTitle: 'Description'
    },
    fr: {
      back: 'Retour aux programmes',
      contactTitle: 'Intéressé par ce programme ?',
      contactSubtitle: 'Envoyez une demande pour recevoir la brochure, les plans et la grille de prix.',
      name: 'Nom Complet',
      email: 'Adresse Email',
      phone: 'Numéro de Téléphone',
      message: 'Votre Message',
      send: 'Envoyer la Demande',
      galleryTitle: 'Galerie',
      detailsTitle: 'Détails du Programme',
      descTitle: 'Description'
    }
  }[locale];

  // Gallery images list
  let galleryHtml = '';
  let thumbsHtml = '';
  if (p.images && p.images.length > 0) {
    const mainImg = p.images[0].startsWith('http') ? p.images[0] : rel + p.images[0];
    galleryHtml = `<div class="prop-detail-gallery-main"><img id="main-gallery-img" src="${mainImg}" alt="${title}"></div>`;
    
    if (p.images.length > 1) {
      thumbsHtml = `<div class="prop-detail-gallery-thumbs">`;
      p.images.forEach((img, idx) => {
        const fullSrc = img.startsWith('http') ? img : rel + img;
        thumbsHtml += `
          <div class="thumb-item ${idx === 0 ? 'active' : ''}" data-full-src="${fullSrc}">
            <img src="${fullSrc}" alt="${title} Thumbnail ${idx + 1}">
          </div>
        `;
      });
      thumbsHtml += `</div>`;
    }
  }

  // Localized description paragraphs
  let paragraphsHtml = '';
  if (pLocale.paragraphs && pLocale.paragraphs.length > 0) {
    pLocale.paragraphs.forEach(para => {
      paragraphsHtml += `<p style="margin-bottom: 1.5rem; line-height: 1.8; font-size: 1.05rem;">${para}</p>`;
    });
  }

  const content = `
    <section class="container prop-detail-header">
      <a href="../" class="btn-outline" style="margin-bottom: 2rem; display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.6rem 1.2rem;">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
        ${t.back}
      </a>
      
      <div class="prop-detail-title-row">
        <div>
          <span class="card-location">Mauritius</span>
          <h1 style="margin-top: 0.5rem; font-size: clamp(2rem, 4vw, 3rem);">${title}</h1>
        </div>
        <div class="prop-detail-price">${locale === 'en' ? 'Off-Plan' : 'Sur Plan'}</div>
      </div>
    </section>

    <!-- Gallery Section -->
    <section class="container" style="margin-bottom: 4rem;">
      ${galleryHtml}
      ${thumbsHtml}
    </section>

    <!-- Content & Form Section -->
    <section class="container grid-2" style="align-items: start; margin-bottom: 6rem; gap: 6rem;">
      <div class="prop-detail-desc">
        <h2 style="font-size: 1.8rem; margin-bottom: 1.5rem; text-transform: uppercase; letter-spacing: 0.05em;">${t.descTitle}</h2>
        <div style="font-family: var(--font-sans); color: #333;">
          ${paragraphsHtml}
        </div>
      </div>

      <!-- Contact Panel -->
      <div class="prop-detail-sidebar" style="background-color: #fcfbf9; padding: 3rem; border: 1px solid rgba(28, 25, 23, 0.06); position: sticky; top: 120px;">
        <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.05em; color: #1c1917;">${t.contactTitle}</h3>
        <p style="font-family: var(--font-sans); font-size: 0.85rem; color: #666; margin-bottom: 2rem; line-height: 1.5;">${t.contactSubtitle}</p>
        
        <form class="contact-form-premium" id="project-inquiry-form">
          <input type="hidden" name="project_id" value="${p.id}">
          <input type="hidden" name="project_name" value="${title}">
          
          <div style="display: flex; flex-direction: column; gap: 1.5rem;">
            <div style="display: flex; flex-direction: column; gap: 0.5rem;">
              <label style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.1em; color: #1c1917; font-weight: 500;">${t.name}</label>
              <input type="text" required style="width: 100%; padding: 0.6rem 0; border: none; border-bottom: 1px solid rgba(28, 25, 23, 0.2); background: transparent; font-family: inherit; font-size: 0.9rem; transition: border-color 0.3s;" onfocus="this.style.borderColor='#1c1917'" onblur="this.style.borderColor='rgba(28, 25, 23, 0.2)'">
            </div>
            
            <div style="display: flex; flex-direction: column; gap: 0.5rem;">
              <label style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.1em; color: #1c1917; font-weight: 500;">${t.email}</label>
              <input type="email" required style="width: 100%; padding: 0.6rem 0; border: none; border-bottom: 1px solid rgba(28, 25, 23, 0.2); background: transparent; font-family: inherit; font-size: 0.9rem; transition: border-color 0.3s;" onfocus="this.style.borderColor='#1c1917'" onblur="this.style.borderColor='rgba(28, 25, 23, 0.2)'">
            </div>
            
            <div style="display: flex; flex-direction: column; gap: 0.5rem;">
              <label style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.1em; color: #1c1917; font-weight: 500;">${t.phone}</label>
              <input type="tel" required style="width: 100%; padding: 0.6rem 0; border: none; border-bottom: 1px solid rgba(28, 25, 23, 0.2); background: transparent; font-family: inherit; font-size: 0.9rem; transition: border-color 0.3s;" onfocus="this.style.borderColor='#1c1917'" onblur="this.style.borderColor='rgba(28, 25, 23, 0.2)'">
            </div>
            
            <div style="display: flex; flex-direction: column; gap: 0.5rem;">
              <label style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.1em; color: #1c1917; font-weight: 500;">${t.message}</label>
              <textarea rows="3" required style="width: 100%; padding: 0.6rem 0; border: none; border-bottom: 1px solid rgba(28, 25, 23, 0.2); background: transparent; font-family: inherit; font-size: 0.9rem; resize: none; transition: border-color 0.3s;" onfocus="this.style.borderColor='#1c1917'" onblur="this.style.borderColor='rgba(28, 25, 23, 0.2)'">${locale === 'en' ? `Hello, I would like to receive details on ${title}.` : `Bonjour, je souhaiterais obtenir des informations concernant le programme ${title}.`}</textarea>
            </div>
            
            <button type="submit" class="btn-premium" style="width: 100%; padding: 1rem; margin-top: 1rem; background-color: #1c1917; color: #fff; border: none; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.15em; font-weight: 600; cursor: pointer; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">
              ${t.send}
            </button>
          </div>
        </form>
      </div>
    </section>
  `;

  return compileTemplate(title, content, locale, 3, `projects/${p.id}/`);
}

// Client-side Javascript code generator for js/app.js
function generateClientScript() {
  return `// Main Client-Side Interactivity for Aurelia Luxury Estates Website

document.addEventListener('DOMContentLoaded', () => {
  // Locale detection
  const isFr = window.location.pathname.includes('/fr/');
  const lang = isFr ? 'fr' : 'en';

  // 1. Scrolled Header Effect
  const header = document.querySelector('.site-header');
  function checkScroll() {
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  }
  window.addEventListener('scroll', checkScroll);
  checkScroll();

  // 2. Sliding Menu Panel Trigger
  const menuToggle = document.getElementById('menu-toggle-btn');
  const closeBtn = document.getElementById('close-menu-btn');
  const menuOverlay = document.getElementById('menu-overlay');
  const slidingMenu = document.getElementById('sliding-menu');

  if (menuToggle && slidingMenu && menuOverlay) {
    menuToggle.addEventListener('click', () => {
      slidingMenu.classList.add('open');
      menuOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }

  if (closeBtn && slidingMenu && menuOverlay) {
    const closeMenu = () => {
      slidingMenu.classList.remove('open');
      menuOverlay.classList.remove('open');
      document.body.style.overflow = '';
    };
    closeBtn.addEventListener('click', closeMenu);
    menuOverlay.addEventListener('click', closeMenu);
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && slidingMenu.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  // 3. Gallery Thumbnail Switcher
  const mainImg = document.getElementById('main-gallery-img');
  const thumbs = document.querySelectorAll('.thumb-item');
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      if (mainImg) {
        mainImg.src = thumb.dataset.fullSrc;
      }
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  // 4. Interactive Search Overlay & Real-time Properties Filtering
  const searchBtnHeader = document.getElementById('search-btn-header');
  const searchOverlay = document.getElementById('search-overlay');
  const closeSearchBtn = document.getElementById('close-search-btn');
  const searchInput = document.getElementById('search-input');
  const searchForm = document.getElementById('search-form');
  const suggestionTags = document.querySelectorAll('.suggestion-tag');
  
  const filterRegion = document.getElementById('filter-region');
  const filterBeds = document.getElementById('filter-beds');
  const propertyCards = document.querySelectorAll('#properties-container .property-card-link');

  // Toggle Search Overlay
  if (searchBtnHeader && searchOverlay && closeSearchBtn) {
    searchBtnHeader.addEventListener('click', (e) => {
      e.preventDefault();
      searchOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (searchInput) {
        searchInput.focus();
      }
    });

    const closeSearch = () => {
      searchOverlay.classList.remove('open');
      document.body.style.overflow = '';
    };

    closeSearchBtn.addEventListener('click', closeSearch);
    
    // Close on clicking outside container
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) {
        closeSearch();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchOverlay.classList.contains('open')) {
        closeSearch();
      }
    });
  }

  // Unified Filtering Function (incorporates Region, Beds, and Search Text)
  function filterProperties() {
    const region = filterRegion ? filterRegion.value : 'all';
    const beds = filterBeds ? filterBeds.value : 'all';
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

    propertyCards.forEach(card => {
      const cardRegion = card.dataset.region;
      const cardBeds = parseInt(card.dataset.beds) || 0;
      
      // Match Region
      const matchRegion = region === 'all' || cardRegion === region;
      
      // Match Beds
      let matchBeds = true;
      if (beds !== 'all') {
        const val = parseInt(beds);
        if (val === 6) {
          matchBeds = cardBeds >= 6;
        } else {
          matchBeds = cardBeds === val;
        }
      }

      // Match Search text
      let matchSearch = true;
      if (query) {
        const title = card.querySelector('.card-title')?.textContent.toLowerCase() || '';
        const location = card.querySelector('.card-location-overlay')?.textContent.toLowerCase() || '';
        // Decode description text
        let description = '';
        if (card.dataset.searchInfo) {
          try {
            description = decodeURIComponent(card.dataset.searchInfo).toLowerCase();
          } catch (e) {
            description = card.dataset.searchInfo.toLowerCase();
          }
        }
        matchSearch = title.includes(query) || location.includes(query) || description.includes(query) || cardRegion.toLowerCase().includes(query);
      }

      if (matchRegion && matchBeds && matchSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  // Hook up filter listeners
  if (filterRegion) filterRegion.addEventListener('change', filterProperties);
  if (filterBeds) filterBeds.addEventListener('change', filterProperties);
  
  if (searchInput && propertyCards.length > 0) {
    searchInput.addEventListener('input', filterProperties);
  }

  // Search submission / Redirect logic
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = searchInput ? searchInput.value.trim() : '';
      if (!query) return;

      // If we are already on properties list page, just close search overlay and let real-time filter take care of it
      if (propertyCards.length > 0) {
        searchOverlay.classList.remove('open');
        document.body.style.overflow = '';
        return;
      }

      // Redirect cross-page
      const prefix = isFr ? '/fr/' : '/en/';
      let basePath = '';
      const idx = window.location.pathname.indexOf(prefix);
      if (idx !== -1) {
        basePath = window.location.pathname.substring(0, idx + prefix.length);
      } else {
        basePath = prefix;
      }
      window.location.href = basePath + 'properties/?search=' + encodeURIComponent(query);
    });
  }

  // Suggestion Tags clicks
  suggestionTags.forEach(tag => {
    tag.addEventListener('click', () => {
      const query = tag.dataset.query;
      if (searchInput) {
        searchInput.value = query;
        // Trigger input event to update list in real-time
        searchInput.dispatchEvent(new Event('input'));
      }
      
      // Submit the form
      searchForm.dispatchEvent(new Event('submit'));
    });
  });

  // Extract ?search= URL parameters on load for properties page
  if (propertyCards.length > 0) {
    const urlParams = new URLSearchParams(window.location.search);
    const searchParam = urlParams.get('search');
    const regionParam = urlParams.get('region');
    
    if (regionParam && filterRegion) {
      filterRegion.value = regionParam;
    }
    
    if (searchParam) {
      if (searchInput) searchInput.value = searchParam;
      // Pre-open the search overlay to show active search input
      if (searchOverlay) {
        searchOverlay.classList.add('open');
        searchInput.focus();
      }
    }
    filterProperties();
  }

  // 5. Currency Selection & Persisted Display Conversion
  const currencySelector = document.getElementById('currency-selector');
  const currencyCurrent = document.getElementById('currency-current');
  const currencyDropdown = document.getElementById('currency-dropdown');
  
  // Static Exchange Rates (EUR is base = 1.0)
  const rates = {
    EUR: 1.0,
    USD: 1.10,
    GBP: 0.85
  };

  const symbols = {
    EUR: '€',
    USD: '$',
    GBP: '£'
  };

  // Toggle Dropdown
  if (currencySelector && currencyDropdown) {
    currencySelector.addEventListener('click', (e) => {
      e.stopPropagation();
      currencySelector.classList.toggle('active');
    });

    document.addEventListener('click', () => {
      currencySelector.classList.remove('active');
    });
  }

  // Format Currency Number
  function formatCurrency(amount, curr) {
    const symbol = symbols[curr];
    const formattedNum = Math.round(amount).toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US');

    if (lang === 'fr') {
      return formattedNum + ' ' + symbol;
    } else {
      return symbol + formattedNum;
    }
  }

  // Update prices on the page
  function updatePrices(currency) {
    const rate = rates[currency];
    const priceElements = document.querySelectorAll('.price-val-converted');
    
    priceElements.forEach(el => {
      const baseEur = parseFloat(el.dataset.priceEur);
      if (isNaN(baseEur) || !baseEur) {
        el.textContent = lang === 'fr' ? 'Prix sur Demande' : 'Price on Request';
        return;
      }
      const converted = baseEur * rate;
      el.innerHTML = formatCurrency(converted, currency);
    });

    if (currencyCurrent) {
      currencyCurrent.textContent = currency;
    }
  }

  // Currency Selection Event
  if (currencyDropdown) {
    const items = currencyDropdown.querySelectorAll('.currency-dropdown-item');
    items.forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const selected = item.dataset.currency;
        localStorage.setItem('selectedCurrency', selected);
        updatePrices(selected);
        currencySelector.classList.remove('active');
      });
    });
  }

  // Load Persisted Currency
  const persistedCurrency = localStorage.getItem('selectedCurrency') || 'EUR';
  updatePrices(persistedCurrency);

  // 6. Interactive Contact Forms Success Alert & Pre-fill
  const contactForm = document.querySelector('.contact-form-premium, #contact-form-premium');
  const projectInquiryForm = document.getElementById('project-inquiry-form');
  
  function handleFormSubmit(form, successMsg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Replaces form with a premium feedback modal or banner
      const wrapper = form.parentElement;
      
      // Create elegant fade-in box
      const alertBox = document.createElement('div');
      alertBox.className = 'form-success-alert';
      alertBox.style.cssText = 'opacity: 0; transform: translateY(10px); transition: all 0.5s ease; background-color: #fcfbf9; border: 1px solid #1c1917; padding: 3rem 2rem; text-align: center; font-family: var(--font-serif);';
      
      alertBox.innerHTML = \`
        <h3 style="font-size: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 0.05em; color: #1c1917;">Thank You</h3>
        <p style="font-family: var(--font-sans); font-size: 0.95rem; color: #666; line-height: 1.6;">\${successMsg}</p>
        <button class="btn-premium" style="margin-top: 2rem; padding: 0.8rem 2rem;" onclick="location.reload()">OK</button>
      \`;

      // Animate transition
      form.style.opacity = '0';
      form.style.transition = 'opacity 0.3s ease';
      setTimeout(() => {
        form.style.display = 'none';
        wrapper.appendChild(alertBox);
        setTimeout(() => {
          alertBox.style.opacity = '1';
          alertBox.style.transform = 'translateY(0)';
        }, 50);
      }, 300);
    });
  }

  if (contactForm) {
    const success = lang === 'fr' 
      ? 'Merci pour votre message. Un conseiller Aurelia vous recontactera dans les plus brefs délais.'
      : 'Thank you for your message. An Aurelia advisor will contact you shortly.';
    handleFormSubmit(contactForm, success);
  }

  if (projectInquiryForm) {
    const success = lang === 'fr'
      ? 'Votre demande de brochure a bien été reçue. Nous vous l\\\'enverrons dans les plus brefs délais.'
      : 'Your inquiry has been received. We will send you the brochure and details shortly.';
    handleFormSubmit(projectInquiryForm, success);
  }

  // Pre-fill Subject parameter from URL
  const urlParams = new URLSearchParams(window.location.search);
  const subjectParam = urlParams.get('subject');
  if (subjectParam && contactForm) {
    const subjectInput = contactForm.querySelector('input[name="subject"], select[name="subject"], #subject');
    if (subjectInput) {
      subjectInput.value = subjectParam;
    } else {
      const msgArea = contactForm.querySelector('textarea, #message');
      if (msgArea) {
        msgArea.value = (lang === 'fr' ? 'Demande concernant : ' : 'Inquiry regarding: ') + subjectParam + '\\n\\n' + msgArea.value;
      }
    }
  }

  // 7. About Page Vertical Timeline Interactivity
  const timelineItems = document.querySelectorAll('.philosophy-item');
  const timelineImages = document.querySelectorAll('.philosophy-img');
  const captionText = document.getElementById('timeline-caption');
  
  if (timelineItems.length > 0 && timelineImages.length > 0) {
    timelineItems.forEach(item => {
      item.addEventListener('click', () => {
        const slideIndex = item.dataset.slide;
        
        timelineItems.forEach(t => t.classList.remove('active'));
        
        timelineImages.forEach(img => {
          img.classList.remove('active-img');
          img.classList.add('hidden-img');
        });
        
        item.classList.add('active');
        
        const activeImg = document.querySelector(\`.philosophy-img[data-slide="\${slideIndex}"]\`);
        if (activeImg) {
          activeImg.classList.remove('hidden-img');
          activeImg.classList.add('active-img');
        }
        
        if (captionText) {
          captionText.textContent = item.dataset.caption;
        }
      });
    });
    
    const isDesktop = window.innerWidth >= 1024;
    if (isDesktop) {
      timelineItems.forEach((item, idx) => {
        const desc = item.querySelector('.philosophy-item-desc');
        if (desc) {
          if (idx === 0) {
            desc.style.maxHeight = '200px';
          } else {
            desc.style.maxHeight = '0px';
          }
        }
      });
      
      timelineItems.forEach(item => {
        item.addEventListener('click', () => {
          timelineItems.forEach(otherItem => {
            const desc = otherItem.querySelector('.philosophy-item-desc');
            if (desc) {
              if (otherItem === item) {
                desc.style.maxHeight = '200px';
              } else {
                desc.style.maxHeight = '0px';
              }
            }
          });
        });
      });
    }
  }
});
`;
}

// Root index redirect script
function generateRootRedirectHtml() {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Redirecting...</title>
  <script>
    // Detect language preference and redirect
    var userLang = navigator.language || navigator.userLanguage;
    if (userLang.substr(0, 2) === 'fr') {
      window.location.href = './fr/';
    } else {
      window.location.href = './en/';
    }
  </script>
</head>
<body>
  <p>Redirecting to <a href="./en/">English version</a> / <a href="./fr/">Version française</a>...</p>
</body>
</html>`;
}

// Main compiler builder execution function
function main() {
  const outputDir = path.join(__dirname, '..');
  
  // Create static folder structure
  ensureDir(path.join(outputDir, 'css'));
  ensureDir(path.join(outputDir, 'js'));
  ensureDir(path.join(outputDir, 'en'));
  ensureDir(path.join(outputDir, 'fr'));
  
  ensureDir(path.join(outputDir, 'en', 'about'));
  ensureDir(path.join(outputDir, 'fr', 'about'));
  ensureDir(path.join(outputDir, 'en', 'valuations'));
  ensureDir(path.join(outputDir, 'fr', 'valuations'));
  ensureDir(path.join(outputDir, 'en', 'contact'));
  ensureDir(path.join(outputDir, 'fr', 'contact'));
  ensureDir(path.join(outputDir, 'en', 'properties'));
  ensureDir(path.join(outputDir, 'fr', 'properties'));
  ensureDir(path.join(outputDir, 'en', 'news'));
  ensureDir(path.join(outputDir, 'fr', 'news'));
  ensureDir(path.join(outputDir, 'en', 'login'));
  ensureDir(path.join(outputDir, 'fr', 'login'));
  ensureDir(path.join(outputDir, 'en', 'projects'));
  ensureDir(path.join(outputDir, 'fr', 'projects'));
  
  // Write JS script
  fs.writeFileSync(path.join(outputDir, 'js', 'app.js'), generateClientScript());
  console.log('Written js/app.js');

  // Write Root index redirect page
  fs.writeFileSync(path.join(outputDir, 'index.html'), generateRootRedirectHtml());
  console.log('Written root index.html');

  // Load Data
  let data;
  try {
    data = loadData();
  } catch (err) {
    console.error('Error loading scraped data files. Make sure run scrape.js first:', err.message);
    return;
  }
  
  const { properties, projects, news } = data;
  console.log(`Loaded ${Object.keys(properties).length} properties, ${Object.keys(projects).length} projects, and ${Object.keys(news).length} news articles.`);

  const locales = ['en', 'fr'];
  
  locales.forEach(locale => {
    // 1. Home Page
    const homeHtml = generateHome(properties, projects, news, locale);
    fs.writeFileSync(path.join(outputDir, locale, 'index.html'), homeHtml);
    console.log(`Generated ${locale}/index.html`);

    // 2. About Page
    const aboutHtml = generateAbout(locale);
    fs.writeFileSync(path.join(outputDir, locale, 'about', 'index.html'), aboutHtml);
    console.log(`Generated ${locale}/about/index.html`);

    // 3. Valuations Page
    const valHtml = generateValuations(locale);
    fs.writeFileSync(path.join(outputDir, locale, 'valuations', 'index.html'), valHtml);
    console.log(`Generated ${locale}/valuations/index.html`);

    // 4. Contact Page
    const contactHtml = generateContact(locale);
    fs.writeFileSync(path.join(outputDir, locale, 'contact', 'index.html'), contactHtml);
    console.log(`Generated ${locale}/contact/index.html`);

    // 5. Properties Listing
    const propsHtml = generateProperties(properties, locale);
    fs.writeFileSync(path.join(outputDir, locale, 'properties', 'index.html'), propsHtml);
    console.log(`Generated ${locale}/properties/index.html`);

    // 6. News Listing
    const newsHtml = generateNews(news, locale);
    fs.writeFileSync(path.join(outputDir, locale, 'news', 'index.html'), newsHtml);
    console.log(`Generated ${locale}/news/index.html`);

    // 7. Individual Properties Detail
    Object.values(properties).forEach(p => {
      const propDetailHtml = generatePropertyDetail(p, locale);
      if (propDetailHtml) {
        const propDir = path.join(outputDir, locale, 'properties', p.id);
        ensureDir(propDir);
        fs.writeFileSync(path.join(propDir, 'index.html'), propDetailHtml);
      }
    });
    console.log(`Generated individual property detail pages for locale: ${locale}`);

    // 8. Individual News Detail
    Object.values(news).forEach(n => {
      const newsDetailHtml = generateNewsDetail(n, locale);
      if (newsDetailHtml) {
        const newsDir = path.join(outputDir, locale, 'news', n.slug);
        ensureDir(newsDir);
        fs.writeFileSync(path.join(newsDir, 'index.html'), newsDetailHtml);
      }
    });
    console.log(`Generated individual news detail pages for locale: ${locale}`);

    // 9. Legal Pages
    const legalPages = {
      privacy: locale === 'en' ? 'Privacy Policy' : 'Politique de Confidentialité',
      terms: locale === 'en' ? 'Terms of Use' : "Conditions d'Utilisation",
      gdpr: locale === 'en' ? 'GDPR' : 'RGPD',
      cookies: locale === 'en' ? 'Cookies Policy' : 'Politique relative aux Cookies',
      legal: locale === 'en' ? 'Legal Notice' : 'Mentions Légales'
    };

    Object.entries(legalPages).forEach(([slug, title]) => {
      const legalHtml = generateLegalPage(slug, title, locale);
      const legalDir = path.join(outputDir, locale, slug);
      ensureDir(legalDir);
      fs.writeFileSync(path.join(legalDir, 'index.html'), legalHtml);
    });
    console.log(`Generated legal pages for locale: ${locale}`);

    // 10. Login Page
    const loginHtml = generateLoginPage(locale);
    fs.writeFileSync(path.join(outputDir, locale, 'login', 'index.html'), loginHtml);
    console.log(`Generated login page for locale: ${locale}`);

    // 11. Projects List Page
    const projectsHtml = generateProjects(projects, locale);
    fs.writeFileSync(path.join(outputDir, locale, 'projects', 'index.html'), projectsHtml);
    console.log(`Generated ${locale}/projects/index.html`);

    // 12. Individual Project Detail Pages
    Object.values(projects).forEach(p => {
      const projectDetailHtml = generateProjectDetail(p, locale);
      if (projectDetailHtml) {
        const projectDir = path.join(outputDir, locale, 'projects', p.id);
        ensureDir(projectDir);
        fs.writeFileSync(path.join(projectDir, 'index.html'), projectDetailHtml);
      }
    });
    console.log(`Generated individual project detail pages for locale: ${locale}`);
  });

  console.log('Site build successful!');
}

main();
