import styled from 'styled-components'
function Comp(){
    // const Head=styled.h1`
    // color:red;
    // background-color:black;
    // text-align:center;
    // border:2px solid blue;
    // border-radius:20px;
    // `
    const Head=styled.h1(
    {
    color:'red',
    backgroundColor:'black',
    textAlign:'center',
    border:'2px solid blue',
    borderRadius:'20px'
    }
    )
    return(
        <>
        <Head>Style components</Head>
        <Head>Style components 2</Head>
        </>
    )
}
export default Comp
//style components npm google copy link use in cmd npm i @types/styled-components
//npm i styled-components
//use variable name always start with capital letter
//custom tag reuse advantages if you small tag not work
//`` used for normal css
//use import and change h2 h3
//you can also use as a object by (){}function
//you can use with any tag
//It improves speed