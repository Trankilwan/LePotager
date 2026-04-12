const fs = require('fs');
const path = require('path');

function createPage(src, dest, replacements) {
    let content = fs.readFileSync(src, 'utf-8');
    for (const [key, val] of Object.entries(replacements)) {
        content = content.split(key).join(val);
    }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, content);
    console.log(`Created ${dest}`);
}

const replacements = {
    'fruits': 'champignons',
    'Fruits': 'Champignons',
    'fruit': 'champignon',
    'Fruit': 'Champignon',
    '🍎': '🍄'
};

createPage('app/fruits/page.tsx', 'app/champignons/page.tsx', replacements);
createPage('app/fruits/[slug]/page.tsx', 'app/champignons/[slug]/page.tsx', replacements);
