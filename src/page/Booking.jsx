import { useLoaderData } from "react-router-dom";
import bookingImg from '../assets/images/checkout/checkout.png'

const Booking = () => {
    const service=useLoaderData()
  const handleBooking=(e)=>{
    e.preventDefault()
    const form=e.target
    const customerName=form.name.value
    const customerEmail=form.email.value
    const customerPhone=form.phone.value
    const customerService=form.service.value
    const serviceDate=form.date.value
    const servicePhoto=form.image.value
    console.log(customerName,customerEmail,customerPhone,customerService,serviceDate,servicePhoto)
    const customerData={customerName,customerEmail,customerPhone,customerService,serviceDate,servicePhoto}
    fetch('http://localhost:3000/customers',{
        method:'POST',
        headers:{
            'content-type':'application/json'
        },
        body:JSON.stringify(customerData)
    })
    .then(res=>res.json())
    .then(data=>{
        console.log(data)
        if(data.insertedId){
            alert('SuccessFully Booked your Booking')
        }
    })
  }
    return (
        <div>
            <div className=" rounded-xl relative my-6">
                <img className="h-32 w-full" src={bookingImg} alt="" />
                <h3 className="text-4xl font-bold text-center text-white absolute bg-[#0f0f0f10] top-[35%] left-[40%]">Booking Page</h3>
            </div>
            <form onSubmit={handleBooking} className="grid grid-cols-2 gap-6 my-6 border-2 border-[#FF3811] p-4 rounded-xl">
            <div className="flex flex-col gap-1">
          <label className="label">
            <span className="label-text text-xl font-semibold">Customer Name</span>
          </label>
          <input  type="text" name='name' placeholder="Write Name" className="input input-bordered w-full" required />
        </div>
           <div className="flex flex-col gap-1">
          <label className="label">
            <span className="label-text text-xl font-semibold">Customer Email</span>
          </label>
          <input type="email" name='email' placeholder="Write Email" className="input input-bordered w-full" required />
        </div>
           <div className="flex flex-col gap-1">
          <label className="label">
            <span className="label-text text-xl font-semibold">Customer Phone Number</span>
          </label>
          <input type="text" name='phone' placeholder="Phone Number" className="input input-bordered w-full" required />
        </div>
           <div className="flex flex-col gap-1">
          <label className="label">
            <span className="label-text text-xl font-semibold">Customer Service Name</span>
          </label>
          <input type="text" name='service' defaultValue={service.title} className="input input-bordered w-full" required />
        </div>
           <div className="flex flex-col gap-1">
          <label className="label">
            <span className="label-text text-xl font-semibold">Customer Service Date</span>
          </label>
          <input type="date" name='date' placeholder="" className="input input-bordered w-full" required />
        </div>
           <div className="flex flex-col gap-1">
          <label className="label">
            <span className="label-text text-xl font-semibold">Customer Service Image</span>
          </label>
          <input type="text" name='image' defaultValue={service.img} className="input input-bordered w-full" required />
        </div>
           <div className="col-span-2">
      
          <input type="submit" value="Confirm Your Booking" className="btn bg-[#FF3811] text-white w-full" required />
        </div>
            </form>
        </div>
    );
};

export default Booking;