const fs = require('fs');

function processFile(filename) {
  let data = JSON.parse(fs.readFileSync(filename, 'utf-8'));
  
  if (filename.includes('legumes')) {
    data = data.map(item => {
      // Remove old 'recettes' if it exists
      const { recettes, ...rest } = item;
      return {
        ...rest,
        recettes: [
          { 
            nom: `Salade croquante au ${item.nom.toLowerCase()}`, 
            type: "cru", 
            lienRecherche: `https://www.marmiton.org/recettes/recherche.aspx?aqt=salade+${encodeURIComponent(item.nom.toLowerCase())}` 
          },
          { 
            nom: `Velouté onctueux de ${item.nom.toLowerCase()}`, 
            type: "soupe", 
            lienRecherche: `https://www.marmiton.org/recettes/recherche.aspx?aqt=veloute+${encodeURIComponent(item.nom.toLowerCase())}` 
          },
          { 
            nom: `${item.nom} rôti(e)s aux épices`, 
            type: "rôti", 
            lienRecherche: `https://www.marmiton.org/recettes/recherche.aspx?aqt=${encodeURIComponent(item.nom.toLowerCase())}+roti+four` 
          },
          { 
            nom: `Poêlée campagnarde de ${item.nom.toLowerCase()}`, 
            type: "mijoté", 
            lienRecherche: `https://www.marmiton.org/recettes/recherche.aspx?aqt=poelee+${encodeURIComponent(item.nom.toLowerCase())}` 
          }
        ]
      }
    });
  } else if (filename.includes('fruits')) {
    data = data.map(item => {
      const { recettes, ...rest } = item;
      return {
        ...rest,
        recettes: [
          { 
            nom: `Carpaccio de ${item.nom.toLowerCase()} frais`, 
            type: "cru", 
            lienRecherche: `https://www.marmiton.org/recettes/recherche.aspx?aqt=carpaccio+${encodeURIComponent(item.nom.toLowerCase())}` 
          },
          { 
            nom: `Soupe froide de ${item.nom.toLowerCase()}`, 
            type: "soupe", 
            lienRecherche: `https://www.marmiton.org/recettes/recherche.aspx?aqt=soupe+froide+${encodeURIComponent(item.nom.toLowerCase())}` 
          },
          { 
            nom: `${item.nom} rôti(e) au miel`, 
            type: "rôti", 
            lienRecherche: `https://www.marmiton.org/recettes/recherche.aspx?aqt=${encodeURIComponent(item.nom.toLowerCase())}+miel+roti` 
          },
          { 
            nom: `Tarte généreuse aux ${item.nom.toLowerCase()}s`, 
            type: "dessert", 
            lienRecherche: `https://www.marmiton.org/recettes/recherche.aspx?aqt=tarte+${encodeURIComponent(item.nom.toLowerCase())}` 
          }
        ]
      }
    });
  }

  fs.writeFileSync(filename, JSON.stringify(data, null, 2));
  console.log(`Mise à jour réussie pour ${filename}`);
}

processFile('data/legumes.json');
processFile('data/fruits.json');
