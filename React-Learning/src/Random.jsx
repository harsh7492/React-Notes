export function Random(){
    let n=Math.random()*100;
    return <h2 style={{'color':'green'}}>Random Number is:{Math.round(n)}</h2>
}