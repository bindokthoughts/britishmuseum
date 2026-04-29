const fs = require('fs');
const path = require('path');

// 1. Generate landscapeCoords.json
const landscapeCoords = [];
for (let i = 0; i < 2; i++) {
  const coords = [];
  const colors = [];
  for (let j = 0; j < 500; j++) { // 500 points
    coords.push(Math.floor(Math.random() * 65535));
    coords.push(Math.floor(Math.random() * 65535));
    coords.push(Math.floor(Math.random() * 65535));

    colors.push(Math.floor(Math.random() * 16));
    colors.push(Math.floor(Math.random() * 16));
    colors.push(Math.floor(Math.random() * 16));
  }
  landscapeCoords.push({ coords, colors });
}

fs.writeFileSync(
  path.join(__dirname, 'public', 'js', 'landscapeCoords.json'),
  JSON.stringify(landscapeCoords)
);

// 2. Generate api/overview.json
const categories = ['art and design', 'living and dying', 'power and identity', 'religion and belief', 'trade and conflict'];
const cultures = ['Education', 'Americas', 'Asia', 'Europe', 'Oceania'];

const overview = [];
for (let i = 0; i < 50; i++) {
  overview.push({
    bullet: `obj-${i}`,
    title: `Mock Object ${i}`,
    descriptionHTML: `<p>This is a mock description for object ${i}.</p>`,
    categoryName: categories[i % categories.length],
    cultureName: cultures[i % cultures.length],
    subCultureName: `Region ${i}`,
    dateCreated: Math.floor(Math.random() * 4000) - 2000, // -2000 to 2000
    mainImageURL: 'https://via.placeholder.com/600',
    thumbnailURL: 'https://via.placeholder.com/150',
    images: [
      { mainURL: 'https://via.placeholder.com/600', thumbnailURL: 'https://via.placeholder.com/150' }
    ],
    audioClips: [],
    youtubeVideo: '',
    lat: 51.5194,
    lng: -0.1269,
    zoomLevel: 5
  });
}

fs.writeFileSync(
  path.join(__dirname, 'public', 'api', 'overview.json'),
  JSON.stringify(overview, null, 2)
);

console.log('Mock data generated.');
