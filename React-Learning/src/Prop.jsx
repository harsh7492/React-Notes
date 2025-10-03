import Child1 from "./Child1";

function Prop() {
  let sd = {
    name: "Hi",
    message: "Bye",
  };
  let sd2 = {
    name: "Hi",
    message: "Bye",
  };
  let sd3 = {
    name: "Hi",
    message: "Bye",
  };
  let ar = [
    { name: "Hi", message: "Bye" },
    { name: "Harsh", message: "I am possible" },
    { name: "Rahul", message: "Hello" },
  ];
  let ar2=[1,2,3,4];
  return (
    <>
      <h1>Learning Props</h1>
      {/* <Child1 M={sd} name={'Harsh'} roll={1} city={'pune'}> </Child1>
        <Child1 M={sd2} name={'Harsh'} roll={1} city={'pune'}> </Child1>
        <Child1 M={sd3} name={'Harsh'} roll={1} city={'pune'}> </Child1>
         */}
      <Child1 M={ar[0]}></Child1>
      <Child1 M={ar[1]}></Child1>
      <Child1 M={ar[2]}></Child1>
      
      {/* <Child1 M={ar2}></Child1> */}
    </>
  );
}
export default Prop;
