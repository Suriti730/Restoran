import React, { useContext } from 'react'
import axios from "axios";
import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from 'react-toastify';
import { userContext } from '../App';


const Vieworder = () => {
    const [ordersdata, setordersdata] = useState([]);
    const navigate = useNavigate();
    const { udata } = useContext(userContext);


    async function fetchorders() {
        try {
            const resp = await axios.get("http://localhost:9000/api/getuserorders?un=" + udata.userName)
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    setordersdata(resp.data.ordersdata)
                }
                else {
                    setordersdata([]);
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
        if (udata !== null) {
            fetchorders();
        }
    }, [udata])

    return (
        <>
            <div className="container-xxl py-5 bg-dark hero-header mb-5">
                <div className="container text-center my-5 pt-5 pb-4">
                    <h1 className="display-3 text-white mb-3 animated slideInDown">Order History</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center text-uppercase">
                            <li className="breadcrumb-item"><Link to="/home">Home</Link></li>
                            <li className="breadcrumb-item text-white active" aria-current="page">Order History</li>
                        </ol>
                    </nav>
                </div>
            </div>

            <div className="container-xxl ">
                <div className="container">
                    <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
                        <h1 className="mb-4">List Of Orders</h1>
                        <h5 className="section-title ff-secondary text-center text-primary fw-normal">View Placed Orders</h5>
                    </div>
                </div>
            </div>

            {
                ordersdata.length > 0 ?
                    <>
                        <div className="container-xxl  py-4 px-0  wow fadeInUp" data-wow-delay="0.1s">
                            <div className="row g-0 ">
                                <div className="  d-flex align-items-center justify-content-center" style={{ height: '100%' }}>
                                    <table className="table table-hover text-center table-bordered border-dark " style={{ width: "175%" }}>
                                        <thead>
                                            <tr>
                                                <th scope="col">Order ID</th>
                                                <th scope="col">Address</th>
                                                <th scope="col">City</th>
                                                <th scope="col">State</th>
                                                <th scope="col">Bill Amount</th>
                                                <th scope="col">Username</th>
                                                <th scope="col">Date</th>
                                                <th scope="col">Payment Mode</th>
                                                <th scope="col">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="align-middle">
                                            {
                                                ordersdata.map((item, index) => (
                                                    <tr key={index}>
                                                        <td><Link to={`/orderitems?oid=${item._id}`}>{item._id}</Link></td>
                                                        <td>{item.saddress}</td>
                                                        <td>{item.city}</td>
                                                        <td>{item.state}</td>
                                                        <td>{item.billamt}</td>
                                                        <td>{item.username}</td>
                                                        <td>{item.OrderDate}</td>
                                                        <td>{item.PayMode}</td>
                                                        <td>{item.status}</td>
                                                    </tr>
                                                ))
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </> :
                    <div className="text-center wow fadeInUp " data-wow-delay="0.1s">
                        <h2 className="mb-5">No Order Found</h2>
                    </div>
            }
        </>
    )
}

export default Vieworder