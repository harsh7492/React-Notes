// function Loop(){
//     const student=[
//         {
//            name:'Harsh',
//            age:12
//         },
//         {
//            name:'Rahul',
//            age:10
//         },

// ]
//     return (
//         <>
//         <table border='3'>
//             <thead>
//                 <tr>
//                     <th>Name</th>
//                     <th>Age</th>
//                 </tr>
//             </thead>
//             <tbody>
//                 {
//                     student.map((s)=>(
//                         <tr>
//                             <td>{s.name}</td>
//                             <td>{s.age}</td>
//                         </tr>
//                     ))
//                 }
//             </tbody>
//         </table>
//         </>
//     )
// }
//Reuse Data in components
function Loop({data:{name:n,age:a}}){
    return(
        <>
        <h1>Hello</h1>
        <h2>{n}</h2>
        <h3>{a}</h3>
        </>
    )
}
function Loop2({data:{name:n,age:a}}){
    return(
        <>
        <h1>Hell</h1>
        <h2>{n}</h2>
        <h3>{a}</h3>
        </>
    )
}
function Info(){
    const student=[
        {
           name:'Harsh',
           age:12
        },
        {
           name:'Rahul',
           age:10
        },

]
    return(
        <>
        {student.map((s)=>(
          <Loop data={s}/>
        ))}
        {student.map((s)=>(
          <Loop2 data={s}/>
        ))}
      
        </>
    )
}
export default Info;