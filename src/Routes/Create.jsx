import { useForm } from "react-hook-form"
import { nanoid } from "nanoid"
import { racipecontext } from "../Context/RacipeContext"
import  {useContext}  from "react"

const Create = ()=>{

const {data, setRacepi} = useContext(racipecontext);
    const {
        register,
        handleSubmit,
        reset
    } = useForm()


    const submitHandler =(racepi)=>{
        racepi.id = nanoid()
        setRacepi([...data, racepi]);

        // const copydata = [...data];
        // copydata.push(racepi);
        // setRacepi(copydata);
        reset();
    }
    return(
        <div>
            <h1>Create Racepi</h1>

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
                {...register("description")}
                placeholder="Enter"
                ></textarea>
                <br />

                 <small className="text-red-500">this is how the error is shown </small>
                <br />
                 <textarea 
                className="border-b outline-none p-2"
                {...register("ingredients")}
                placeholder=" Enter ingridiants"
                 ></textarea>
                <br />

                 <small className="text-red-500">this is how the error is shown </small>

                 <br /> 

                 <button className="p-2 bg-gray-900 rounded mt-10">Submit Racipe</button>
            </form>
        </div>
    )
}

export default Create