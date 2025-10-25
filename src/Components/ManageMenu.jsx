import axios from "axios";
import { useEffect, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify";

function ManageMenu() {
    const [catid, setcatid] = useState();
    const [cname, setcname] = useState();
    const [cpic, setcpic] = useState(null);
    const [editmode, seteditmode] = useState(false);
    const fileInputRef = useRef(null);
    const [picname, setpicname] = useState();
    const [catdata, setcatdata] = useState([]);
    const [rate, setrate] = useState();
    const [dis, setdis] = useState();
    const [descp, setdescp] = useState();


    const navigate = useNavigate();


    async function fetchallcat() {
        try {
            const resp = await axios.get("http://localhost:9000/api/getallcat")
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    setcatdata(resp.data.catdata)
                }
                else {
                    setcatdata([])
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
        fetchallcat();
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



    async function add(e) {
        e.preventDefault();
        try {
            const formdata = new FormData();
            formdata.append("catname", cname)
            formdata.append("rate", rate)
            formdata.append("dis", dis)
            formdata.append("descp", descp)

            if (cpic !== null) {
                formdata.append("catpic", cpic)
            }
            const resp = await axios.post(`http://localhost:9000/api/savecategory`, formdata)
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    toast.success("Menu Item Added Successfully")
                    oncancel();
                    fetchallcat();
                }
                else if (resp.data.statuscode === 0) {
                    toast.error("Menu Item Addition Unsuccessful");
                }
                else {
                    toast.error("Some error occured ")
                }
            }
            else {
                toast.error("Some Error Occured")
            }
        }
        catch (err) {
            toast.error("An unexpected error occurred.");
        }
    }


    async function updatedb(e) {
        e.preventDefault();
        try {
            const formdata = new FormData();
            formdata.append("catname", cname)
            if (cpic !== null) {
                formdata.append("catpic", cpic)
            }
            formdata.append("oldpicname", picname)
            formdata.append("cid", catid);
            formdata.append("rate", rate)
            formdata.append("dis", dis)
            formdata.append("descp", descp)

            const resp = await axios.put(`http://localhost:9000/api/updatecategory`, formdata)
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    toast.success("Menu Item updated successfully")
                    oncancel();
                    fetchallcat();
                }
                else if (resp.data.statuscode === 0) {
                    toast.error("Menu Item Updation Unsccessful");
                }
            }
            else {
                toast.error("Some error occured");
            }
        }
        catch (err) {
            toast.error("Unexpected Error occur ")
        }
    }


    async function ondel(id) {
        var userresp = window.confirm("Are you sure to delete");
        try {
            if (userresp === true) {
                const resp = await axios.delete(`http://localhost:9000/api/deldish/${id}`);
                if (resp.status === 200) {
                    if (resp.data.statuscode === 1) {
                        toast.success("Menu Item Deleted successfully");
                        fetchallcat();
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

    function onupdate(catitem) {
        seteditmode(true)
        setcname(catitem.catname)
        setpicname(catitem.catpic)
        setrate(catitem.rate);
        setdis(catitem.dis);
        setdescp(catitem.descp);
        setcatid(catitem._id);
    }

    function oncancel() {
        seteditmode(false);
        setcname(" ")
        setpicname("")
        setrate("")
        setdis("")
        setdescp("")
        setcatid("");
        setcpic(null)
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    }
    return (
        <>
            <div className="container-xxl py-5 bg-dark hero-header mb-5">
                <div className="container text-center my-5 pt-5 pb-4">
                    <h1 className="display-3 text-white mb-3 animated slideInDown">Manage Menu</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center text-uppercase">
                            <li className="breadcrumb-item"><Link to="/home">Home</Link></li>
                            <li className="breadcrumb-item text-white active" aria-current="page">Manage Menu</li>
                        </ol>
                    </nav>
                </div>
            </div>

            <div className="container-xxl  wow fadeInUp" data-wow-delay="0.1s">
                <div className="row g-0 ">
                    <div className=" bg-dark d-flex align-items-center justify-content-center" style={{ height: '100%' }}>
                        <div className="p-5 wow fadeInUp" data-wow-delay="0.2s" style={{ height: '100%' }}>
                            <h1 className="text-white text-center mb-4">Manage Menu</h1>

                            <form onSubmit={add}>
                                <div className="row align-items-center g-3">
                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <input type="text" className="form-control" id="cname" value={cname} placeholder="Dish Name" required onChange={(e) => setcname(e.target.value)} />
                                            <label htmlFor="cname">Dish Name</label>
                                        </div>
                                    </div>

                                    {
                                        editmode ?
                                            <div className="col-md-12 ">
                                                <div className="form-floating">
                                                    <img className=" rounded" src={`uploads/${picname}`} height='100' />
                                                    <p className="text-white">Choose New Image, If Required</p>
                                                </div></div>
                                            : null
                                    }

                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <input type="file" className="form-control" id="cpic" ref={fileInputRef} placeholder="Dish Pic" onChange={(e) => setcpic(e.target.files[0])} />
                                            <label htmlFor="cpic">Dish Picture</label>
                                        </div>
                                    </div>

                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <input type="text" className="form-control" value={rate} id="rate" placeholder="Rate" required onChange={(e) => setrate(e.target.value)} />
                                            <label htmlFor="rate">Rate</label>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <input type="text" className="form-control" id="dis" value={dis} placeholder="Discount" required onChange={(e) => setdis(e.target.value)} />
                                            <label htmlFor="dis">Discount(In percent, do not add % symbol)</label>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <textarea className="form-control" id="des" value={descp} placeholder="Description" required onChange={(e) => setdescp(e.target.value)} style={{ height: '150px' }} ></textarea>
                                            <label htmlFor="des">Description</label>
                                        </div>
                                    </div>
                                    {editmode === false ?
                                        <div className="col-12">
                                            <button className="btn btn-primary w-100 py-3" type="submit" >Add To Menu</button>
                                        </div>
                                        : null
                                    }

                                    {editmode ?
                                        <>
                                            <div className="col-12">
                                                <button className="btn btn-primary w-100 py-3" onClick={updatedb}>Update Menu Item</button>
                                            </div>
                                            <div className="col-12">
                                                <button className="btn btn-primary w-100 py-3" onClick={oncancel}>Cancel</button>
                                            </div>
                                        </>
                                        : null
                                    }
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            {
                catdata.length > 0 ?
                    <>
                        <div className="text-center wow fadeInUp p-5" data-wow-delay="0.1s">
                            <h5 className="section-title ff-secondary text-center text-primary fw-normal">Dishes Servered</h5>
                            <h1 className="mb-3">Menu Items</h1>
                        </div>
                        <div className="container-xxl  py-4 px-0  wow fadeInUp" data-wow-delay="0.1s">
                            <div className="row g-0 ">
                                <div className="  d-flex align-items-center justify-content-center" style={{ height: '100%' }}>
                                    <table className="table table-hover text-center table-bordered border-dark" style={{ width: "175%" }}>
                                        <thead>
                                            <tr>
                                                <th scope="col">Picture</th>
                                                <th scope="col">Menu Item</th>
                                                <th scope="col"> Rate</th>
                                                <th scope="col">Discount</th>
                                                <th scope="col">Description</th>
                                                <th scope="col">Update</th>
                                                <th scope="col">Delete</th>
                                            </tr>
                                        </thead>
                                        <tbody className="align-middle">
                                            {
                                                catdata.map((item, index) =>
                                                    <tr key={index}>
                                                        <td><img className="rounded" src={`uploads/${item.catpic}`} height='80' /></td>
                                                        <td >{item.catname}</td>
                                                        <td style={{width:"150px"}}><span>&#8377;  </span>{item.rate}</td>
                                                        <td >{item.dis}<span>&#37;</span></td>
                                                        <td style={{width:"340px"}}>{item.descp}</td>
                                                        <td><button className="btn btn-primary" onClick={() => onupdate(item)}>Update</button></td>
                                                        <td><button className="btn btn-danger text-white" type="button" onClick={() => ondel(item._id)}>Delete</button></td>
                                                    </tr>
                                                )
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </>
                    :
                    <div className="text-center wow fadeInUp " data-wow-delay="0.1s">
                        <h2 className="mb-5">No Menu Item Found</h2>
                    </div>
                // <h2 className="text-white text-center mb-4">No Menu Item Added</h2>
            }
        </>
    )
}
export default ManageMenu