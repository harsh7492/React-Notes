import { Link ,Outlet} from "react-router";
function Menu() {
  return (
    <>
    <div className="Header">
      <div>
        <Link className="IMG" to={'/'}>Company Logo</Link>
      </div>
      <div>
        <ul>
          <li>
            <Link to={"/"}>Home</Link>
          </li>
          <li>
            <Link to={"/about"}>About</Link>
          </li>
          <li>
            <Link to={"/contact"}>Contact</Link>
          </li>
          <li>
            <Link to={"/user"}>Users</Link>
          </li>
           <li>
            <Link to={"/Login"}>Login</Link>
          </li>
        </ul>
      </div>
    </div>
    <Outlet></Outlet>
    </>
  );
}
export default Menu;
