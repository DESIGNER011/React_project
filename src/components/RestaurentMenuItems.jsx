
import { useState } from "react";
import { FaRupeeSign } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import no_image from "../assets/no_image.png";
import {useDispatch} from "react-redux";
import {addItem} from "../constant/cartSlice";
let RestaurantMenuItems=({value})=>
{
    let [showList,setShowList]=useState(false)
    let dispatch=useDispatch();
    let handleClick=()=>
    {
        setShowList(!showList)
    }
    let handleSubmit=(i)=>{
      dispatch(addItem(i))
    }

    let img_link = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";
    return(
        <div className="resMenu  bg-orange-200">
              <div className="resMenuTitle  flex items-center text-[1.15rem] font-bold bg-gradient-to-r from-orange-500 to yellow-500 to-amber-500 p-3 text-amber-50" onClick={handleClick} >{value.card.card.title}</div>
              <div>
                {
                  value.card.card.itemCards != undefined ? showList && value.card.card.itemCards.map((x)=> 
                  <div className="resMenuItems flex justify-between p-5 gap-4 border-b-2 border-[rgb(45,39,39)]">
                    <div className="foodDetails flex  flex-col justify-center  gap-2">
                      <div className="foodName font-bold text-xl text-amber-900">{x.card.info.name}</div>
                      <div className="foodDescription text-medium text-gray-800 indent-16">{x.card.info.description!=undefined?x.card.info.description:"Description not Availabe"}</div>
                      {/* <div className="foodPrice">{x.card.info.price/100}</div> */}
                      <div className="foodPrice">
                        <FaRupeeSign style={{fontSize:"12px"}} /> {x.card.info.price / 100}
                      </div>
                      <div>
                        <div className="foodRating">
                        <FaStar style={{ color: "green" }}/>{x.card.info.ratings.aggregatedRating.rating}</div>
                      </div>
                    </div>
                    <div className="imageContainer w-[15%] flex justify-end relative">
                         <img className="resMenuImage w-full rounded-xl h-[14vh]" src={x.card.info.imageId != undefined ? img_link + x.card.info.imageId :no_image} alt=""></img>
                         <button className="menuBtn absolute bottom-1 right-1 bg-white px-2 py-1 rounded text-sm" onClick={()=>handleSubmit(x)}>Add+</button>
                    </div>
                  </div>):
                  <div>pending....</div>
                    
                }
              </div>
            </div>
    )
}

export default RestaurantMenuItems;