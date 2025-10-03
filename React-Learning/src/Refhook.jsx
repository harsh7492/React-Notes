import { useRef, useState } from "react";
import { href } from "react-router";
import styled from "styled-components";
function Ref() {
  let h1ref = useRef(null);
  let pref = useRef(null);
  let tref = useRef(null);
  let uref = useRef(null);
  let mref = useRef(null);
  let fref = useRef(null);
  let jref = useRef(null);
  let cref = useRef(null);
  let Rref = useRef(null);
  let JSref = useRef(null);
let [text, ct] = useState("Harsh");
  let [text2, ct2] = useState("Rahul");
    let [text3, ct3] = useState("Rajesh");
    let [text4, ct4] = useState("Rohan");
    let [skill,ss]=useState([]);
    let [g,sg]=useState('')
    let [cu,sc]=useState('')

    const Hs=(e)=>{
            // alert(`${e.target.value},${e.target.checked}`);
    // if(e.target.checked){
    //     ss([...skill,e.target.value])
    // }
    // else{
    //     ss([...skill.filter((i)=>i!=e.target.value)])
    // }
        // sg(e.target.value)

        sc(e.target.value)
        }



  const Style = () => {
    h1ref.current.style.border = "2px solid green";
    h1ref.current.style.textAlign = "center";
  };
  const Form = () => {
    tref.current.style.color = "red";
    let user = tref.current.value;
    let pass = uref.current.value;
    let select = "";
    let ch = [];
    if (mref.current.checked) {
      select = mref.current.value;
    }
    if (fref.current.checked) {
      select = fref.current.value;
    }
    if (jref.current.checked) {
      ch.push(jref.current.value);
    }
    if (cref.current.checked) {
      ch.push(cref.current.value);
    }
    if (Rref.current.checked) {
      ch.push(Rref.current.value);
    }
    if (JSref.current.checked) {
      ch.push(JSref.current.value);
    }
    alert(
      `User Name is ${user} and password ${pass} gender is ${select} Skills ${ch}`
    );
    // tref.current.value='Harsh'
  };
  const Myb = styled.button`
    background-color: blue;
    color: white;
    padding: 10px;
    margin: 10px;
  `;
  return (
    <>
      <h1 ref={h1ref}>Learning useRef Hook</h1>
      <Myb
        onClick={() => {
          h1ref.current.style.color = "red";
          h1ref.current.innerText = "Say Hello";
          h1ref.current.style.backgroundColor = "black";
        }}
      >
        Click
      </Myb>
      <Myb onClick={Style}>Change Style</Myb>
      {/* <Myb onClick={Style}>Change Style</Myb> */}
      <p ref={pref}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus,
        a?
      </p>
      <Myb
        onClick={() => {
          pref.current.style.color = "grey";
        }}
      >
        Change Color
      </Myb>
      <form
        action=""
        method="get"
        onSubmit={(e) => {
          e.preventDefault();
          Form();
        }}
      >
        <input ref={tref} type="text" placeholder="Enter User Name" />
        <br />
        <br />
        <input ref={uref} type="password" placeholder="Enter Password" />
        <br />
        <label htmlFor="male">Gender</label>
        <input ref={mref} type="radio" name="Gender" value="Male" id="male" />
        <label htmlFor="">Male</label>
        <input ref={fref} type="radio" name="Gender" value="Female" id="fe" />
        <label htmlFor="">Female</label>
        <br />
        <label htmlFor="Skills">Skills</label>
        <input ref={jref} type="checkbox" id="Skills" value="Java" />
        <label htmlFor="">Java</label>
        <input ref={cref} type="checkbox" id="Skills" value="C" />
        <label htmlFor="">C</label>
        <input ref={Rref} type="checkbox" id="Skills" value="React" />
        <label htmlFor="">React</label>
        <input ref={JSref} type="checkbox" id="Skills" value="JS" />
        <label htmlFor="">JS</label>
        <br />
        <Myb>Login</Myb>
      </form>
      <h1>Two Way Binding Means Dynamically change at Run Time</h1>
      
      <h3>{text}</h3>
      <input type="text" onChange={(e)=>{ct(e.target.value)}} name="" id="" value={text} placeholder="type here" />
      <h3>{text2}</h3>
      <input type="text" onChange={(e)=>{ct2(e.target.value)}} name="" id="" value={text2} placeholder="type here" />
      <h3>{text3}</h3>
      <input type="text" onChange={(e)=>{ct3(e.target.value)}} name="" id="" value={text3} placeholder="type here" />
      <h3>{text4}</h3>
      <input type="text" onChange={(e)=>{ct4(e.target.value)}} name="" id="" value={text4} placeholder="type here" />
      <Myb onClick={()=>{ct('');ct2('');ct3('');ct4('')}}>Clear</Myb>   
    <h1>Select your Skills</h1>
    <input ref={jref} type="checkbox" id="java" onChange={Hs} value="Java" />
        <label htmlFor="java">Java</label>
        <input ref={cref} type="checkbox" id="C" onChange={Hs} value="C" />
        <label htmlFor="C">C</label>
        <input ref={Rref} type="checkbox" onChange={Hs} id="React" value="React" />
        <label htmlFor="React">React</label>
        <input ref={JSref} type="checkbox" onChange={Hs} id="JS" value="JS" />
        <label htmlFor="JS">JS</label>
        <h4>{skill.toString()}</h4>
        <h1>Select your Gender</h1>
        <input type="radio" name="gen" onChange={Hs} value='Male' />
        <label htmlFor="">Male</label>
          <input type="radio" name="gen" onChange={Hs} value='Female' />
          <label htmlFor="">Female</label>
          <h1>{g}</h1>
          <label htmlFor="">Select Course</label>
          <select name="" id="" onChange={Hs}>
            <option value="MCA">MCA</option>
            <option value="BCA">BCA</option>
            
            </select>    
            <h1>{cu}</h1>
    </>
  );
}
export default Ref;
