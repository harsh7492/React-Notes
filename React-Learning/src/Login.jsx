import { Link,Outlet} from "react-router";
function Login() {
  return (
    <>
    <div className='Main' style={{ textAlign: "center", margin: "12px" }}>
      <h1>Its Login Page</h1>
      <Link to={'/'} className="link">Go to home page</Link>
      <Link className="link" to={"Admin"}>
        Admin
      </Link>
      <Link className="link" to={"Employee"}>
        Employee
      </Link>
      <Link className="link" to={"FreeLancer"}>
        FreeLancer
      </Link>
      {/* when you create sub menu please not use / directly path Use Outlet For message child part */}
      <Outlet></Outlet>
    </div>
    </>
  );
}
export default Login;
