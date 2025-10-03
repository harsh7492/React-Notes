import { useState } from "react"
import Extra from "./Extra";

function Toggle(){
    const [d,sd]=useState(false);
    return (
        <>
        <button onClick={()=>sd(!d)}>Show/Hide</button>
        <h2>Toogle</h2>
        {d?<Extra/>:"Hi"}
        </>
    )
}
export default Toggle
//create button to show form by click button