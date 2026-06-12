import { useSelector } from "react-redux"
import Product from "../Components/Product";
import { useDispatch } from "react-redux";
import { clearcart, removeitem } from "../Store/Cartslice";
import {Link} from "react-router-dom";
function Cart(){
    const dispatch=useDispatch();
    const cartItems=useSelector((state)=>state.cart.items);
    function handleremovefromcart(itemid){
      dispatch(removeitem());
    }
    function handleclearcart(){
        dispatch(clearcart());
    }
    return(<>
    list all the cart items here
    {cartItems.map((item)=>{
        return(<>
             <p> Item name: {item.name} </p>
             <p>Item quanity: {item.quantity}</p>
             <button onClick={()=>handleremovefromcart(item._id )}>Remove Item</button>
        </>)
    })}

    <button  onClick={handleclearcart}>clear cart</button>
    <Link className="bg-green-400 mx-4 p-2" to="/checkout">Checkout</Link>
    </>)
}
export default Cart;