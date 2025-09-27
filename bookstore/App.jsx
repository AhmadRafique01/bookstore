
import  { useState } from "react"
import Home from "./Home/Home";
import {BrowserRouter,Route,Routes} from "react-router-dom"
import Courses from "./components/Courses";
import Login from "./components/Login";
import SignUp from "./components/SignUp";



function App() {
const [model,setModel]=useState(false)

const modelHandle=(data)=>{
setModel(data);

}

  return (
   <>
  
<BrowserRouter>
{model&&<Login modelHandle={modelHandle}></Login>}
  <Routes>
    <Route path="/" element={<Home modelHandle={modelHandle}/>}/>
    <Route path="/courses" element={<Courses/>}/>
    <Route path="/signup" element={<SignUp/>}></Route>
  </Routes>


</BrowserRouter>

   </>
  );
}

export default App;
