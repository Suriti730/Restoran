import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { userContext } from "../App";
function Menu() {
  const [catdata, setcatdata] = useState([]);
  const [remcost, setremcost] = useState([]);
  const [qty, setqty] = useState(Array(30).fill(1)); 
  const [tc, settc] = useState(0);
  const navigate = useNavigate();
  const { udata } = useContext(userContext);
  async function fetchallcat() {
    try {
      const resp = await axios.get("http://localhost:9000/api/getallcat");
      if (resp.status === 200) {
        if (resp.data.statuscode === 1) {
          setcatdata(resp.data.catdata);
        } else {
          setcatdata([]);
        }
      } else {
        toast.error("Some error occurred");
      }
    } catch (err) {
      toast.error(err.message);
    }
  }
  useEffect(() => {
    fetchallcat();
  }, []);
  useEffect(() => {
    const remcosts = catdata.map(item => (item.rate - (item.dis * item.rate) / 100).toFixed(2));
    setremcost(remcosts);
  }, [catdata]);
  useEffect(() => {
    if (remcost.length > 0) {
      settc(remcost.reduce((total, cost, index) => total + (cost * (qty[index] || 1)), 0));
    }
  }, [remcost, qty]);
  const addtocart = (item, index) => async () => {
    if (!udata) {
      toast.info("Please login to add to cart");
      navigate("/login");
    } else {
      const cartdata = {
        pid: item._id,
        picture: item.catpic,
        pname: item.catname,
        rate: remcost[index],
        qty: qty[index] || 1,
        tc: (remcost[index] * (qty[index] || 1)).toFixed(2),
        username: udata.userName
      };
      try {
        const resp = await axios.post("http://localhost:9000/api/savetocart", cartdata);

        if (resp.status === 200) {
          if (resp.data.statuscode === 0) {
            toast.error("Problem while adding to cart, try again");
          } else if (resp.data.statuscode === 1) {
            toast.success("Item Add to Cart Successfully")
          }
        } else {
          toast.warning("Problem while Add to cart, try again");
        }
      } catch (err) {
        toast.error(err.message);
      }
    }
  };
  const incrementQty = (index) => {
    const newQty = [...qty];
    if (newQty[index] < 30) {
      newQty[index] += 1;
    }
    setqty(newQty);
  };
  const decrementQty = (index) => {
    const newQty = [...qty];
    if (newQty[index] > 1) {
      newQty[index] -= 1;
    }
    setqty(newQty);
  };
  return (
    <>
      <div className="container-xxl py-5 bg-dark hero-header mb-5">
        <div className="container text-center my-5 pt-5 pb-4">
          <h1 className="display-3 text-white mb-3 animated slideInDown">Menu</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center text-uppercase">
              <li className="breadcrumb-item"><Link to="/home">Home</Link></li>
              <li className="breadcrumb-item text-white active" aria-current="page">Menu</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h5 className="section-title ff-secondary text-center text-primary fw-normal">Our Top Dishes</h5>
            <h1 className="mb-5">Explore Our Menu</h1>
          </div>
          <div className="row">
            {catdata.map((item, index) => (
              <div className="col-md-4 mb-5 wow zoomIn" key={index}>
                <div className="card " style={{ width: '80%', height: "100%" }}>
                  <img  src={`uploads/${item.catpic}`} width="324.5" />
                  <div className="card-body " data-wow-delay="0.1s">
                    <h4 className="card-title text-dark text-center" style={{ fontWeight: 'bold' }}>{item.catname}</h4>
                    <p className="card-text text-center ">{item.descp}</p>
                  </div>
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item text-center" style={{ fontWeight: 'bold' }}>Price: <span>&#8377;  </span> {remcost[index]}</li>
                    <li className="list-group-item text-center" style={{ fontWeight: 'bold' }}>
                      <div className="d-flex justify-content-center align-items-center">
                        <button
                          className="btn btn-square btn-primary "
                          style={{ fontWeight: 'bold' }}
                          onClick={() => decrementQty(index)}
                        >
                          -
                        </button>
                        <span className="mx-3" style={{ fontWeight: 'bold' }}>{qty[index]}</span>
                        <button
                          className="btn btn-square btn-primary  "
                          style={{ fontWeight: 'bold' }}
                          onClick={() => incrementQty(index)}
                        >
                          +
                        </button>
                      </div>
                    </li>
                    <div className="card-body text-center ">
                      <button className="btn btn-primary " onClick={addtocart(item, index)}>Add To Cart</button>
                    </div>
                  </ul>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </>
  );
}

export default Menu;
