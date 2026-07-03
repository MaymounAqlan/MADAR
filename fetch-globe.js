const https = require('https');
const fs = require('fs');
const path = require('path');

const gistUrl = 'https://gist.github.com/manuarora700/4f03b7767a9431f2589c14c47377328a';

console.log('Fetching Gist page...');
https.get(gistUrl, (res) => {
  let html = '';
  res.on('data', chunk => html += chunk);
  res.on('end', () => {
    // Find the raw JSON path in the Gist HTML
    const match = html.match(/\/manuarora700\/4f03b7767a9431f2589c14c47377328a\/raw\/[a-f0-9]+\/globe.json/);
    if (match) {
      const rawUrl = 'https://gist.github.com' + match[0];
      console.log('Found raw URL:', rawUrl);
      
      console.log('Downloading globe.json...');
      https.get(rawUrl, (rawRes) => {
        let jsonStr = '';
        rawRes.on('data', chunk => jsonStr += chunk);
        rawRes.on('end', () => {
          try {
            JSON.parse(jsonStr); // Verify it's valid JSON
            const dir = path.join(__dirname, 'src', 'data');
            if (!fs.existsSync(dir)) {
              fs.mkdirSync(dir, { recursive: true });
            }
            fs.writeFileSync(path.join(dir, 'globe.json'), jsonStr);
            console.log('Success! Wrote globe.json to src/data/globe.json');
          } catch (err) {
            console.error('Error parsing downloaded JSON:', err);
          }
        });
      }).on('error', err => console.error('Download error:', err));
    } else {
      console.error('Could not find raw URL in Gist HTML');
    }
  });
}).on('error', err => console.error('Request error:', err));
