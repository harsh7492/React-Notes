import { useState } from 'react'
import Render from './Render'
// for icons npm install lucide-react
import { Eye, EyeOff } from "lucide-react";
function Render2(){
    return(
        <>
        
        <h1>Admin page</h1>
        <h2>unLimited Access</h2>
        </>
    )
}

function Admin(){
    let [c,cu]=useState(false)
    const [sp,st]=useState(false)
    return(
        <>
        {/* <Render></Render>
        <Render2></Render2> */}
        {c?<Render/>:<Render2/>}
        {c?<button onClick={()=>{cu(!c)}}>Switch to Admin</button>:<button onClick={()=>{cu(!c)}}>Switch to User</button>}
        <div>
            <input type={sp?'text':'password'} placeholder='Enter your password'/>
        </div>
        <button onClick={()=>{st(!sp)}} style={{margin:'5px',border:'2px solid green'}}>{sp?<Eye size={20}/>:<EyeOff size={20}/>}</button>
        {/* {sp?'Hide':'Show'} */}
        </>
    )
}
export default  Admin

