import { useState, useEffect } from "react"
import { useParams } from "react-router";
import { RestaurentMenuData } from "../assets/RestaurentMenuData";
import RestaurantMenuItems from "./RestaurentMenuItems.jsx";

// import no_image from "../assets/no_image.png";
// import { FaRupeeSign } from "react-icons/fa";
// import { FaStar } from "react-icons/fa";

// const img_link = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";
let RestaurantMenu = () => {
  let [resData, setResData] = useState(null);
  let o = useParams();
  console.log(o.id);

  let res = RestaurentMenuData.filter((x) => x.data.cards[2].card.card.info.id == o.id)
  useEffect(() => setResData(res[0]), [])
  console.log(resData)
  // fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=13.08950&lng=80.27390&restaurantId=391590")
  // .then((val)=>val.json())
  // .then((i)=>console.log(i))
  return (resData == null ? <div> Loading..</div>:
    <div className = "resContainer py-[5vh] px-[10vw] bg-white">
      <div className="resTitle pb-[5vh] text-2xl font-bold text-center text-amber-950">{resData.data.cards[0].card.card != undefined ? resData.data.cards[0].card.card.text : resData.data.cards[2]} </div>
      <div className="resMenuContainer flex flex-col gap-8">
        {
          resData.data.cards[4].groupedCard.cardGroupMap.REGULAR.cards.map((x) =>
            <RestaurantMenuItems value={x}/>)
        }
      </div>
    </div>)
}


export default RestaurantMenu; 
