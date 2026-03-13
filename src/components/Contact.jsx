import {useState} from "react";
import {useDispatch} from "react-redux";
import {addItem} from "../constant/cartSlice.jsx";

// let Contact=()=>{
//     let dispatch=useDispatch();
//     function handleClick()
// {
//    dispatch(addItem())
// }
// return(<div>
//     <button onClick={handleClick}>Submit</button>
// </div>)
// }
// export default Contact;
function Contact() {
    return (
      <div className="flex flex-col items-center px-10 py-10">

        <h1 className="text-4xl font-bold text-amber-800 mb-8 mt-10 tracking-normal [word-spacing:4px]">
          Contact Us
        </h1>

        <div className="flex flex-col gap-6 text-lg text-amber-700 w-[700px] tracking-normal [word-spacing:4px] text-center">
  
          <p>
            
            Feel free to reach out to us using the contact details below.
          </p>
  
          <div className="flex flex-col gap-3 mt-10">
  
            <p>
              <span className="font-semibold text-amber-900">Email:</span> support@foodhub.com
            </p>
  
            <p>
              <span className="font-semibold text-amber-900 -ml-7">Phone:</span> +91 98765 43210
            </p>
  
            <p>
              <span className="font-semibold text-amber-900 ml-15">Address:</span> Chennai, Tamil Nadu, India
            </p>
  
          </div>
  
        </div>
  
      </div>
    );
  }
  
  export default Contact;


