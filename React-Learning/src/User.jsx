import { Link } from "react-router"
function User(){
    const user=[
        {id:1,Name:'Harsh'},
        {id:2,Name:'Rahul'},
        {id:3,Name:'Rohan'},
        {id:4,Name:'Rajesh'},
    ]
    return(
        <>
        
        <div>
            <h2>List Of Users</h2>
            <ul>
                {user.map((user)=>(
                <li key={user.id}>
                    <Link to={`/user/${user.id}`}>{user.Name}</Link>
                </li>
                ))}
            </ul>
        </div>
        </>
    )
}
export default User
// for dynamic Data use``