import  { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function AjouterJoueur() {
    const navigate=useNavigate();
    const [data, setData] = useState({
        image: null,
        nom: "",
        prenom: "",
        poste: "",
    });
    const [message, setMessage] = useState('');

    const handleFile=(e)=>{
        const file=e.target.files[0];
        if (file){
            const reader = new FileReader();
            reader.onloadend=()=>{
                setData({...data,image:reader.result });
            };
            reader.readAsDataURL(file);
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!data.nom || !data.prenom || !data.poste || !data.image) {
            setMessage("Veuillez remplir tous les champs.");
            return;
        }

        fetch("http://localhost:3007/joueurs", {
            method: 'POST',
            headers: { "content-type": "application/json" },
            body: JSON.stringify(data),
        })
        .then((response) => {
            if (response.ok) {
                setMessage("Joueur ajouté avec succès!");
                navigate("/")
            } else {
                setMessage("Erreur lors de l'ajout du Joueur");
            }
        })
        .catch(() => setMessage("Erreur réseau ou problème serveur."));
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <h2>Equipes de Foot Maroc 2024/2025 - Ajouter Joueur</h2>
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
                            onChange={(e) => setData({ ...data, poste: e.target.value })}
                        />
                        GARDIEN
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="poste"
                            value="DEFENSEUR"
                            onChange={(e) => setData({ ...data, poste: e.target.value })}
                        />
                        DEFENSEUR
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="poste"
                            value="MILLIEU"
                            onChange={(e) => setData({ ...data, poste: e.target.value })}
                        />
                        MILLIEU
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="poste"
                            value="ATTAQUAN"
                            onChange={(e) => setData({ ...data, poste: e.target.value })}
                        />
                        ATTAQUAN
                    </label>
                </fieldset>

                <label htmlFor="image">Image:</label><br />
                <input
                    type="file"
                    name="image"
                    onChange={handleFile}
                /><br />

                <button type="submit">Ajouter</button>
                <p>{message}</p>
            </form>
            <Link to="/"><button>Back</button></Link>
        </div>
    );
}
