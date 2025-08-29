import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function ChercherJoueur() {
    const [joueurs, setJoueurs] = useState([]);
    const [nomChercher, setNomChercher] = useState("");


    useEffect(() => {
        fetch("http://localhost:3007/joueurs")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch joueurs");
                }
                return response.json();
            })
            .then((data) => setJoueurs(data))
            .catch((error) => console.error(error.message));
    }, []);

    
    const filterJoueur = joueurs.filter((joueur) =>
        joueur.nom.toLowerCase().includes(nomChercher.toLowerCase())
    );

    return (
        <div>
            <h2>Chercher le nom</h2>
            <input
                type="text"
                name="nomChercher"
                value={nomChercher}
                onChange={(e) => setNomChercher(e.target.value)}
                placeholder="Entrez un nom à chercher"
            />

            <h2>Liste des Joueurs</h2>
            <table border={2} style={{ width: "100%", textAlign: "left" }}>
                <thead>
                    <tr>
                        <th>Image du Joueur</th>
                        <th>Nom du Joueur</th>
                        <th>Poste du Joueur</th>
                    </tr>
                </thead>
                <tbody>
                    {filterJoueur.length > 0 ? (
                        filterJoueur.map((joueur) => (
                            <tr key={joueur.id}>
                                <td>
                                    <img
                                        src={joueur.image}
                                        alt={`photo de ${joueur.nom}`}
                                        width={"90px"}
                                    />
                                </td>
                                <td>{joueur.nom} {joueur.prenom}</td>
                                <td>{joueur.poste}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="3" style={{ textAlign: "center" }}>
                                Aucun joueur trouvé
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
            <Link to="/"><button>Back</button></Link>
        </div>
    );
}
