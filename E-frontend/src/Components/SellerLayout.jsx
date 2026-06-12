import { Link, Outlet } from "react-router-dom";
import Footer from "./Footer";
function SellerLayout(){
    return(
        <div className="min-h-screen flex flex-col">
            <header className="bg-blue-950 text-white flex justify-between">
                <div className="logo">
                 <Link to="/">E-commerce</Link>
                </div>
                <div>
                    <Link to="/seller">Seller</Link>
                </div>
            </header>
            <main className="flex-1">
                <Outlet/>
            </main>
           
           <Footer/>

        </div>
    )
}
export default SellerLayout;