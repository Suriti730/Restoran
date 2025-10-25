import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';

const Updatestatus = () => {

  const [newst, setnewst] = useState();
  const [params] = useSearchParams();
  const orderid = params.get("oid");
  const navigate = useNavigate();

  async function onupdatestatus(e) {
    e.preventDefault();
    const updatedata = { newst, orderid };
    try {
      const resp = await axios.put("http://localhost:9000/api/updatestatus", updatedata)
      if (resp.status === 200) {
        if (resp.data.statuscode === 0) {
          toast.error("Error while updating status")
        }
        else if (resp.data.statuscode === 1) {
          toast.success("Status updated successfully")
          navigate("/vieworder");
        }
      }
      else {
        toast.error("Some error occured");
      }
    }
    catch (err) {
      toast.error(err.message)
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
          <h1 className="display-3 text-white mb-3 animated slideInDown">Update Status</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center text-uppercase">
              <li className="breadcrumb-item"><Link to="/home">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/vieworder">View order</Link></li>
              <li className="breadcrumb-item text-white active" aria-current="page">Update Status</li>
            </ol>
          </nav>
        </div>
      </div>


      <div className="container-xxl  wow fadeInUp" data-wow-delay="0.1s">
        <div className="row g-0 ">
          <div className=" bg-dark d-flex align-items-center justify-content-center" style={{ height: '100%' }}>
            <div className="p-5 wow fadeInUp" data-wow-delay="0.2s" style={{ height: '100%' }}>
              <h1 className="text-white text-center mb-4">Update Status</h1>
              <form onSubmit={onupdatestatus}>
                <div className="row align-items-center g-5">
                  <div className="col-16">
                    <div style={{ borderTop: "2px solid #ffff ", marginLeft: 10, marginRight: 20 }}></div>

                  </div>
                  <div className="col-16">

                    <div className="form-floating">
                      <select className="form-select" id="select1" onChange={(e) => setnewst(e.target.value)} required>
                        <option value="">Choose New Status</option>
                        <option>Confirmed</option>
                        <option>Shipped</option>
                        <option>In-Transit</option>
                        <option>Out for Delivery</option>
                        <option>Delivered</option>
                        <option>Cancelled</option>
                        <option>Returned</option>
                      </select>
                      <label htmlFor="select1">Choose New Status</label>
                    </div>
                  </div>
                  <div className="col-16">
                    <button className="btn btn-primary w-100 py-3" type="submit">Update</button>
                  </div>
                  <div className="col-16">

                    <div style={{ borderTop: "2px solid #ffff ", marginLeft: 10, marginRight: 20 }}></div>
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

export default Updatestatus