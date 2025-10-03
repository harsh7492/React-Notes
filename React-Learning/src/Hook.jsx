import { useState } from "react";

function Hook(){
let [count,setCount]=useState(0);
    return(
        <>
        <div className="Counter">
        <h1>Value is {count}</h1>
        {/* <button onClick={()=>{count=count+1;console.log(count);
            document.querySelector('h1').innerText=`Value is ${count}`;
        }}>Counter++</button> */}
        <button onClick={()=>setCount(count+1)}>Counter++</button>
        <br />
        <button onClick={()=>setCount(count-1)}>Countrt--</button>
        </div>
        </>
    )
}
export default Hook;
// <></> these are fragments also you can use div