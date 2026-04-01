import { useContext, useEffect } from "react";
import { useParams } from "react-router-dom"
import { racipecontext } from "../Context/RacipeContext";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";


const RacepiDetail = () =>{
      const { data, setRacepi } = useContext(racipecontext)
      const navigate = useNavigate();
           const params = useParams();
        const recepi = data.find((recepi )=> params.id == recepi.id );
     

        useEffect(()=>{
            console.log("Mounted");
            return ()=>{
                console.log("Unmounte");
            }
        },[])

       const {
             register,
             handleSubmit,
             reset
         } = useForm({
       defaultValues:{
        image: recepi.image,
        title: recepi.title,

       }
         })
     
     const submitHandler =(racepi)=>{
    const index =  data.findIndex((recepi )=> params.id == recepi.id );
    const copydata = [...data];
    copydata[index] ={ ...copydata[index], ...racepi}
    setRacepi(copydata);
            
    }

    const deletehandler = ()=>{
        const index =  data.filter((recepi )=> params.id != recepi.id );
        setRacepi(index);
        navigate("/Racipe");    
    }

 

    return recepi ? (
      <div className="flex gap-100 p-2">
          <div className="block p-2 w-[23vw] rounded bg-gray-800 overflow-hidden shadow" >RacepiDetails
       <h1 className="text-black">{recepi.title}</h1>
        <img className="object-cover w-full h-[10rem]" src={recepi.image} />
        <p>{recepi.description.slice(0, 50)}...{" "}
            <small className="text-red-500">more</small>
        </p>
        </div>

        <div>
            <form onSubmit={handleSubmit(submitHandler)}>
                 <input 
                className="border-b outline-none p-2 "

                {...register("image")}
                placeholder=" Racipe Image"
                type="url" />
                <br />

                <small className="text-red-500">this is how the error is shown </small>
                <br />
                <input 
                className="border-b outline-none p-2"
                 {...register("title")}
                placeholder=" Racipe Title"
                type="text" />
                <br />

                 <small className="text-red-500">this is how the error is shown </small>
                 <br />
                 <textarea
                className="border-b outline-none p-2"
                placeholder="Enter"
                ></textarea>
                <br />

                 <small className="text-red-500">this is how the error is shown </small>
                <br />
                 <textarea 
                className="border-b outline-none p-2"
                placeholder=" Enter ingridiants"
                 ></textarea>
                <br />

                 <small className="text-red-500">this is how the error is shown </small>

                 <br /> 

                 <button  className="p-2 bg-blue-900 rounded mt-10 m-5">Update Racipe</button>
            </form>
                 <button onClick={deletehandler} className="p-2 bg-red-900 rounded mt-10">Delete Racipe</button>

        </div>
      </div>
    ) :(
        "Loading.."
    )
}

export default RacepiDetail