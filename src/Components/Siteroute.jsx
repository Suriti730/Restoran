import { Route, Routes } from "react-router-dom"
import Menu from "./Menu"
import Signup from "./Signup"
import Login from "./Login"
import Home from "./Home"
import ChangePassword from "./ChangePassword"
import ManageMenu from "./ManageMenu"
import Showcart from "./Showcart"
import Contact from "./Contact"
import Checkout from "./Checkout"
import Ordersummary from "./Ordersummary"
import Vieworder from "./Vieworder"
import Adminhome from "./Adminhome"
import ListofUsers from "./ListofUsers"
import Searchusers from "./Searchusers"
import Updatestatus from "./Updatestatus"
import Orderitems from "./Orderitems"
import Orderhistory from "./Orderhistory"
import Usermsg from "./Usermsg"
function Siteroute(){
    return (
        <>
        <Routes>
            <Route path="/" element ={<Home/>}/>
            <Route path="/home" element ={<Home/>}/>
            <Route path="/login" element ={<Login/>}/>
            <Route path="/signup" element ={<Signup/>}/>
            <Route path="/menu" element ={<Menu/>}/>
            <Route path="/changepassword" element ={<ChangePassword/>}/>
            <Route path="/showcart" element ={<Showcart/>}/>
            <Route path="/checkout" element ={<Checkout/>}/>
            <Route path="/ordersummary" element ={<Ordersummary/>}/>
            <Route path="/vieworder" element ={<Vieworder/>}/>
            <Route path="/orderhistory" element ={<Orderhistory/>}/>
            <Route path="/orderitems" element ={<Orderitems/>}/>
            <Route path="/adminhome" element ={<Adminhome/>}/>
            <Route path="/managemenu" element ={<ManageMenu/>}/>
            <Route path="/listofusers" element ={<ListofUsers/>}/>
            <Route path="/searchuser" element ={<Searchusers/>}/>
            <Route path="/updatestatus" element ={<Updatestatus/>}/>
            <Route path="/usermsg" element ={<Usermsg/>}/>
            <Route path="/contact" element ={<Contact/>}/>
        </Routes>
        </>
    )
}
export default Siteroute