import Layout from "./Components/Layout"
import {createBrowserRouter,RouterProvider} from "react-router-dom";
import Home from "./Pages/Home";
import Seller from "./Pages/Seller/Seller";
import SellerRegister from "./Pages/Seller/SellerRegister";
import SellerDashboard from "./Pages/Seller/SellerDashboard";
import Addproduct from "./Pages/Seller/Product/Addproduct";
import SingleProduct from "./Pages/SingleProduct";
import cartstore from "./Store/Cartstore";
import {Provider} from 'react-redux';
import Cart from "./Pages/Cart";
import Checkout from "./Pages/Checkout";
import UserRegister from "./Pages/User/UserRegister";
import UserLogin from "./Pages/User/UserLogin";
import Profile from "./Pages/User/Profile";
import AuthProvider from "./Context/Authcontext";
import ProtectedRoute from "./Context/ProtectedRoute";
import SellerLayout from "./Components/SellerLayout";

const router=createBrowserRouter([
{
  path:"/",
  element:<Layout/>,
  children:[
    {
     index:true,
     element:<Home/>
    },
    {
      path:"/product/:id",
      element:<SingleProduct/>
    },
    {
      path:"/cart",
      element:<Cart/>
    },
    {
      path:"/checkout",
      element:<Checkout/>
    },
    // user routes
{
  path:"/user",
  children:[
    {
      path:"/user/register",
      element:<UserRegister/>
    },
    {
      path:"/user/login",
      element:<UserLogin/>
    },
    {
      path:"/user/profile",
      element:(<ProtectedRoute><Profile/></ProtectedRoute>)
    }
  ]
},
   
  ]
},

// seller routes
 {
      path:"/seller",
      element:<SellerLayout/>,
      children:[
        {
           index:true,
           element:<Seller/>
        },
        {
          path:"/seller/register",
          element:<SellerRegister/>
        },
        {
          path:"/seller/dashboard",
          element:<SellerDashboard/>
        },
        {
          path:"/seller/addproduct",
          element:<Addproduct/>
        }
      ]
    }
]);


function App() {
  return (
    <>
    <AuthProvider>
      <Provider store={cartstore}>
         <RouterProvider router={router}/>
      </Provider>
    </AuthProvider>
    
      
    </>
  )
}

export default App
