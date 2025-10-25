import axios from 'axios';
import { Toast } from 'bootstrap';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Searchusers = () => {

    const [userName, setuserName] = useState();
    const [msg, setmsg] = useState();
    const [flag, setflag] = useState(false);
    const [udata, setudata] = useState({});

    const navigate = useNavigate();


    async function searchuser(e) {
        e.preventDefault();
        try {
            const resp = await axios.get(`http://localhost:9000/api/searchuser?un=${userName}`)
            if (resp.status === 200) {
                if (resp.data.statuscode === 0) {
                    setmsg("Incorrect Username");
                    setflag(false)
                }
                else if (resp.data.statuscode === 1) {
                    setmsg("");
                    setflag(true)
                    setudata(resp.data.searchdata[0])
                }
            }
            else {
                setmsg("Some error occured");
            }
        }
        catch (err) {
            Toast.error(err.message)
        }
    }

    useEffect(() => {
        if (sessionStorage.getItem("userdata") === null) {
            toast.error("Please login to access the page");
            navigate("/login");
        }
        else {
            var uinfo = JSON.parse(sessionStorage.getItem("userdata"));
            if (uinfo.usertype !== "admin") {
                toast.error("Please login to access the page");
                navigate("/login");
            }
        }
    }, [])

    return (
        <>
            <div className="container-xxl py-5 bg-dark hero-header mb-5">
                <div className="container text-center my-5 pt-5 pb-4">
                    <h1 className="display-3 text-white mb-3 animated slideInDown">Search User</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center text-uppercase">
                            <li className="breadcrumb-item"><Link to="/adminhome">Home</Link></li>
                            <li className="breadcrumb-item text-white active" aria-current="page">Search User</li>
                        </ol>
                    </nav>
                </div>
            </div>


            <div className="container-xxl  wow fadeInUp" data-wow-delay="0.1s">
                <div className="row g-0 ">
                    <div className=" bg-dark d-flex align-items-center justify-content-center" style={{ height: '100%' }}>
                        <div className="p-5 wow fadeInUp" data-wow-delay="0.2s" style={{ height: '100%' }}>
                            <h1 className="text-white text-center mb-4">Search User</h1>

                            <form onSubmit={searchuser}>
                                <div className="row align-items-center g-3">
                                    <div className="col-md-14">
                                        <div className="form-floating">
                                            <input type="email" className="form-control" id="email" placeholder="Your Email (Username)" required onChange={(e) => setuserName(e.target.value)} />
                                            <label htmlFor="email">Your Email (Username)</label>
                                        </div>
                                    </div>

                                    <div className="col-14">
                                        <button className="btn btn-primary w-100 py-3" type="submit">Search</button>
                                    </div>

                                    <p className='text-white text-center ' style={{ fontSize: '17px' }}>{msg}</p>


                                    {
                                        flag ?
                                            <>
                                                <div style={{ borderTop: "2px solid #ffff ", marginLeft: 10, marginRight: 20 }}></div>
                                                <div className="row justify-content-center">
                                                    <div className="col-4 border border-dark  rounded ">
                                                        <h4 className="text-white text-center m-3">User Info</h4>
                                                    </div>
                                                </div>
                                                <div className="row justify-content-center">
                                                    <div className="col-4 border border-white m-2 rounded ">
                                                        <p className='text-center text-white'> <strong>Name : </strong> {udata.name}</p>
                                                    </div>
                                                </div>
                                                <div className="row justify-content-center">
                                                    <div className="col-4 border border-white rounded ">
                                                        <p className='text-center text-white'><strong>Email : </strong> {udata.userName}</p>
                                                    </div>
                                                </div>
                                            </> : null
                                    }

                                </div>
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Searchusers