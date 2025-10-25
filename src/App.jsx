import { createContext, useEffect, useState } from "react";
import Footer from "./Components/Footer"
import Navbar from "./Components/Navbar"
import Siteroute from "./Components/Siteroute"
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AdminNav from "./Components/AdminNav";
const userContext = createContext(null);
function App() {
  const [udata, setudata] = useState(null);
  useEffect(() => {
    if (sessionStorage.getItem("userdata") !== null) {
      setudata(JSON.parse(sessionStorage.getItem("userdata")));
    }
  }, [])
  return (
    <>
      <userContext.Provider value={{ udata, setudata }}>
        {
          udata === null ?
            <>
              <Navbar />
              <Siteroute />
              <Footer />
            </>
            : udata.usertype === "admin" ? 
            <>
            <AdminNav />
            <Siteroute/>
            </> :
              <>
                <Navbar />
                <Siteroute />
                <Footer />
              </>
        }
      </userContext.Provider>
      <ToastContainer theme='colored' />
    </>
  )
}
export default App;
export { userContext };
