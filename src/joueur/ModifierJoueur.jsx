import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from "react-router-dom";

export default function ModifierJoueur() {
    const { joueurId } = useParams();
    const navigate = useNavigate();
    const [message, setMessage] = useState('');
    const [data, setData] = useState({
        image: null,
        nom: "",
        prenom: "",
        poste: "",
    });

    
    useEffect(() => {
        fetch(`http://localhost:3007/joueurs/${joueurId}`)
            .then((resp) => resp.json())
            .then((resp) => {
                setData({
                    nom: resp.nom,
                    prenom: resp.prenom,
                    poste: resp.poste,
                    image: resp.image , 
                });
            })
            .catch((err) => {
                console.log(err.message);
            });
    }, [joueurId]);

    
    const handleFile = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setData({ ...data, image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    
    const handleSubmit = (e) => {
        e.preventDefault();

        fetch(`http://localhost:3007/joueurs/${joueurId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        })
            .then(() => {
                alert('Saved successfully.');
                navigate('/');
            })
            .catch((err) => {
                console.log(err.message);
            });
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <h2>Equipes de Foot Maroc 2024/2025 - Modifier Joueur</h2>

                <label htmlFor="nom">Nom:</label><br />
                <input
                    type="text"
                    id="nom"
                    name="nom"
                    value={data.nom}
                    onChange={(e) => setData({ ...data, nom: e.target.value })}
                /><br />

                <label htmlFor="prenom">Prénom:</label><br />
                <input
                    type="text"
                    id="prenom"
                    name="prenom"
                    value={data.prenom}
                    onChange={(e) => setData({ ...data, prenom: e.target.value })}
                /><br />

                <fieldset>
                    <legend>Poste Joueur:</legend>
                    <label>
                        <input
                            type="radio"
                            name="poste"
                            value="GARDIEN"
                            checked={data.poste === "GARDIEN"}
                            onChange={(e) => setData({ ...data, poste: e.target.value })}
                        />
                        GARDIEN
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="poste"
                            value="DEFENSEUR"
                            checked={data.poste === "DEFENSEUR"}
                            onChange={(e) => setData({ ...data, poste: e.target.value })}
                        />
                        DEFENSEUR
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="poste"
                            value="MILIEU"
                            checked={data.poste === "MILIEU"}
                            onChange={(e) => setData({ ...data, poste: e.target.value })}
                        />
                        MILIEU
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="poste"
                            value="ATTAQUANT"
                            checked={data.poste === "ATTAQUANT"}
                            onChange={(e) => setData({ ...data, poste: e.target.value })}
                        />
                        ATTAQUANT
                    </label>
                </fieldset>

                <label htmlFor="image">Image:</label><br />
                <input
                    type="file"
                    name="image"
                    accept="image/*"
                    
                    onChange={handleFile}
                /><br />

                <button type="submit">Modifier</button>
                <p>{message}</p>
            </form>
            <Link to="/"><button>Back</button></Link>
        </div>
    );
}
