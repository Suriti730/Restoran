import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { userContext } from "../App";

function ChangePassword() {
    const [currentpass, setcurrentpass] = useState('');
    const [newpass, setnewpass] = useState('');
    const [cfnewpass, setcfnewpass] = useState('');

    const navigate = useNavigate();
    const { udata, setudata } = useContext(userContext);

    useEffect(() => {
        if (!sessionStorage.getItem("userdata")) {
            toast.error("Please login to access the page");
            navigate("/login");
        }
    }, [navigate]);

    async function change(e) {
        e.preventDefault();
        const userName = udata.userName;
        const apidata = { currentpass, newpass, userName };
        try {
            if (newpass === cfnewpass) {
                const resp = await axios.put("http://localhost:9000/api/changepassword", apidata);
                if (resp.status === 200) {
                    if (resp.data.statuscode === 1) {
                        toast.success("Password changed successfully");
                        navigate("/home");
                    }
                    else if (resp.data.statuscode === 0) {
                        toast.error("Current Password Incorrect");
                    }
                    else {
                        toast.error('Some error occurred.');
                    }
                }
            }
            else {
                toast.error('New Password and Confirm Password do not match.');

            }
        }
        catch (err) {
            toast.error('An unexpected error occurred.');
        }
    }

    return (
        <>
            <div className="container-xxl py-5 bg-dark hero-header mb-5">
                <div className="container text-center my-5 pt-5 pb-4">
                    <h1 className="display-3 text-white mb-3 animated slideInDown">Change Password</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center text-uppercase">
                            <li className="breadcrumb-item"><Link to="/home">Home</Link></li>
                            <li className="breadcrumb-item text-white active" aria-current="page">Change Password</li>
                        </ol>
                    </nav>
                </div>
            </div>

            <div className="container-xxl py-4 px-0 wow fadeInUp" data-wow-delay="0.1s">
                <div className="row g-0">
                    <div className="col-md-6">
                        <div>
                            <img src="/img/password.png" alt="Login Hero" />
                        </div>
                    </div>
                    <div className="col-md-6 bg-dark d-flex align-items-center" style={{ height: '100%' }}>
                        <div className="p-5 wow fadeInUp" data-wow-delay="0.2s" style={{ height: '100%' }}>
                            <h1 className="text-white mb-4">Change Password</h1>
                            <form onSubmit={change}>
                                <div className="row g-3">
                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <input type="password" className="form-control" id="currentpassword" placeholder="Current Password" required onChange={(e) => setcurrentpass(e.target.value)} />
                                            <label htmlFor="currentpassword">Current Password</label>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <input type="password" className="form-control" id="newpassword" placeholder="New Password" required onChange={(e) => setnewpass(e.target.value)} />
                                            <label htmlFor="newpassword">New Password</label>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <input type="password" className="form-control" id="cfnewpassword" placeholder="Confirm New Password" required onChange={(e) => setcfnewpass(e.target.value)} />
                                            <label htmlFor="cfnewpassword">Confirm New Password</label>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <button className="btn btn-primary w-100 py-3" type="submit">Change Password</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ChangePassword;
