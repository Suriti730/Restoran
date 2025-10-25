import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';

const ListofUsers = () => {

    const [membsdata, setmembsdata] = useState([]);

    const navigate = useNavigate();


    async function fetchusers() {
        try {
            const resp = await axios.get("http://localhost:9000/api/getallusers")
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    setmembsdata(resp.data.membersdata)
                }
                else {
                    setmembsdata([]);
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
        fetchusers();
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

    async function onmembdel(id) {
        var userresp = window.confirm("Are you sure to delete");
        if (userresp === true) {
            const resp = await axios.delete(`http://localhost:9000/api/deluser/${id}`);
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    toast.success("User deleted successfully");
                    fetchusers();
                }
                else if (resp.data.statuscode === 0) {
                    toast.error("User not deleted");
                }
            }
            else {
                toast.error("Some error occured")
            }
        }
    }


    return (
        <>
            <div className="container-xxl py-5 bg-dark hero-header mb-5">
                <div className="container text-center my-5 pt-5 pb-4">
                    <h1 className="display-3 text-white mb-3 animated slideInDown">List Of User</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center text-uppercase">
                            <li className="breadcrumb-item"><Link to="/adminhome">Home</Link></li>
                            <li className="breadcrumb-item text-white active" aria-current="page">List of User</li>
                        </ol>
                    </nav>
                </div>
            </div>

            <div className="container-xxl ">
                <div className="container">
                    <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
                        <h1 className="mb-4">List Of Users</h1>
                        <h5 className="section-title ff-secondary text-center text-primary fw-normal">People Who Visit us!!!</h5>
                    </div>
                </div>
            </div>

            {
                membsdata.length > 0 ?
                    <>
                        <div className="container-xxl mb-5">
                            <div className="container text-center my-5 pt-5 pb-4">
                                <div className="row g-0 ">
                                    <div className="  d-flex align-items-center justify-content-center" style={{ height: '100%' }}>
                                        <table className="table table-hover text-center table-bordered border-dark " style={{ width: "175%" }}>
                                            <thead>
                                                <tr>
                                                    <th scope="col">Name</th>
                                                    <th scope="col">Username</th>
                                                    <th scope="col">Delete</th>
                                                </tr>
                                            </thead>
                                            <tbody className="align-middle">
                                                {
                                                    membsdata.map((item, index) =>
                                                        <tr key={index}>
                                                            <td>{item.name}</td>
                                                            <td>{item.userName}</td>
                                                            <td><button className="btn btn-danger text-white" type="button" onClick={() => onmembdel(item._id)}>Delete</button></td>
                                                        </tr>
                                                    )
                                                }
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                    :
                    <div className="text-center wow fadeInUp " data-wow-delay="0.1s">
                        <h2 className="mb-5">No User Found</h2>
                    </div>}
        </>
    )
}

export default ListofUsers