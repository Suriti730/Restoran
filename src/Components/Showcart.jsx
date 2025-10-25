import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { userContext } from '../App';
import { toast } from 'react-toastify';
const Showcart = () => {
  const [cartdata, setcartdata] = useState([]);
  const [billamt, setbillamt] = useState();
  const { udata } = useContext(userContext);
  const navigate = useNavigate();
  async function fetchcart() {
    try {
      const resp = await axios.get(`http://localhost:9000/api/getcart?un=${udata.userName}`)
      if (resp.status === 200) {
        if (resp.data.statuscode === 1) {
          setcartdata(resp.data.cartinfo)
          sessionStorage.setItem("cartdata", JSON.stringify(resp.data.cartinfo));
        }
        else {
          setcartdata([]);
        }
      }
      else {
        toast.error("Some error occured while fetching Menu Items")
      }
    }
    catch (e) {
      if (e.message) {
        toast.error("An unexpected error occurred");
      }
    }
  }
  useEffect(() => {
    if (udata !== null) {
      fetchcart();
    }
  }, [udata])
  useEffect(() => {
    var gtotal = 0;
    for (var x = 0; x < cartdata.length; x++) {
      gtotal = gtotal + cartdata[x].TotalCost;
    }
    setbillamt(Math.round(gtotal));
  }, [cartdata])
  async function oncartdel(id) {
    var userresp = window.confirm("Are you sure to delete");
    try {
      if (userresp === true) {
        const resp = await axios.delete(`http://localhost:9000/api/delcartitem/${id}`);
        if (resp.status === 200) {
          if (resp.data.statuscode === 1) {
            toast.success("Menu Item Deleted successfully");
            fetchcart();
          }
          else if (resp.data.statuscode === 0) {
            toast.warn("Menu Item not deleted");
          }
        }
        else {
          toast.error("Some error occured");
        }
      }
      else {
        toast.success("Deletion Cancel")
      }
    }
    catch (err) {
      toast.error("Unexpected Error occur ")
    }
  }


  function oncheckout() {
    sessionStorage.setItem("tbill", billamt);
    navigate("/checkout");
  }


  return (
    <>
      <div className="container-xxl py-5 bg-dark hero-header mb-5">
        <div className="container text-center my-5 pt-5 pb-4">
          <h1 className="display-3 text-white mb-3 animated slideInDown">Cart</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center text-uppercase">
              <li className="breadcrumb-item"><Link to="/home">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/menu">Menu</Link></li>
              <li className="breadcrumb-item text-white active" aria-current="page">Cart</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container-xxl ">
        <div className="container">
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h1 className="mb-4">Your Orders</h1>
            <h5 className="section-title ff-secondary text-center text-primary fw-normal">Your Shopping Cart</h5>
          </div>
        </div>
      </div>

      {
        cartdata.length > 0 ?
          <>
            <div className="container-xxl  py-4 px-0  wow fadeInUp" data-wow-delay="0.1s">
              <div className="row g-0 ">
                <div className="  d-flex align-items-center justify-content-center" style={{ height: '100%' }}>
                  <table className="table table-hover text-center table-bordered border-dark " style={{ width: "175%" }}>
                    <thead>
                      <tr>
                        <th scope="col">Picture</th>
                        <th scope="col">Menu Item</th>
                        <th scope="col">Rate</th>
                        <th scope="col">Quantity</th>
                        <th scope="col">Total Cost</th>
                        <th scope="col">Delete</th>
                      </tr>
                    </thead>
                    <tbody className="align-middle">
                      {
                        cartdata.map((item, index) =>
                          <tr key={index}>
                            <td><img className="rounded" src={`uploads/${item.picture}`} height='80' /></td>
                            <td>{item.ProdName}</td>
                            <td><span>&#8377;  </span>{item.Rate}</td>
                            <td>{item.Qty}</td>
                            <td><span>&#8377;  </span>{item.TotalCost}</td>
                            <td><button className="btn btn-danger text-white" type="button" onClick={() => oncartdel(item._id)}>Delete</button></td>
                          </tr>
                        )
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="container wow zoomIn">
              <div className="row justify-content-center">
                <div className="col-4 border border-dark m-2 rounded">
                  <p className='text-center'>{cartdata.length} Item(s) available in your cart</p>
                </div>
                </div>


                <div className="row justify-content-center">
                <div className="col-4 border border-dark m-2 rounded ">
                  <p className='text-center'><span>&#8377;  </span>{billamt}/- is your total bill </p>
                </div>
                </div>

                <div className="row justify-content-center">
                <div className="col-5 d-grid gap-2 mx-auto">
                  <button name="btn" className="btn btn-primary py-3 px-5 mt-2 " onClick={oncheckout}>Checkout</button>
                </div>
              </div>
            </div>
          </>
          :
          <div className="text-center wow fadeInUp " data-wow-delay="0.1s">
            <h2 className="mb-5">Your Cart is Empty</h2>
          </div>}
    </>
  )
}

export default Showcart