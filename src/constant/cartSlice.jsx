import { createSlice } from '@reduxjs/toolkit'

let cartSlice=createSlice({
    name:"cart",
    initialState:{
        cartList:[]
    },
    reducers:{
        addItem:(state,action)=>{
            state.cartList.push(action.payload)
        },
        removeItem:(state,action)=>{
            state.cartList=state.cartList.filter((x,y,z)=>
            x.card.info.id!=action.payload.card.info.id)
        }
    }
})
// export let {addItem} = cartSlice.actions;
export default cartSlice.reducer;
export const { addItem, removeItem } = cartSlice.actions;