const https = require('https');
const fs = require('fs');
const path = require('path');

const baseUrl = 'https://www.stoneinvestment.fr';

// Helper to delay execution
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

// Helper to fetch page content (HTML)
function fetchPage(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to fetch ${url}: Status ${res.statusCode}`));
        return;
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

// Scrape sitemap and extract all URLs
async function getSitemapUrls() {
  const sitemapUrl = baseUrl + '/sitemap.xml';
  console.log('Fetching sitemap.xml...');
  const xml = await fetchPage(sitemapUrl);
  
  const locRegex = /<loc>(https:\/\/www\.stoneinvestment\.fr\/[^<]+)<\/loc>/g;
  let match;
  const urls = [];
  while ((match = locRegex.exec(xml)) !== null) {
    urls.push(match[1]);
  }
  return urls;
}

// Extract specs from HTML using flexible regex
function extractSpecs(html) {
  const specs = {};
  const getVal = (key, isFloat = false) => {
    const regex = new RegExp(`\\\\*"${key}\\\\*"\s*:\s*(?:\\\\*")?([\\d.]+)(?:\\\\*")?`, 'i');
    const match = html.match(regex);
    if (match) {
      return isFloat ? parseFloat(match[1]) : parseInt(match[1]);
    }
    return null;
  };

  specs.bedrooms = getVal('bedrooms');
  specs.bathrooms = getVal('bathrooms');
  specs.floorArea = getVal('totalFloorArea') || getVal('floorArea');
  specs.landArea = getVal('landArea', true);
  specs.price = getVal('price');
  
  // Find price currency
  const currencyMatch = html.match(/\\\\*"priceCurrency\\\\*"\s*:\s*\\\\*"([^"\\]+)\\\\*"/i);
  if (currencyMatch) {
    specs.priceCurrency = currencyMatch[1];
  } else {
    const currencyMatch2 = html.match(/"priceCurrency"\s*:\s*"([^"]+)"/i);
    if (currencyMatch2) specs.priceCurrency = currencyMatch2[1];
  }

  return specs;
}

// Parse a single property page
function parsePropertyPage(html, id, locale) {
  // Title
  const titleMatch = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  let title = titleMatch ? titleMatch[1].trim() : '';
  // Clean title (remove html entities or trailing stuff)
  title = title.replace(/&#x27;/g, "'").replace(/&nbsp;/g, ' ').trim();

  // GeoCoordinates from schema
  let lat = null, lng = null;
  const geoMatch = html.match(/"geo"\s*:\s*\{\s*"@type"\s*:\s*"GeoCoordinates"\s*,\s*"latitude"\s*:\s*"([^"]+)"\s*,\s*"longitude"\s*:\s*"([^"]+)"/i);
  if (geoMatch) {
    lat = parseFloat(geoMatch[1]);
    lng = parseFloat(geoMatch[2]);
  }

  // Address
  let address = '';
  // Let's look for addressCountry or address text in HTML
  // Let's find "address": {"@type":"PostalAddress"...
  const addrMatch = html.match(/"address"\s*:\s*\{\s*"@type"\s*:\s*"PostalAddress"[\s\S]*?"streetAddress"\s*:\s*"([^"]+)"/i);
  if (addrMatch) {
    address = addrMatch[1].replace(/\\/g, '');
  } else {
    // Fallback: search for Rue de Provence, etc. in HTML
    const streetMatch = html.match(/class="text-stone-500 font-sans[^"]*"[^>]*>Address<\/p><p[^>]*>([\s\S]*?)<\/p>/i);
    if (streetMatch) address = streetMatch[1].trim();
  }

  // Country code to map region
  let countryCode = 'FR';
  const countryMatch = html.match(/"addressCountry"\s*:\s*"([^"]+)"/i);
  if (countryMatch) countryCode = countryMatch[1];
  const region = countryCode === 'MU' ? 'mauritius' : 'provence';

  // Images
  const imgRegex = new RegExp(`https://res\\.cloudinary\\.com/[^"\\s>]*${id}[^"\\s>]*\\.jpg`, 'g');
  const images = Array.from(new Set(html.match(imgRegex) || [])).map(img => img.replace(/\\/g, ''));

  // Description paragraphs
  const descMatch = html.match(/class="markdown-content[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  let paragraphs = [];
  if (descMatch) {
    const pRegex = /<p>([\s\S]*?)<\/p>/gi;
    let pMatch;
    while ((pMatch = pRegex.exec(descMatch[1])) !== null) {
      paragraphs.push(pMatch[1].replace(/&nbsp;/g, ' ').replace(/&#x27;/g, "'").trim());
    }
  }

  const specs = extractSpecs(html);
  specs.region = region;

  return {
    title,
    address,
    lat,
    lng,
    images,
    paragraphs,
    specs
  };
}

// Parse news page
function parseNewsPage(html) {
  const titleMatch = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const title = titleMatch ? titleMatch[1].trim().replace(/&#x27;/g, "'").replace(/&nbsp;/g, ' ') : '';

  // Find article content
  const contentMatch = html.match(/class="markdown-content[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  const paragraphs = [];
  if (contentMatch) {
    const pRegex = /<p>([\s\S]*?)<\/p>/gi;
    let pMatch;
    while ((pMatch = pRegex.exec(contentMatch[1])) !== null) {
      paragraphs.push(pMatch[1].replace(/&nbsp;/g, ' ').replace(/&#x27;/g, "'").trim());
    }
  }

  // Find image
  const imgMatch = html.match(/https:\/\/res\.cloudinary\.com\/[^"'\s>]+\.jpg/i);
  const image = imgMatch ? imgMatch[0].replace(/\\/g, '') : null;

  return { title, paragraphs, image };
}

// Parse project page
function parseProjectPage(html) {
  const titleMatch = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const title = titleMatch ? titleMatch[1].trim().replace(/&#x27;/g, "'").replace(/&nbsp;/g, ' ') : '';

  // About project / markdown-content
  const contentMatch = html.match(/class="markdown-content[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  const paragraphs = [];
  if (contentMatch) {
    const pRegex = /<p>([\s\S]*?)<\/p>/gi;
    let pMatch;
    while ((pMatch = pRegex.exec(contentMatch[1])) !== null) {
      paragraphs.push(pMatch[1].replace(/&nbsp;/g, ' ').replace(/&#x27;/g, "'").trim());
    }
  }

  // Find images
  const imgRegex = /https:\/\/res\.cloudinary\.com\/[^"'\s>]+\.jpg/gi;
  const images = Array.from(new Set(html.match(imgRegex) || [])).map(img => img.replace(/\\/g, ''));

  return { title, paragraphs, images };
}

async function main() {
  const dataDir = path.join(__dirname, '..', 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const urls = await getSitemapUrls();
  console.log(`Total sitemap URLs: ${urls.length}`);

  // 1. Scraping Properties
  const enPropUrls = urls.filter(u => u.includes('/en/properties/') && !u.includes('?'));
  const frPropUrls = urls.filter(u => u.includes('/fr/properties/') && !u.includes('?'));

  const properties = {};

  console.log(`Found ${enPropUrls.length} properties to scrape.`);
  
  for (let i = 0; i < enPropUrls.length; i++) {
    const enUrl = enPropUrls[i];
    const id = enUrl.split('/').pop();
    
    // Find matching French URL
    const frUrl = frPropUrls.find(u => u.endsWith(id)) || `${baseUrl}/fr/properties/${id}`;

    console.log(`[${i + 1}/${enPropUrls.length}] Scraping property ${id}...`);
    
    try {
      const enHtml = await fetchPage(enUrl);
      const enData = parsePropertyPage(enHtml, id, 'en');
      
      await delay(150);
      
      let frData = null;
      try {
        const frHtml = await fetchPage(frUrl);
        frData = parsePropertyPage(frHtml, id, 'fr');
      } catch (err) {
        console.warn(`Warning: Could not fetch French version for property ${id}: ${err.message}`);
      }

      properties[id] = {
        id,
        price: enData.specs.price,
        priceCurrency: enData.specs.priceCurrency || 'EUR',
        lat: enData.lat,
        lng: enData.lng,
        images: enData.images.length > 0 ? enData.images : (frData ? frData.images : []),
        en: {
          title: enData.title,
          address: enData.address,
          paragraphs: enData.paragraphs,
          specs: enData.specs
        },
        fr: frData ? {
          title: frData.title,
          address: frData.address,
          paragraphs: frData.paragraphs,
          specs: frData.specs
        } : null
      };

    } catch (err) {
      console.error(`Error scraping property ${id}:`, err.message);
    }
    await delay(150);
  }

  fs.writeFileSync(path.join(dataDir, 'properties.json'), JSON.stringify(properties, null, 2));
  console.log('Saved properties.json');

  // 2. Scraping Projects
  const enProjUrls = urls.filter(u => u.includes('/en/projects/') && !u.includes('?'));
  const projects = {};

  console.log(`Found ${enProjUrls.length} projects to scrape.`);
  for (let i = 0; i < enProjUrls.length; i++) {
    const enUrl = enProjUrls[i];
    const id = enUrl.split('/').pop();
    const frUrl = enUrl.replace('/en/projects/', '/fr/projects/');

    console.log(`[${i + 1}/${enProjUrls.length}] Scraping project ${id}...`);

    try {
      const enHtml = await fetchPage(enUrl);
      const enData = parseProjectPage(enHtml);

      await delay(150);

      let frData = null;
      try {
        const frHtml = await fetchPage(frUrl);
        frData = parseProjectPage(frHtml);
      } catch (err) {
        console.warn(`Warning: Could not fetch French version for project ${id}`);
      }

      projects[id] = {
        id,
        images: enData.images.length > 0 ? enData.images : (frData ? frData.images : []),
        en: {
          title: enData.title,
          paragraphs: enData.paragraphs
        },
        fr: frData ? {
          title: frData.title,
          paragraphs: frData.paragraphs
        } : null
      };
    } catch (err) {
      console.error(`Error scraping project ${id}:`, err.message);
    }
    await delay(150);
  }
  fs.writeFileSync(path.join(dataDir, 'projects.json'), JSON.stringify(projects, null, 2));
  console.log('Saved projects.json');

  // 3. Scraping News
  const enNewsUrls = urls.filter(u => u.includes('/en/news/') && !u.includes('?'));
  const news = {};

  console.log(`Found ${enNewsUrls.length} news articles to scrape.`);
  for (let i = 0; i < enNewsUrls.length; i++) {
    const enUrl = enNewsUrls[i];
    const slug = enUrl.split('/').pop();
    const frUrl = enUrl.replace('/en/news/', '/fr/news/');

    console.log(`[${i + 1}/${enNewsUrls.length}] Scraping news article ${slug}...`);

    try {
      const enHtml = await fetchPage(enUrl);
      const enData = parseNewsPage(enHtml);

      await delay(150);

      let frData = null;
      try {
        const frHtml = await fetchPage(frUrl);
        frData = parseNewsPage(frHtml);
      } catch (err) {
        console.warn(`Warning: Could not fetch French version for news ${slug}`);
      }

      news[slug] = {
        slug,
        image: enData.image || (frData ? frData.image : null),
        en: {
          title: enData.title,
          paragraphs: enData.paragraphs
        },
        fr: frData ? {
          title: frData.title,
          paragraphs: frData.paragraphs
        } : null
      };
    } catch (err) {
      console.error(`Error scraping news article ${slug}:`, err.message);
    }
    await delay(150);
  }
  fs.writeFileSync(path.join(dataDir, 'news.json'), JSON.stringify(news, null, 2));
  console.log('Saved news.json');

  console.log('Scraping complete!');
}

main().catch(console.error);
