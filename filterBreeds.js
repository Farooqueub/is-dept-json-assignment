// filterBreeds.js
// Usage: node filterBreeds.js m  → Filters breeds starting with 'm'
// Defaults to 'b' if no letter is provided

const API = 'https://dog.ceo/api/breeds/list/all';

// Get the requested letter from the command line or default to 'b'
function getLetter() {
  const arg = (process.argv[2] || 'b').trim().toLowerCase();
  if (!/^[a-z]$/.test(arg)) {
    console.error('Please provide a single letter A–Z.');
    process.exit(1);
  }
  return arg;
}

// Fetch data from the Dog CEO API
async function getData() {
  const res = await fetch(API);
  if (!res.ok) throw new Error('Failed to fetch breeds');
  const json = await res.json();
  if (json.status !== 'success' || !json.message) {
    throw new Error('Bad API response');
  }
  return json.message; // Format: { breed: [subbreeds] }
}

// Build a numbered list of breeds and sub-breeds
function buildOutput(data, letter) {
  const names = Object.keys(data)
    .filter((b) => b.startsWith(letter))
    .sort();

  if (names.length === 0) return `No breeds found for letter '${letter}'.`;

  let n = 1;
  return names
    .map((b) => {
      const subs = (data[b] || []).slice().sort();
      return subs.length
        ? `${n++}. ${b} (sub-breeds: ${subs.join(', ')})`
        : `${n++}. ${b}`;
    })
    .join('\n');
}

// Main function to run the program
(async () => {
  try {
    const letter = getLetter();
    const data = await getData();
    console.log(buildOutput(data, letter));
  } catch (e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
})();
