import { Outlet } from "react-router-dom";
import Navbar from "../shared/Navbar";
import logo from '../assets/logo.svg'
import Footer from "../shared/Footer";

const Root = () => {
    return (
      <div>
          <div className="md:mx-24 mt-12">
             <img  className="w-20 mx-auto my-4 md:hidden " src={logo} alt="" />
            <Navbar></Navbar>
            
          <Outlet></Outlet>  
       
        </div>
        <Footer></Footer>
      </div>
    );
};

export default Root;