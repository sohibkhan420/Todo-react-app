
import { useEffect } from "react";
import axios from "../utils/axios"

const Home =  ()=>{
   
    const gerProduct =  async () =>{
        try {
            const {data} = await axios.get("/products")
            console.log(data);
        } catch (error) {
            console.log(error);
        }
    }

    

    return (
        <div> 
           <h1>Home</h1>
           <button onClick={gerProduct}>Get Product</button>
        </div>
    )
}

export default Home