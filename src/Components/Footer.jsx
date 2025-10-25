import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <>
        
            {/* Footer Start */}
            <div className="container-fluid bg-dark text-light footer pt-5 mt-5 wow fadeIn" data-wow-delay="0.1s">
                <div className="container py-5">
                    <div className="row g-5">
                        <div className="col-lg-3 col-md-6">
                            <h4 className="section-title ff-secondary text-start text-primary fw-normal mb-4">Company</h4>
                            <Link className="btn btn-link" to="/">Home</Link>
                            <Link className="btn btn-link" to="/menu">Menu</Link>
                            <Link className="btn btn-link" to="/cart">Your Order</Link>
                            <Link className="btn btn-link" to="/contact">Contact Us</Link>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <h4 className="section-title ff-secondary text-start text-primary fw-normal mb-4">Contact</h4>
                            <p className="mb-2"><i className="bi bi-geo-alt-fill me-3"></i>Punjab, India </p>
                            <p className="mb-2"><i className="bi bi-telephone-fill me-3"></i>+91 9779172242</p>
                            <p className="mb-2"><i className="bi bi-envelope-fill me-3"></i>suriti730@gmail.com</p>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <h4 className="section-title ff-secondary text-start text-primary fw-normal mb-4">Opening</h4>
                            <h5 className="text-light fw-normal">Monday - Saturday</h5>
                            <p>09AM - 09PM</p>
                            <h5 className="text-light fw-normal">Sunday</h5>
                            <p>10AM - 08PM</p>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <h4 className="section-title ff-secondary text-start text-primary fw-normal mb-4">Restoran</h4>
                            <p>
                            Welcome to Restoran! Enjoy a diverse menu crafted from fresh ingredients, delivered to your door. Whether craving comfort food or new flavors, we ensure a delightful dining experience. Thank you for choosing us!.</p>
                            <div className="position-relative mx-auto " style={{ maxWidth: "400px" }}>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="copyright">
                        <div className="row">
                            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                                &copy; <a className="border-bottom" href="#">Restroan</a>, All Right Reserved.
                                Designed By Suriti
                            </div>
                            <div className="col-md-6 text-center text-md-end">
                                <div className="footer-menu">
                                    <Link to="/home">Home</Link>
                                    <Link to="/menu">Menu</Link>
                                    <Link to="/showcart">Cart</Link>
                                    <Link to="/contact">Help</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="btn btn-lg btn-primary btn-lg-square back-to-top"><i class="bi bi-arrow-up"></i></div>
        </div >
            {/* Footer End */ }
        </>
    );
}

export default Footer;
