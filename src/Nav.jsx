
import { NavLink } from "react-router-dom"
import Home from "./Routes/Home"
const Nav = () =>{

return (
    <>
    <div className="flex justify-center gap-10">
        <NavLink className={(e)=> e.isActive ? "text-black" : ""} to="/">Home</NavLink>
        <NavLink className={(e)=> e.isActive ? "text-black" : ""} to="/About">About</NavLink>
        <NavLink className={(e)=> e.isActive ? "text-black" : ""} to="/Racipe">Racipe</NavLink>
        <NavLink className={(e)=> e.isActive ? "text-black" : ""} to="/Create">Create Recepi</NavLink>
    </div>
    
    </>
)

}

export default Nav