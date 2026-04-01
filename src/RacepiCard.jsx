import { Link } from "react-router-dom";

const RacepiCard = (props)=>{
    const {id, title,image, description,ingredients} = props.recipe;
    return(
        <Link to={`/Racepi/Detail/${id}`} className="block p-2 w-[23vw] rounded bg-gray-800 overflow-hidden shadow ">
        <h1 className="text-black">{title}</h1>
        <img className="object-cover w-full h-[10rem]" src={image} />
        <p>{description.slice(0, 100)}...{" "}
            <small className="text-red-500">more</small>
        </p>
        
        
        </Link>
    )
}


export default RacepiCard