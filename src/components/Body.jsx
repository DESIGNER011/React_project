import { RestaurentData } from "../assets/RestaurentData";
import Card from "./Card";
import Footer from './Footer.jsx';
import { useEffect, useState } from "react";
import FoodImg from "../assets/FoodImg.png"
// import Briyani from "../assets/Briyani.jpg"
// import value from "../assets/constant.jsx"
import Foods1 from "../assets/Foods1.jpg"


function Body() {
  let [data, setData] = useState(RestaurentData.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);
  let [Ddata, setDdata] = useState(RestaurentData.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);

  function handleSearch() {
    let searchText = document.getElementById("searchInput").value;
    let result = Ddata.filter((element, index) => element.info.name.toLowerCase().includes(searchText.toLowerCase()))
    setData(result)
  }


  return <div className="bg-gradient-to-r from-yellow-500 via-amber-600 to-orange-600">
    <div className="">

      <div className="relative w-full h-screen">

        <img className="w-full h-[100%] object-cover opacity-80 " src={Foods1} />

        <div className="absolute inset-0 flex flex-col justify-center items-center bg-black/40">
          <p className="text-white text-7xl font-semibold text-center">
            India's best food platform
            <span className="text-4xl block mt-6">Your favorite food, just a click away.</span>
          </p>
        </div>

      </div>

      <div className="flex w-full items-center p-3 gap-3">
        <div className="flex flex-col p-1 -mt-5 ml-10">
          <h1 className="text-4xl font-bold text-amber-950">Fresh Food. Fast Delivery</h1>
          <div className=" mt-10 indent-16 [font-family:'Times_New_Roman'] text-[1.5rem]  tracking-normal [word-spacing:6px] text-white">Discover delicious meals from your favorite restaurants and get them delivered fresh to your doorstep. FoodHub connects you with the best local flavors, making ordering food fast, simple, and enjoyable.</div>
        </div>
        <div className="w-[40%] flex items-center ">
          <img className="" src={FoodImg} alt="/"></img>
        </div>
      </div>
      <div className="">

        <input type="text" id="searchInput" placeholder="search the restaurant here " className="search_input block w-[500px] h-[100px] pl-3 py-2 mx-auto  bg-amber-500  opacity-80 rounded-xl text-orange-50 text-xl" onChange={handleSearch} />
        {/* <button>Search</button> */}
      </div>
      <div className="secondarycontainer flex flex-wrap justify-center gap-12 p-8  mt-10">
        {
          data.map((x, y) => (
            <Card key={x.info.id} val={x} />
          ))}
      </div>
      <Footer/>
    </div>
  </div>

}

export default Body;


