
import axios from "axios";
import { useEffect, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { toast } from 'react-toastify';


const Orderitems = () => {
  const [orderitems, setorderitems] = useState([]);
  const [params] = useSearchParams();
  const orderid = params.get("oid");

  async function fetchorderproducts() {
    try {
      const resp = await axios.get("http://localhost:9000/api/getorderproducts?orderno=" + orderid)
      if (resp.status === 200) {
        if (resp.data.statuscode === 1) {
          setorderitems(resp.data.items)
        }
        else {
          setorderitems([]);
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

    fetchorderproducts();

  }, [])

  return (
    <>
      <div className="container-xxl py-5 bg-dark hero-header mb-5">
        <div className="container text-center my-5 pt-5 pb-4">
          <h1 className="display-3 text-white mb-3 animated slideInDown">Order Items</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center text-uppercase">
              <li className="breadcrumb-item"><Link to="/vieworder">View Order</Link></li>
              <li className="breadcrumb-item text-white active" aria-current="page">Order Items </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container-xxl ">
        <div className="container">
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h1 className="mb-4">Order Items</h1>
            <h5 className="section-title ff-secondary text-center text-primary fw-normal">Items Added In Your Cart</h5>
          </div>
        </div>
      </div>

      {
        orderitems.length > 0 ?
          <>

            <div className="container-xxl mb-5">
              <div className="container text-center my-5 pt-5 pb-4">
                <div className="row g-0 ">
                  <div className="  d-flex align-items-center justify-content-center" style={{ height: '100%' }}>
                    <table className="table table-hover text-center table-bordered border-dark " style={{ width: "175%" }}>
                      <thead>
                        <tr>
                          <th scope="col">Picture</th>
                          <th scope="col">Name</th>
                          <th scope="col">Rate</th>
                          <th scope="col">Quantity</th>
                          <th scope="col">Total Cost</th>
                        </tr>
                      </thead>
                      <tbody className="align-middle">
                        {
                          orderitems.map((item, index) => (
                            <tr key={index}>
                              <td><img className="rounded" src={`uploads/${item.picture}`} height='80' /></td>
                              <td>{item.ProdName}</td>
                              <td><span>&#8377;  </span>{item.Rate}</td>
                              <td>{item.Qty}</td>
                              <td><span>&#8377;  </span>{item.TotalCost}</td>
                            </tr>
                          ))
                        }
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </> :
          <div className="text-center wow fadeInUp " data-wow-delay="0.1s">
            <h2 className="mb-5">No Item Found</h2>
          </div>
      }
    </>
  )
}

export default Orderitems