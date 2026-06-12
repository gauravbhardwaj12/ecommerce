import { createSlice } from '@reduxjs/toolkit'
import { act } from 'react';

export const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items:[]
  },
  reducers: {
    additem: (state,action) => {
      const product=action.payload;
        let item=state.items.find((item)=>item._id===product._id)
      if(item){
        item.quantity+=1;
      }
      else{
         state.items.push({...product,quantity:1});
      }
      
      
     
    },
    removeitem: (state,action) => {
    state.items.pop();
    },
    clearcart: (state, action) => {
      state.items.length=0;
    }
  }
})

// Action creators are generated for each case reducer function
export const { additem, removeitem, clearcart } = cartSlice.actions

export default cartSlice.reducer