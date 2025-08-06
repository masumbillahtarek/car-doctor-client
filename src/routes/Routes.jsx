import {
  createBrowserRouter
} from "react-router-dom";
import Root from "../root/Root";
import Login from "../page/Login";
import Register from "../page/Register";
import Home from "../page/Home";
import Booking from "../page/Booking";
import AllBookings from "../page/AllBookings";
const router = createBrowserRouter([
  {
    path: "/",
    element:<Root></Root>,
    children:[
        {
            path:'/',
            element:<Home></Home>

        }
        ,
        {
            path:'/login',
            element:<Login></Login>
        },
        {
            path:'/register',
            element:<Register></Register>
        },
        {
          path:'/booking/:id',
          element:<Booking></Booking>,
          loader:({params})=>fetch(`http://localhost:3000/services/${params.id}`)

        },
        {
          path:'/allBookings',
          element:<AllBookings></AllBookings>
      
        }
    ]
  },
]);
export default router;