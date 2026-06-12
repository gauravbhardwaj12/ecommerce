import { configureStore } from '@reduxjs/toolkit'
import cartReducer from "./Cartslice"

function savecarttolocalstorage(state){
  try{
      localStorage.setItem("cart",JSON.stringify(state.cart));
  }
  catch(e){
    console.log(e);
  }

}

function loadfromlocalstorage(){
  try{
   const cartdata=localStorage.getItem("cart");
   return cartdata ? JSON.parse(cartdata):undefined;
  }
  catch(e){console.log(e)}
}

const persistedcart=loadfromlocalstorage();

const cartstore= configureStore({
  reducer: {
    cart:cartReducer
  },
  preloadedState:{
    cart:persistedcart
  }
});
cartstore.subscribe(()=>{
  savecarttolocalstorage(cartstore.getState());
})
export default cartstore ;