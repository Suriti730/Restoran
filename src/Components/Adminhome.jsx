import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { userContext } from '../App';

const Adminhome = () => {

  const { udata, setudata } = useContext(userContext);

  return (
    <>
      <div className="container-xxl py-5 bg-dark hero-header mb-5">
        <div className="container text-center my-5 pt-5 pb-4">
          <h1 className="display-3 text-white mb-3 animated slideInDown">Admin Panel</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center text-uppercase">
              <li className="breadcrumb-item"><Link to="/adminhome">Home</Link></li>
            </ol>
          </nav>
        </div>
      </div>
      {udata !== null ?
        <>
          <div className="container-xxl py-5">
            <div className="container">
              <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
                <h1 className="mb-5" style={{ fontWeight: "bolder" }}>Welcome {udata.name} To Admin Panel </h1>
              </div>
            </div>
          </div>
        </> :
        null
      }
    </>
  )
}

export default Adminhome