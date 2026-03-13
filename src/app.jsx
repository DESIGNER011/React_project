import NavBar from "./components/NavBar.jsx"
import Body from "./components/Body.jsx"
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Cart from "./components/Cart.jsx";
import RestaurantMenu from "./components/RestaurantMenu.jsx";
import Error from "./components/Error.jsx";
import { createBrowserRouter,Outlet } from "react-router";
import { RouterProvider } from "react-router/dom";
import { Provider } from 'react-redux';
import appStore from './constant/appStore.jsx';
import FoodImg from "./assets/FoodImg.png";
import Payment from "./components/Payment.jsx";
// import { createBrowserRouter, RouterProvider } from "react-router-dom";

// import Footer from "./components/footer.jsx";

let Applayout=()=>{
  return(<div>
    <Provider store={appStore}>
        <NavBar/>
       <Outlet/>
       
    </Provider>
    
  </div>)
}

const a = createBrowserRouter([
  {
    path: "/",
    element: <Applayout/>,
    children:[ 
      {
        path: "/",
        element: <Body/>,
      }, 
      {
        path: "/about",
        element: <About/>,
      },
      {
        path: "/contact",
        element: <Contact/>,
      },
      {
        path: "/cart",
        element: <Cart/>,
      },
      {
        path: "/:id",
        element:<RestaurantMenu/>,
      },
      {
        path: "/payment",
        element: <Payment/>
      },
    ],
    errorElement:<Error/>
  }
]);

function App(){
  return (<div>
    <RouterProvider router={a} />,
  </div>)
}
export default App;