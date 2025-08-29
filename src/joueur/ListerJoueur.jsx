
import {  Link, Outlet, useNavigate } from  "react-router-dom";
import { useEffect, useState } from 'react'
import './styleJoueurs.css'

export default function ListerJoueur() {
    const[joueurs,setJoueurs]=useState([]);
    const[message,setMessage]=useState("");

    const navigate= useNavigate();

    useEffect(()=>{
    fetch("http://localhost:3007/joueurs")
    .then((response)=>response.json() )
    .then((data)=>setJoueurs(data) )
    },[joueurs]);


    const handleSupprimer=(id)=>{
        fetch(`http://localhost:3007/joueurs/${id} `,{
            method:"DELETE"

        } )
        .then(response=>{
            if(response.ok){
                setJoueurs(joueurs.filter((joueur)=>{joueur.id !==id } ) )
                setMessage('Joueur Deleted')
            }else{
                setMessage('Error De Delete Joueur')
            }
        } )
    }

    const loadModifier=(id)=>{
        navigate('/joueur/modifier/'+id);
    }

    

  return (
    <div>
        <h2>Liste des Joueur </h2>
        <table border={2} >
            <thead>
                <tr>
                    <th>Image du Joueur</th>
                    <th>Nom du Joueur</th>
                    <th>Post du Joueur</th>
                    <th colSpan={2}  >Actios</th>
                </tr>
            </thead>
            <tbody>
                {joueurs.map((joueur)=> 
                    <tr key={joueur.id} >
                        <td><img src={joueur.image} alt={`photo de ${joueur.nom}`} width={"100"} />  </td>
                        <td>{joueur.nom} {joueur.prenom} </td>
                        <td>{joueur.poste} </td>
                        <td><button onClick={()=> handleSupprimer(joueur.id)} >Supprimer</button> </td>
                        <td><button onClick={()=>{loadModifier(joueur.id) } }  >Modifier</button> </td>
                    </tr>
                )}
                
            </tbody>
        </table>

        {message}

        <div>
            <h2>Ajouter un neuveu Joueur </h2>
            <Link to="/joueur/ajouter"><button style={{backgroundColor:"#1928", color:"red"}} >Ajouter Joueur</button></Link>
        </div>
        
        <div>
            <h2>Chercher le nom</h2>

             <Link to="/joueur/chercher" >
                <button   > Chercher </button>
             </Link>

        </div>
         
        <br />
        <br />
        
        
    </div>
  )
}
