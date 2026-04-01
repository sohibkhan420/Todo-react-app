import { useContext } from "react"
import { racipecontext } from "../Context/RacipeContext"
import RacepiCard from "../RacepiCard"

const Racipe = () => {
   const { data } = useContext(racipecontext)

   const render = data.map((recipe) => (
      <RacepiCard key={recipe.id} recipe={recipe} />

   )) 

   return (
      <div>
         <h1>Recipe List</h1>
         <div className="gap-10 flex ">
            {render}
         </div>
      </div>
   )
}

export default Racipe
