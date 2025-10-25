import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { userContext } from '../App';
import axios from 'axios';
import { toast } from 'react-toastify';

const Checkout = () => {
  const [name, setname] = useState();
  const [saddr, setsaddr] = useState();
  const [city, setcity] = useState();
  const [state, setstate] = useState();
  const [pincode, setpincode] = useState();
  const [phone, setphone] = useState();
  const [paymethod, setpaymethod] = useState("");

  const navigate = useNavigate();

  const { udata } = useContext(userContext);

  useEffect(()=>
    {
        if(udata!==null)
        {
            oncheckout();
        }
    },[udata])

  async function oncheckout(e) {
    e.preventDefault();

    const cartinfo = JSON.parse(sessionStorage.getItem("cartdata"));

    const checkoutdata = { userName: udata.userName, saddr, city, state, pincode, phone, paymethod, tbill: sessionStorage.getItem("tbill"), cartinfo }

    try {
      const resp = await axios.post("http://localhost:9000/api/saveorder", checkoutdata)
      if (resp.status === 200) {
        if (resp.data.statuscode === 0) {
          toast.error("Error while Making Order");
        }
        else if (resp.data.statuscode === 1) {
          toast.success("order Placed.")
          navigate("/ordersummary")
          emptycart();
        }
      }
      else {
        toast.error("Some error occured");
      }
    }
    catch (err) {
      toast.error(err.message);
    }
  }


    async function emptycart() {
      try {
        const resp = await axios.delete("http://localhost:9000/api/deletecart?un=" + udata.userName)
        if (resp.status === 200) {
          if (resp.data.statuscode === 0) {
            toast.error("Error while deleting cart")
          }
          else if (resp.data.statuscode === 1) {
            sessionStorage.removeItem("cartdata");
            navigate("/ordersummary");
          }
        }
        else {
          toast.error("Some error occured");
        }
      }
      catch (err) {
        toast.error(err.message);
      }
    }


  return (
    <>
      <div className="container-xxl py-5 bg-dark hero-header mb-5">
        <div className="container text-center my-5 pt-5 pb-4">
          <h1 className="display-3 text-white mb-3 animated slideInDown">Shipping Detail</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center text-uppercase">
              <li className="breadcrumb-item"><Link to="/home">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/showcart">Cart</Link></li>
              <li className="breadcrumb-item text-white active" aria-current="page">Checkout</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container-xxl py-5 px-0 wow fadeInUp" data-wow-delay="0.1s">
        <div className="row g-0">
          <div className="col-md-6">
            <div>
              <img src="/img/checkout.png" alt="Checkout Hero" />
            </div>
          </div>
          <div className="col-md-6 bg-dark d-flex align-items-center">
            <div className="p-5 wow fadeInUp" data-wow-delay="0.2s">
              <h1 className="text-white mb-4 text-center ">Please Enter The Delivery Details</h1>
              <p className='text-white ' style={{ fontSize: '17px' }}>Shipping Address</p>
              <form onSubmit={oncheckout}>
                <div className="row g-3">
                  <div className="col-md-12">
                    <div className="form-floating">
                      <input className="form-control" id="name" type="text" placeholder="Your Name" required onChange={(e) => setname(e.target.value)} />
                      <label htmlFor="name">Your Name</label>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-floating">
                      <input className="form-control" id="shipaddr" type="text" placeholder="Address" required onChange={(e) => setsaddr(e.target.value)} />
                      <label htmlFor="shipaddr">Address</label>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-floating">
                      <input className="form-control" id="city" type="text" placeholder="City/Town" required onChange={(e) => setcity(e.target.value)} />
                      <label htmlFor="city">City/Town</label>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-floating">
                      <input className="form-control" id="state" type="text" placeholder="Region/State" required onChange={(e) => setstate(e.target.value)} />
                      <label htmlFor="state">Region/State</label>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-floating">
                      <input className="form-control" id="pincode" type="text" pattern="[0-9]{6}" maxlength="6 "placeholder="Pin Code" required onChange={(e) => setpincode(e.target.value)} />
                      <label htmlFor="pincode">Pin Code</label>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-floating">
                      <textarea className="form-control" placeholder="Special Request" id="message" style={{ height: " 100px" }} onChange={(e) => setrequest(e.target.value)}></textarea>
                      <label htmlForfor="message">Special Request</label>
                    </div>
                  </div>

                  <div style={{ borderTop: "2px solid #ffff ", marginLeft: 10, marginRight: 20 }}></div>
                  <p className='text-white' style={{ fontSize: '17px' }}>Contact Information</p>

                  <div className="col-md-12">
                    <div className="form-floating">
                      <input type="tel" className="form-control" id="phone" maxlength="10 " minlength="10"placeholder="Mobile Number" required onChange={(e) => setphone(e.target.value)} />
                      <label htmlFor="phone">Mobile Number</label>
                    </div>
                  </div><div>
                  </div>
                  <div style={{ borderTop: "2px solid #ffff ", marginLeft: 10, marginRight: 20 }}></div>
                  <p className='text-white ' style={{ fontSize: '17px' }}>Payment Method</p>

                  <div className="col-md-12">
                    <div className="form-floating">
                      <select className="form-select" id="select1" onChange={(e) => setpaymethod(e.target.value)} required>
                        <option value="">Payment Options</option>
                        <option value="Cash On Delivery">Cash On Delivery</option>
                      </select>
                      <label htmlFor="select1">Payment Options</label>
                    </div>
                  </div>

                  <div></div>
                  <div style={{ borderTop: "2px solid #ffff ", marginLeft: 10, marginRight: 20 }}></div>

                  <div className="col-12 p-2">
                    <button className="btn btn-primary w-100 py-3" type="submit">Make Payment</button>
                  </div>

                </div>
              </form>
            </div>
          </div>
        </div >
      </div >


    </>
  )
}

export default Checkout