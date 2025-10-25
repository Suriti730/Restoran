import { Link, useNavigate } from "react-router-dom"
import { userContext } from "../App";
import { useContext } from "react";
function Navbar() {
    const { udata, setudata } = useContext(userContext);
    const navigate = useNavigate();
    function onlogout() {
        setudata(null);
        sessionStorage.clear();
        navigate("/home");
    }
    return (
        <>
            <div className="container-xxl position-relative p-0">
                <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 px-lg-5 py-3 py-lg-0">
                    <Link to="/" className="navbar-brand p-0">
                        <h1 className="text-primary m-0"><i className="fa fa-utensils me-3"></i>Restoran</h1>
                    </Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
                        <span className="fa fa-bars"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarCollapse">
                        <div className="navbar-nav ms-auto py-0 pe-4">
                            <div className="d-flex align-items-center  px-3 "> {
                                udata === null ?
                                    <h4 class="flex-shrink-0 text-white text-start text-primary fw-normal">Welcome Guest</h4>
                                    :
                                    <h4 class="flex-shrink-0 text-white text-start text-primary fw-normal">Welcome {udata.name}</h4>
                            }
                            </div>

                            <Link to="/home" className="nav-item nav-link active">Home</Link>
                            <Link to="/menu" className="nav-item nav-link">Menu</Link>
                            {
                                udata === null ?
                                    <>
                                        <Link to="/login" className="nav-item nav-link">Login</Link>
                                    </> :
                                    <>
                                        <Link to="/showcart" className="nav-item nav-link">Cart</Link>
                                        <Link to="/orderhistory" className="nav-item nav-link">Order History</Link>
                                        <Link to="/changepassword" className="nav-item nav-link">Change Password</Link>
                                    </>
                            }
                            <Link to="/contact" className="nav-item nav-link">Contact</Link>
                        </div>
                        {
                            udata === null ?
                                <Link to="/signup" className="btn btn-primary py-2 px-4">Create An Account</Link>
                                :
                                <button className="btn btn-primary  py-2 px-4" onClick={onlogout}>Logout</button>
                        }
                    </div>
                </nav>
            </div>

        </>
    )
}
export default Navbar