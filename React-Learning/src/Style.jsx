// import { useState } from "react"

// function Style(){
//     const [t,ct]=useState('black');
//     const my={
//         color:'green',
//         backgroundColor:'orange',
//         textAlign:'center',
//         border:'2px solid blue',
//         margin:'30px'
//     }
//     const [s,cs]=useState(
//         {
//             width:'300px',
//             border:'4px solid black'
//         }
//     )
//     const uT=(bg,tc)=>{
//         cs({...s,backgroundColor:bg});
//         ct(tc)
//     }
//     const [h,ch]=useState(my)
//     const [hc,chc]=useState(false)
//     const [kk,ck]=useState('white')
//     return (
//         <>
//         <h1 style={{color:'red',backgroundColor:'black',textAlign:'center'}}>We are learn style</h1>
//         <h1 style={my}>React Js</h1>
//         <button onClick={()=>{uT('black','red')}}>Dark</button>
//         <br /><br />
//         <button onClick={()=>{uT('purple','grey')}}>Light</button>
//         <div>
//          <div style={s}>
//             <h1 style={{color:t}}>Complex</h1>
//             <img style={{width:'250px',height:'250px',margin:'50px',border:'5px solid red'}} src='src/WhatsApp Image 2024-11-14 at 8.16.00 PM.jpg' alt="error" />
//         </div>
//         <div>
//         <h1 style={my}>Dynamic Style</h1>
//         <h2 style={my}>Hello Hi</h2>
//         </div>
//         </div>
//         <h1 style={h}>Harsh</h1>
//         <h1 style={{...my,color:kk}}>Rai</h1>
//         <button onClick={()=>{ck('red')}}>change</button>
//         <h2 style={{...my,color:hc?'black':'white'}}>Rahul</h2>
//         <button onClick={()=>{ch({...h,borderRadius:'5px'})}}>Change</button>
//         <button onClick={()=>{chc(!hc)}}>Light</button>
//         </>
//     )
// }
import "./External.css";
function Profile() {
  return (
    <>
      <h1 className="Head">Profile Render</h1>
      <div className="Parent">
        <div className="My">
        <div>
        <img className='img' src="src/WhatsApp Image 2024-11-14 at 8.16.00 PM.jpg" alt="" />
      </div>
      <div className="User">
        <h3>Harsh</h3>
        <h4>React Developer</h4>
      </div>
      </div>
      <div className="My">
        <div>
        <img className='img' src="src/WhatsApp Image 2024-11-14 at 8.16.00 PM.jpg" alt="" />
      </div>
      <div className="User">
        <h3>Harsh</h3>
        <h4>React Developer</h4>
      </div>
      </div>
      <div className="My">
        <div>
        <img className='img' src="src/WhatsApp Image 2024-11-14 at 8.16.00 PM.jpg" alt="" />
      </div>
      <div className="User">
        <h3>Harsh</h3>
        <h4>React Developer</h4>
      </div>
      </div>
      </div>
    </>
  );
}
function Style() {
  return (
    <>
      <h1>External Style</h1>
      <Profile />
    </>
  );
}
export default Style;
//main drawback of external css if any component find class name of css then no need to import it automatic without import if you use same name globally excess
//you can use module css for this problem change name to style.module.css and import style from './style.module.css' and use class name as {style.Head} {style.Parent} it work only where you import