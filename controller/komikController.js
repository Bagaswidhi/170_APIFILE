const db = require('../models');
const Genre = db.Genre;
const Komik = db.Komik;
const Penulis = db.Penulis;

async function getAll(req, res) {
    try {
        const komiks = await Komik.findAll({
            include: [
                {
                    model: Penulis,
                    as: "penulis",
                    attributes: ["id", "nama", "email"]
                },
                {
                    model: Genre,
                    as: "genre",
                    through: { attributes: [] },
                }
            ]
        });

        return res.status(200).json(komiks);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

