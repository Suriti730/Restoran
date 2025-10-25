import React, { useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { userContext } from "../App";
import axios from "axios";
import { Link } from 'react-router-dom';

const Ordersummary = () => {
    const { udata } = useContext(userContext);
    const [orderinfo, setorderinfo] = useState({});

    async function fetchorderid() {
        try {
            const resp = await axios.get("http://localhost:9000/api/getorderid?un=" + udata.userName);
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    setorderinfo(resp.data.orderdata);
                } else {
                    toast.error("Error while fetching details");
                }
            } else {
                toast.error("Some error occurred");
            }
        } catch (err) {
            toast.error(err.message);
        }
    }

    useEffect(() => {
        if (udata !== null) {
            fetchorderid();
        }
    }, [udata]);

    return (
        <>
            <div className="container-xxl py-5 bg-dark hero-header mb-5">
                <div className="container text-center my-5 pt-5 pb-4">
                    <h1 className="display-3 text-white mb-3 animated slideInDown">Order Summary</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center text-uppercase">
                            <li className="breadcrumb-item"><Link to="/home">Home</Link></li>
                            <li className="breadcrumb-item text-white active" aria-current="page">Order Summary</li>
                        </ol>
                    </nav>
                </div>
            </div>
            <div className="container-xxl">
                <div className="container">
                    <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
                        <h1 className="mb-4">Your Order Summary</h1>
                        <h5 className="section-title ff-secondary text-center text-primary fw-normal">Thanks For Placing Order !!</h5>
                    </div>
                </div>
            </div>
            <div className="container wow zoomIn">
                <div className="row justify-content-center">
                    <div className="col-10 border border-dark m-4 py-3 rounded">
                        <h4 className='text-center'>Your Order Id is :  {orderinfo._id}</h4>
                        <p className="text-center">Click  <Link to="/orderhistory" style={{ color: "#FEA31B" }}> <mark><strong> Here</strong></mark></Link> To View Order Details</p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Ordersummary;
