import React from 'react'
import { Outlet } from 'react-router-dom'
import ListerJoueur from './ListerJoueur'

function JouresLayout() {
  return (
    <div>
        <Outlet/>
    </div>
  )
}

export default JouresLayout