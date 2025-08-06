import { useEffect, useState } from "react";



const AllBookings = () => {
    
    const[customers,setCustomers]=useState([])
    useEffect(()=>{
        fetch('http://localhost:3000/customers')
        .then(res=>res.json())
        .then(data=>setCustomers(data))
    },[customers])
    const handleConfirm=(id)=>{
        fetch(`http://localhost:3000/customers/${id}`,{
            method:'PATCH',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify({status:'confirm'})
        })
        .then(res=>res.json())
        .then(data=>{
            console.log(data)
            if(data.modifiedCount>0){
                alert('Successfully  Confirem')
            }
        })
    }
    return (
        <div>
           <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr className="text-xl">
       
        <th>Service Details</th>
        <th>Customer Details</th>
        <th>Service Date</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
   {
    customers.map(customer=>   <tr className="text-xl">
      
        <td>
          <div className="flex items-center gap-3">
            <div className="avatar">
              <div className="mask mask-squircle h-12 w-12">
                <img
                  src={customer.servicePhoto}
                  alt="Avatar Tailwind CSS Component" />
              </div>
            </div>
            <div>
              <div className="font-bold">{customer.customerService}</div>
            </div>
          </div>
        </td>
        <td>
            <span className="badge badge-ghost badge-sm text-xl">{customer.customerName}</span>
          <br />
          <span className="badge badge-ghost badge-sm text-xl">{customer.customerEmail}</span>
          <br />
            <span className="badge badge-ghost badge-sm text-xl">{customer.customerPhone}</span>
        </td>
        <td>{customer.serviceDate}</td>
        <th>
        {
            customer.status==='confirm'?<p>Confirmed</p>:  <button onClick={()=>handleConfirm(customer._id)} className="btn bg-[#FF3811] text-white">Please Confirm It</button>
        }
        </th>
      </tr>)
   }
     
    </tbody>
    {/* foot */}
    <tfoot>
      <tr>
  <th>Service Details</th>
        <th>Customer Details</th>
        <th>Service Date</th>
        <th>Status</th>
      </tr>
    </tfoot>
  </table>
</div>
        </div>
    );
};

export default AllBookings;