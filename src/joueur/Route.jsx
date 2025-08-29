import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ListerJoueur from './ListerJoueur'
import AjouterJoueur from './AjouterJoueur'
import ChercherJoueur from './ChercherJoueur'
import ModifierJoueur from './ModifierJoueur'
import JouresLayout from './JouresLayout'

function Route() {
    const router = createBrowserRouter(
        [{
            path:'/',
            element:<JouresLayout/>,
            children:[
                {path:'/', element:<ListerJoueur/> },
                {path:'/joueur/chercher',element:<ChercherJoueur/> },
                {path:'/joueur/ajouter', element:<AjouterJoueur/>},
                {path:'/joueur/modifier/:joueurId' ,element:<ModifierJoueur/>}
            ]
        }
        ]
    )
  return (
    <RouterProvider router={router}/>
  )
}

export default Route