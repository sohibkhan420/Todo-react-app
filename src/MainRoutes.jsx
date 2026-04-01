import React from 'react'
import { Route, Routes } from "react-router-dom"
import Home from "./Routes/Home"
import About from "./Routes/About"
import Racipe from "./Routes/Racipe"
import Create from "./Routes/Create"
import RacepiDetail from "./Routes/RacepiDetail"

const MainRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/About" element={<About />} />
      <Route path="/Racipe" element={<Racipe />} />
      <Route path="/Racepi/Detail/:id" element={<RacepiDetail />} />
      <Route path="/Create" element={<Create />} />
    </Routes>
  )
}

export default MainRoutes