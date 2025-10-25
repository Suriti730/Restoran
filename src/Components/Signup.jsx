import axios from "axios";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { userContext } from "../App";

function Signup() {
    const [name, setname] = useState("");
    const [userName, setuserName] = useState("");
    const [password, setpassword] = useState("");
    const [confirmPass, setconfirmPass] = useState("");
    const [terms, setterms] = useState(false);
    const navigate = useNavigate();

    const { setudata } = useContext(userContext);

    async function submit(e) {
        e.preventDefault();
        if (terms === true) {
            if (password === confirmPass) {
                const regdata = { name, userName, password }
                try {
                    const resp = await axios.post("http://localhost:9000/api/signup", regdata);
                    if (resp.status === 201) {
                        setudata(resp.data.pdata); 
                        sessionStorage.setItem('userdata', JSON.stringify(resp.data.pdata));
                        toast.success(resp.data.msg);
                        navigate('/home');
                    } else {
                        toast.error(resp.data.msg);
                    }
                } catch (err) {
                    if (err.response) {
                        toast.error(err.response.data.msg);
                        toast.info("Login Here !!")
                        navigate('/login')
                    } else {
                        toast.error("An unexpected error occurred.");
                    }
                }
            } else {
                toast.error("Password and confirm password don't match.");
            }
        } else {
            toast.error("Please accept Terms and Conditions.");
        }
    }

    return (
        <>
            <div className="container-xxl py-5 bg-dark hero-header mb-5">
                <div className="container text-center my-5 pt-5 pb-4">
                    <h1 className="display-3 text-white mb-3 animated slideInDown">Create An Account</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center text-uppercase">
                            <li className="breadcrumb-item"><Link to="/home">Home</Link></li>
                            <li className="breadcrumb-item text-white active" aria-current="page">Signup</li>
                        </ol>
                    </nav>
                </div>
            </div>
            
            <div className="container-xxl py-5 px-0 wow fadeInUp" data-wow-delay="0.1s">
                <div className="row g-0">
                    <div className="col-md-6">
                        <div>
                            <img src="/img/signup.png" alt="Signup Hero" />
                        </div>
                    </div>
                    <div className="col-md-6 bg-dark d-flex align-items-center">
                        <div className="p-5 wow fadeInUp" data-wow-delay="0.2s">
                            <h1 className="text-white mb-4 ">Signup</h1>
                            <h5 className="section-title ff-secondary text-start text-primary fw-normal">Fill all the required fields</h5>
                            <form onSubmit={submit}>
                                <div className="row g-3">
                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <input className="form-control" id="name" type="text" placeholder="Your Name" required onChange={(e) => setname(e.target.value)} />
                                            <label htmlFor="name">Your Name</label>
                                        </div>
                                    </div>

                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <input type="email" className="form-control" id="email" placeholder="Your Email (Username)" required onChange={(e) => setuserName(e.target.value)} />
                                            <label htmlFor="email">Your Email (Username)</label>
                                        </div>
                                    </div>

                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <input type="password" className="form-control" id="password" pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}" title="Must contain at least one number and one uppercase and lowercase letter, and at least 6 or more characters"placeholder="Password" required onChange={(e) => setpassword(e.target.value)} />
                                            <label htmlFor="password">Password</label>
                                        </div>
                                    </div>

                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <input type="password" className="form-control" id="confirm_pass" placeholder="Confirm Password" required onChange={(e) => setconfirmPass(e.target.value)} />
                                            <label htmlFor="confirm_pass">Confirm Password</label>
                                        </div>
                                    </div>

                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <div className="form-control">
                                                <div className="form-check">
                                                    <input className="form-check-input" type="checkbox" value="" id="flexCheckChecked" required onChange={(e) => setterms(e.target.checked)} />
                                                    <label className="form-check-label" htmlFor="flexCheckChecked">
                                                        Yes, I agree to the Terms and Condition of Services.
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-12">
                                        <button className="btn btn-primary w-100 py-3" type="submit">Sign up</button>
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

export default Signup;
