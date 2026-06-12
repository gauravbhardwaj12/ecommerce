import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
function Header(){
    const cartItems=useSelector((state)=>state.cart.items);
    

    return(
    <header className="bg-green-500 shadow-md">
        <div className="ax-w-6xl mx-auto px-4 py-3 flex  items-center justify-between">
            {/* Logo */}
            <div className="">
                
                <Link to="/">E-commerce</Link>
            </div>
            {/* Desktop Menu */}

            <nav className="hidden md:flex gap-6">
                <a href="/">Home</a>
                <a href="/">Products</a>
                <a href="/cart">cart</a>
                <a href="/seller">Seller Login</a>
                <a href="/user/login">User login</a>
                <a href="/cart">Cart : {cartItems.length}</a>
            </nav>

        </div>

    
    </header>);
}

export default Header;