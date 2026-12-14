import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from "./component/pages/Home";
import Header from "./component/common/Header";
//import App from './App.jsx'

//createRoot(document.getElementById('root')).render(
 // <StrictMode>
 //   <App />
 // </StrictMode>,
//)
//let root=document.getElementById('root')
//createRoot(root).render(
  //<div>
   // <h1>welcome to react course</h1>
    //<p>welcome to prince world</p>
 // </div>
        
//)
let root=document.getElementById("root")
createRoot(root).render(
  <>
   <Header/>
  <Home/>
  
  </>
      
);

