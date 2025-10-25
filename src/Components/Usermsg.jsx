import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Usermsg = () => {


    const [info, setinfo] = useState([]);
    const navigate = useNavigate();


    async function fetchmsg() {
        try {
            const resp = await axios.get(`http://localhost:9000/api/fetchallmsg`)
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    setinfo(resp.data.infodata)
                }
                else {
                    setinfo([]);
                }
            }
            else {
                toast.error("Some error occured")
            }
        }
        catch (err) {
            toast.error(err.message);
        }
    }
    useEffect(() => {
        fetchmsg();
    }, [])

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
                    <h1 className="display-3 text-white mb-3 animated slideInDown">Contact Messages</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center text-uppercase">
                            <li className="breadcrumb-item"><Link to="/home">Home</Link></li>
                            <li className="breadcrumb-item text-white active" aria-current="page">Contact Messages</li>
                        </ol>
                    </nav>
                </div>
            </div>

            <div className="container-xxl ">
                <div className="container">
                    <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
                        <h1 className="mb-4">Contact us Messages </h1>
                        <h5 className="section-title ff-secondary text-center text-primary fw-normal">Users Messages</h5>
                    </div>
                </div>
            </div>

            {
                info.length > 0 ?
                    <>
                        <div className="container-xxl  py-4 px-0  wow fadeInUp" data-wow-delay="0.1s">
                            <div className="row g-0 ">
                                <div className="  d-flex align-items-center justify-content-center" style={{ height: '100%' }}>
                                    <table className="table table-hover text-center table-bordered border-dark " style={{ width: "175%" }}>
                                        <thead>
                                            <tr>
                                                <th scope="col">Name</th>
                                                <th scope="col">Email</th>
                                                <th scope="col">Subject</th>
                                                <th scope="col">Message</th>
                                            </tr>
                                        </thead>
                                        <tbody className="align-middle">
                                            {
                                                info.map((item, index) =>
                                                    <tr key={index}>
                                                        <td>{item.name}</td>
                                                        <td>{item.mail}</td>
                                                        <td>{item.subject}</td>
                                                        <td>{item.message}</td>
                                                    </tr>
                                                )
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </>
                    :
                    <div className="text-center wow fadeInUp " data-wow-delay="0.1s">
                        <h2 className="mb-5">No Message Found</h2>
                    </div>
            }

        </>
    )
}

export default Usermsg