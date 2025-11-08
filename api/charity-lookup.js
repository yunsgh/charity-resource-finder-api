// api/charity-lookup.js

// Simulation d'une base de données locale d'organisations caritatives vérifiées.
// En réalité, vous maintiendriez cette liste via des sources gouvernementales ou ONG.
const CHARITY_DB = [
    {
        name: "Banque Alimentaire Paris 1er",
        postal_code: "75001",
        resource_type: "foodbank",
        address: "12 Rue de la Charité",
        coordinates: { lat: 48.863, lon: 2.336 },
        status: "Verified 2025"
    },
    {
        name: "Refuge Saint-Michel",
        postal_code: "75001",
        resource_type: "shelter",
        address: "2 Place de l'Abbé-Basset",
        coordinates: { lat: 48.860, lon: 2.340 },
        status: "Verified 2025"
    },
    {
        name: "Secours Populaire Marseille Centre",
        postal_code: "13001",
        resource_type: "foodbank",
        address: "20 Boulevard des Dames",
        coordinates: { lat: 43.303, lon: 5.367 },
        status: "Verified 2025"
    },
    // Vous ajouteriez des milliers d'entrées ici, c'est ce que le client achète
];

module.exports = async (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*'); 

    const { postal_code, resource_type } = req.query;

    if (!postal_code) {
        return res.status(400).json({
            success: false,
            error: "Veuillez fournir le paramètre 'postal_code' (Code postal/ZIP) pour la recherche locale."
        });
    }

    // 1. Filtrage sur le code postal
    let results = CHARITY_DB.filter(item => 
        item.postal_code === postal_code
    );

    // 2. Filtrage optionnel sur le type de ressource (ex: foodbank, shelter)
    if (resource_type) {
        const type_lower = resource_type.toLowerCase();
        results = results.filter(item => 
            item.resource_type.toLowerCase() === type_lower
        );
    }
    
    if (results.length === 0) {
        return res.status(404).json({
            success: false,
            error: `Aucune ressource de type '${resource_type || 'tous'}' trouvée pour le code postal ${postal_code}.`
        });
    }

    res.status(200).json({
        success: true,
        query: { postal_code, resource_type },
        count: results.length,
        data: results
    });
};
