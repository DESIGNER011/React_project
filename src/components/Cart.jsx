import { useSelector, useDispatch } from "react-redux";
import { removeItem } from "../constant/cartSlice";
import { FaStar, FaRupeeSign } from "react-icons/fa";
import no_image from "../assets/no_image.png";
import { Link } from "react-router";

let img_link = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";
function Cart() {

  let dispatch = useDispatch();
  let a = useSelector((store) => store.cart.cartList);
  console.log(a);
  let handleClick = (i) => {
    dispatch(removeItem(i))
  }

  let totalPrice = 0;
  a.map((x, y, z) => {
    totalPrice = totalPrice + x.card.info.price / 100;
  })

  return (
    <div className="">
      <p className="text-center font-bold text-3xl mt-10 -mb-10 text-amber-950">Summary</p>
      {/* <div className="bg-amber-50 pl-100 pr-100 flex flex-col items-center"> */}
      <div className="bg-white flex flex-col items-center gap-10">
        {
          a.map((x) =>
            <div className="flex flex-col p-7 items-center -mb-15 ">
              {/* <div className="flex justify-between items-center"> */}
              {/* <div className="foodName text-xl font-bold mt-10 bg-amber-200 p-4 rounded-lg shadow-md w-500px">{x.card.info.name} */}
              <div className="foodName text-xl font-bold mt-10  bg-orange-200 p-4 rounded-lg shadow-md w-[400px] text-amber-900">{x.card.info.name}
                <button
                  className="ml-3 text-white p-1 rounded  bg-red-500 text-xs font-medium"
                  onClick={() => dispatch(removeItem(x))}
                >
                  Remove
                </button>
                {/* </div>  */}
                <div className="flex flex-col gap-5 p-5">
                  <div className="foodDescription font-medium text-[0.95rem] text-gray-800 indent-10">{x.card.info.description != undefined ? x.card.info.description : "Description not Availabe"}</div>

                  <img className="resMenuImage w-20 rounded-xl h-[14vh] " src={x.card.info.imageId != undefined ? img_link + x.card.info.imageId : no_image} alt=""></img>
                </div>
                {/* <div className="flex gap-30 mb-2 pl-5"> */}
                <div className="flex justify-between mb-2 w-full">
                  <div className="foodPrice flex items-center gap-1 text-[15px] font-medium">
                    <FaRupeeSign style={{ fontSize: "15px" }} /> {x.card.info.price / 100}</div>

                  <div className="foodRating flex items-center gap-1 text-[15px] font-medium"><FaStar style={{ color: "green" }} />{x.card.info.ratings.aggregatedRating.rating}</div>
                </div>
                {/* //---------- */}

              </div>
            </div>)

        }
      </div>
      <div className="">
        {/* <p className="font-bold text-xl mt-15 border-t-1"></p> */}
        <p className="font-bold text-xl mt-20 mb-5 border-t"></p>
        <div className="text-2xl text-center font-bold text-amber-950 mt-5">Total : ₹ <span className="font-semibold">{totalPrice}</span></div>
        {/* <div className="text-center"><button className="p-2 bg-amber-300 mt-5 rounded-xl text-lg font-semibold text-green-900 cursor-pointer">Pay ₹{totalPrice}</button></div> */}
        <Link to="/payment">
          <div className="text-center"><button className="mt-6 bg-green-600 text-white px-6 py-2 rounded cursor-pointer">
            Proceed to Payment
          </button>
          </div>
        </Link>

      </div>
    </div>)
}

export default Cart;


