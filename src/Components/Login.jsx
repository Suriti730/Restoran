import axios from 'axios';
import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { userContext } from '../App';
function Login() {
    const [userName, setuserName] = useState();
    const [password, setpassword] = useState();
    const navigate = useNavigate();
    const { setudata } = useContext(userContext);
    async function submit(e) {
        e.preventDefault();
        const logindata = { userName, password };
        try {
            const resp = await axios.post('http://localhost:9000/api/login', logindata);
            if (resp.status === 200) {
                if (resp.data.statuscode === 0) {
                    toast.error(resp.data.msg);
                } else if (resp.data.statuscode === 1) {
                    setudata(resp.data.pdata); 
                    sessionStorage.setItem('userdata', JSON.stringify(resp.data.pdata));
                    toast.success('Login successful!');
                    if(resp.data.pdata.usertype ==="admin"){
                        navigate("/adminhome");
                    }
                    else{
                    navigate('/home');
                    }
                } else {
                    toast.error('Incorrect username or password.');
                }
            } 
            else {
                toast.error('Some error occurred.');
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
                    <h1 className="display-3 text-white mb-3 animated slideInDown">LOGIN</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center text-uppercase">
                            <li className="breadcrumb-item"><Link to="/home">Home</Link></li>
                            <li className="breadcrumb-item text-white active" aria-current="page">Login</li>
                        </ol>
                    </nav>
                </div>
            </div>
            <div className="container-xxl py-4 px-0 wow fadeInUp" data-wow-delay="0.1s">
                <div className="row g-0">
                    <div className="col-md-6">
                        <div>
                            <img src="/img/login.png" alt="Login Hero" />
                        </div>
                    </div>
                    <div className="col-md-6 bg-dark d-flex align-items-center" style={{ height: '100%' }}>
                        <div className="p-5 wow fadeInUp" data-wow-delay="0.2s" style={{ height: '100%' }}>
                            <h1 className="text-white mb-4">Login</h1>
                            <h5 className="section-title ff-secondary text-start text-primary fw-normal mb-4">Fill all the required fields</h5>
                            <form onSubmit={submit}>
                                <div className="row g-3">
                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <input type="email" className="form-control" id="email" placeholder="Your Email (Username)" required onChange={(e) => setuserName(e.target.value)} />
                                            <label htmlFor="email">Your Email (Username)</label>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <input type="password" className="form-control" id="password" placeholder="Password" required onChange={(e) => setpassword(e.target.value)} />
                                            <label htmlFor="password">Password</label>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <button className="btn btn-primary w-100 py-3" type="submit">Login</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Login;
