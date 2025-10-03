import { useEffect, useState } from "react";




function Api(){
    const [ud,sud]=useState([])
    useEffect(()=>{
      GetData()
    },[])
 async   function GetData(){
        const url='http://localhost:3000/users'
        let res=await fetch(url)
        res=await res.json();
        // res.map((e)=>{
        //     console.log(e)
        // })
        sud(res)
        //tHis Api Until work until cmd open when cmd close then Api fail

    }
    return(
        <>
        <h1>What Is Api (Application Programming Interface)</h1>
        {
ud.map((e)=>(
    <ul>
        <li>{e.id}</li>
        <li>{e.name}</li>
        {/* <li>{e.email}</li>
        <li>{e.username}</li> */}
        <hr />
    </ul>

))
        }
        </>
    )
}
export default Api
//fake json api practice
//for creating api you need to create folder and then cd and npm install json-server create db.json file then create json file the use npx json-server db.json then copy link to browse index link
//you can add without run create api through json server