import { useParams,Link } from "react-router"
function Ud(){
    const {id}=useParams();
    return(
        <>
        <Link to={'/user'} className="link">Go TO User Page</Link>
        <h1 style={{'textAlign':'center','margin':'12px'}}>User Details</h1>
        <p>You are view details of user Id- <strong>{id}</strong></p>
        </>
    )
}
export default Ud
// use Hooks