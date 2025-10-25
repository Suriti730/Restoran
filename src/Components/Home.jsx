import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom"
import { toast } from "react-toastify";
function Home() {
    const [prodsdata, setprodsdata] = useState([]);
    async function fetchlatestprods() {
        try {
            const resp = await axios.get(`http://localhost:9000/api/fetchnewprods`)
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    setprodsdata(resp.data.proddata)
                }
                else {
                    setprodsdata([]);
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
        fetchlatestprods();
    }, [])
    return (
        <>
            <div className="container-xxl py-5 bg-dark hero-header mb-5">
                <div className="container my-5 py-5">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6 text-center text-lg-start">
                            <h1 className="display-3 text-white animated slideInLeft">Enjoy Our<br />Delicious Meal</h1>
                            <p className="text-white animated slideInLeft mb-4 pb-2">Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time</p>
                            <Link to="/menu" className="btn btn-primary py-sm-3 px-sm-5 me-3 animated slideInLeft">View Menu</Link>
                        </div>
                        <div className="col-lg-6 text-center text-lg-end overflow-hidden">
                            <img className="img-fluid" src="img/hero.png" alt="" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="container-xxl py-5">
                <div className="container">
                    <div className="row g-5 align-items-center">
                        <div className="col-lg-6">
                            <div className="row g-3">
                                <div className="col-6 text-start">
                                    <img className="img-fluid rounded w-100 wow zoomIn" data-wow-delay="0.1s" src="img/about-1.jpg" />
                                </div>
                                <div className="col-6 text-start">
                                    <img className="img-fluid rounded w-75 wow zoomIn" data-wow-delay="0.3s" src="img/about-2.jpg" style={{ marginTop: "25%" }} />
                                </div>
                                <div className="col-6 text-end">
                                    <img className="img-fluid rounded w-75 wow zoomIn" data-wow-delay="0.5s" src="img/about-3.jpg" />
                                </div>
                                <div className="col-6 text-end">
                                    <img className="img-fluid rounded w-100 wow zoomIn" data-wow-delay="0.7s" src="img/about-4.jpg" />
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <h5 className="section-title ff-secondary text-start text-primary fw-normal">About Us</h5>
                            <h1 className="mb-4">Welcome to <i className="fa fa-utensils  me-2" style={{ color: "#FEA116" }}></i>Restoran</h1>
                            <p className="mb-4">Welcome to Restoran, where culinary excellence meets a warm, inviting atmosphere. Restoran is more than just a place to dine—it's a destination where unforgettable meals and exceptional service come together to create a memorable experience.
                            </p>

                            <p className="mb-4">
                                At Restoran, we are passionate about delivering an exceptional dining experience, focusing on fresh, locally-sourced ingredients and innovative culinary techniques. Our diverse menu features a delightful range of dishes, from expertly crafted appetizers to mouthwatering main courses and decadent desserts, all designed to cater to a variety of tastes and dietary preferences.
                            </p>
                            <p className="mb-4">
                                Our talented chefs bring years of experience and a love for food to every dish they create, ensuring that each meal is a celebration of flavor and quality. Whether you're here for a casual lunch, a romantic dinner, or a special celebration, Restoran offers an ambiance that is both elegant and welcoming, making every visit a unique and enjoyable experience.</p>

                            <p className="mb-4">
                                We take pride in our attentive service and strive to make every guest feel like a part of the Restoran family. Our dedicated team is committed to providing personalized service that exceeds your expectations, ensuring that your dining experience is nothing short of exceptional.
                            </p>
                            <p className="mb-4">
                                Join us at Restoran to savor delectable dishes, enjoy a relaxing atmosphere, and create lasting memories. We look forward to welcoming you soon and sharing our passion for great food and hospitality with you.</p>
                        </div>
                    </div>
                </div>
            </div>
            {
                prodsdata.length > 0 ?
                    <>
                        <div className="container-xxl py-2">
                            <div className="container">
                                <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
                                    <h5 className="section-title ff-secondary text-center text-primary fw-normal">Food Menu</h5>
                                    <h1 className="mb-5">Most Popular Items</h1>
                                </div>
                                <div className="row">
                                    {
                                        prodsdata.map((item, index) => (
                                            <div className="col-md-4 mb-5 wow zoomIn" key={index}>
                                                <div className="card " style={{ width: '80%', height: "100%" }}>
                                                    <Link to={`/menu?pid=${item._id}`} style={{ textDecoration: 'none' }}>
                                                        <img src={`uploads/${item.catpic}`} width="324.5" />
                                                        <p className="card-title text-center" style={{ color: "#212529", fontSize: "20px" }} >{item.catname}</p>
                                                    </Link>
                                                </div>
                                            </div>
                                        ))
                                    }
                                </div>
                            </div>
                        </div>
                    </>
                    :
                    null
            }
        </>
    )
}
export default Home