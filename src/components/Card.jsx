import { Link } from "react-router";

function Card(i) // how the value stores :{val(key):{info: ,ana: ,cta: (values)}}
{ 
    let {id,cloudinaryImageId,name,areaName,avgRating}=i.val.info;
    let img_link="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";
    return(
        <Link to={id} className="Card transition duration-300 ease-in-out no-underline cursor-pointer text-amber-950  rounded-[1rem] p-4 w-[20vw] bg-amber-600 hover:scale-105 hover:-translate-y-[5px] hover:shadow-[0_15px_25px_rgba(0,0,0,0.35)]">
            <img className ="cardImage w-full h-[25vh] object-cover rounded-lg" src = {img_link + cloudinaryImageId}/>
                  <div className="font-bold text-center mt-3 mb-1 text-xl">{name}</div>
                  <div className="font-semibold text-amber-800 text-medium text-center">{areaName}</div>
                  <div className="font-medium text-center text-green-900">⭐{avgRating}</div>
                  {/* <div>{i.val.info.sla.slaString}</div>         */}
        </Link>
    )
}

export default Card;