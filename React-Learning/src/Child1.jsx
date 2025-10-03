// function Child1({name:n,roll,city}){//destructure
//     //console.log(n)
//     return(
//         <>
//         <h2>Its Home Page {n} {roll} {city}</h2>
//         </>
//     )
// }
// export default Child1
// 
// 
function Child1({n='hi',m='bye'}){//default value
    //console.log(n)
    return(
        <>
        <h2 style={{backgroundColor:'green'}}>Its Home Page {m} {n}</h2>
        </>
    )
}
export default Child1


