// function Hello(){

//   return  <h1>Hi Baby</h1>
// }
// import { Head } from "./FIrst";
// import { Second } from "./Second";
// import { Random } from "./Random";
// import { useState } from "react";
// function Hello(){
// let [c,sc]=useState(0)
//   return  <div>
//         <h1>Hi Bay</h1>
//         <Head/>
//         <Second/>
//         <Random/>
//         <Random/>
//         <h2>Count Value={c}</h2>
//         <button class='btn btn-danger'onClick={()=>{sc(c=>c+1)}}>Click</button>
//          </div>
// }
// import Project from "./Project1";
// import Nav from "./Nav";
// import './Home.css'
// function App() {
//   return (
//     <>
//   <Nav/>
//   <Project/>
// </>
//   )
// }
// to install bootstrap need copy link
//Routing is used to spa  React Router Routes Tag
// npm i react-router
import { Routes, Route } from "react-router";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Login from "./Login";
import Menu from "./Link";
import Menubar from "./Menubar";
import "./Home.css";
import Admin from "./Admin";
import Employee from "./Employee";
import Free from "./Free";
import User from "./User";
import Ud from "./Ud";
function App() {
  return (
    <>
    {/* <Menu/> */}
      <Routes>
        <Route element={<Menu />}>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/Contact" element={<Contact />}></Route>
          <Route path="/user" element={<User />}></Route>
          <Route path="/user/:id" element={<Ud />}></Route>
        </Route>

        <Route path="/Login" element={<Login />}>
          <Route path="Admin" element={<Admin />} />
          <Route path="Employee" element={<Employee />} />
          <Route path="FreeLancer" element={<Free />} />
        </Route>
        <Route path="/*" element={<Menubar />} />
      </Routes>
    </>
  );
}
export default App;
