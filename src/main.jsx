import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './app'
// import Navbar from "./navBar"
// import Body from './body'
// import Footer from './footer'
 

// // jsx - elements
// let b=<div>Bye</div>
// console.log(b)

// let x=<div>Welcome!...</div>;
// let y=<div>Hello everyone!</div>
// let a=<div>Hii {y} {x} {b}</div>
// console.log(a)

// // components
// function Xyz()
// {
//     return (<div>Welcomee</div>)
// }

// function Abc()
// {
//     let i=" Amudha";
//     return (<div>
//         <div>Hellooooo{i}</div>
//         <Xyz/>
//     </div>)
// }

createRoot(document.getElementById('root')).render(<App/>)// render accepts only one argument-COMPONENT NAME NOT FILE NAMEE


