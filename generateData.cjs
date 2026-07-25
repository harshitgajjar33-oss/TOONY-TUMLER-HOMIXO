const fs = require('fs');

const challenges = [
  { day: 1, title: 'Welcome & Follow', desc: 'Kick off your journey! Follow @homixolifestyle on Instagram. DM us a screenshot for a special welcome surprise!' },
  { day: 2, title: 'First Sip Story', desc: 'Fill your 1200ml Tumbler, take a selfie, and post an Insta story. Tag @homixolifestyle so we can re-post you!' },
  { day: 3, title: 'Recipe Master', desc: 'Try any recipe from our list (Gym, Office, School, or Tour). Post a picture of your drink and tag us.' },
  { day: 4, title: 'Review & WIN!', desc: 'Write an honest review of your Tumbler. Share the live link to our WhatsApp (94296 09789) and get a SURE FREE GIFT!' },
  { day: 5, title: 'Hydration Flex', desc: 'Drink 2 full Tumblers today (2400ml). Post a story when you finish the second one and tag us to prove it!' },
  { day: 6, title: 'Creator Mode', desc: 'Invent your very own Tumbler recipe! Post the ingredients and a picture on Insta, tag us, and we might feature you.' },
  { day: 7, title: 'Share The Secret', desc: 'Send this challenge page to 2 friends. Send a screenshot to our WhatsApp (94296 09789) for an exclusive discount code.' },
  { day: 8, title: 'Outdoor Adventure', desc: 'Take your Tumbler outside (Park, Gym, or Tour). Take an aesthetic picture and tag @homixolifestyle.' },
  { day: 9, title: 'Video Review', desc: 'Post a 15-second video review on your Insta story showing why you love the Tumbler. Tag us!' },
  { day: 10, title: 'Ultimate Finisher', desc: 'You did it! Send a message to our WhatsApp (94296 09789) saying "CHALLENGE COMPLETE" with a link to your final Insta story to claim your Ultimate Finisher Gift!' }
];

const categories = ['Gym', 'Office', 'School', 'Tour'];
const bases = [
  { name: 'Water', cals: '0 kcal' },
  { name: 'Green Tea', cals: '5 kcal' },
  { name: 'Coconut Water', cals: '45 kcal' },
  { name: 'Almond Milk', cals: '60 kcal' },
  { name: 'Black Coffee', cals: '5 kcal' }
];

const flavors = ['Lemon Mint', 'Berry Blast', 'Mango Tango', 'Peach Sunrise', 'Cucumber Chill', 'Vanilla Protein', 'Matcha Glow', 'Citrus Power', 'Apple Spice', 'Tropical Mix'];
const adjectives = ['Energizing', 'Refreshing', 'Soothing', 'Hydrating', 'Recovery', 'Focus', 'Power', 'Chill', 'Detox', 'Boost'];

const recipes = [];
let idCounter = 1;

for (let i = 0; i < 50; i++) {
  const category = categories[i % 4];
  const base = bases[i % bases.length];
  const flavor = flavors[i % flavors.length];
  const adj = adjectives[i % adjectives.length];
  
  const isGym = category === 'Gym';
  const isOffice = category === 'Office';
  const isSchool = category === 'School';
  
  let time = (3 + (i % 5)) + ' mins';
  let cals = (parseInt(base.cals) + (i % 10) * 15) + ' kcal';
  if (isGym) cals = (120 + (i % 5) * 20) + ' kcal (Protein/Energy packed)';
  if (isSchool) cals = (80 + (i % 5) * 10) + ' kcal (Brain food)';
  
  recipes.push({
    id: idCounter++,
    category: category,
    title: `${adj} ${flavor} (${category} Special)`,
    calories: cals,
    time: time,
    desc: `The perfect ${category.toLowerCase()} companion. This ${adj.toLowerCase()} blend keeps you hydrated and at your peak performance all day long in your 1200ml Tumbler.`,
    ingredients: `1000ml ${base.name}, Fresh Fruits/Herbs for ${flavor}, Ice cubes, 1 tbsp Honey/Agave (optional)`,
    prep: `1. Prepare your fresh ingredients.\n2. Add the ingredients to your Tumbler.\n3. Pour in the 1000ml ${base.name}.\n4. Top with ice to the brim to keep it 24H cold.\n5. Shake well and enjoy your ${category} day!`
  });
}

const fileContent = `export const challengeDays = ${JSON.stringify(challenges, null, 2)};\n\nexport const recipes = ${JSON.stringify(recipes, null, 2)};\n`;

fs.writeFileSync('src/data.js', fileContent);
console.log('data.js generated successfully!');
