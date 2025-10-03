import { useEffect, useState } from "react";









function Effect(){
    let [d,sd]=useState(0)
    let [c,cc]=useState(0)

    function Hello(){
        alert('hi');
    }
    function Hello1(){
        alert('hello');
    }
   useEffect(()=>{
    Hello();
   },[d,c])
   useEffect(()=>{
    Hello1();
   },[c])
   //control function calling
   //These work like callback first is fun parameter second is state
   //when we call hello is also called when state update then function recall thats why use use effect
    return (
        <>
        <h1>Use Effect</h1>
<button onClick={()=>{sd(d+1)}}>click {d}</button>
<button onClick={()=>{cc(c+1)}}>click {c}</button>

        </>
    )
}
export default Effect;