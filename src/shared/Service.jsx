import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";


const Service = () => {
    const [services,setServices]=useState([])
    useEffect(()=>{
        fetch('http://localhost:3000/services')
        .then(res=>res.json())
        .then(data=>setServices(data))
    },[])
    return (
        <div>
            <div className="text-center text-black my-6">
                <h3 className="text-2xl text-[#FF3811]">Service</h3>
                <h2 className="text-4xl font-bold my-2">Our Service Area</h2>
                <p className="text-xl md:w-[700px] mx-auto">the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. </p>
            </div>
            <div className="grid grid-cols-3 gap-6 my-6">
                {
                    services.map(service=><div className="card bg-[#0c0c0c10] w-96 shadow-xl">
  <figure className="px-10 pt-10">
    <img
      src={service.img}
      alt="Shoes"
      className="rounded-xl h-48 w-full" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{service.title}</h2>
    <p><span className="text-xl">Price:</span> {service.price}</p>
    <div className="card-actions">
    <Link to={`/booking/${service._id}`}>  <button className="btn btn-primary">Book Now</button></Link>
    </div>
  </div>
</div>)
                }
            </div>
        </div>
    );
};

export default Service;