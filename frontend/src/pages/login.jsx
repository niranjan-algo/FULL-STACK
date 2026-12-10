import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import API from "../components/api";
import {jwtDecode} from "jwt-decode";
function Login(){
    const navigate=useNavigate();
    const location=useLocation();
    const registerdata = location.state;
 //const[email,setEmail]=useState("")
    //const[pass,setPass]=useState("")
    const [logindata, setLogindata] = useState({email: "",password: ""});
    function handlechange(e){
         setLogindata({...logindata,[e.target.name]:e.target.value})
}

const handleSubmit = async (e) => {
        e.preventDefault();
    try{
      const response = await API.post("/api/auth/login", logindata)
      if(response.data.success === true){
        localStorage.setItem("token",response.data.user.token)
        const decode=jwtDecode(response.data.user.token)
        console.log(decode)
        if(decode.role==="admin"){
        alert("login success");
        navigate("/admin/admindashboard", {state: response.data.user})
      }
      else{
        alert("login Success")
        navigate("/dashboard",{state:response.data.user})
      }
      console.log("Login response:",response.data);
    }
    } catch(error){
      console.log(error.response.data);
    }
}

    return(
        <div className="min-h-screen flex items-center justify-center bg-taupe-300 p-4">
{/*
    <div>
        <label>Email </label>
        <input placeholder="Enter email" required type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <label>Password </label>
        <input placeholder="Enter Password" required type="password" value={pass} onChange={(e)=>setPass(e.target.value)} />
        <button onClick={()=>console.log(email,pass)}>Submit</button>
    </div>
    <form onSubmit={print}>
        <label>Email </label>
        <input placeholder="Enter email" required type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <label>Password </label>
        <input placeholder="Enter Password" required type="password" value={pass} onChange={(e)=>setPass(e.target.value)} />
        <button type="submit">Submit</button>
    </form>
    */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 ">
        <label htmlFor="useremail" className="block text-gray-700 font-medium mb-1">Email </label>
        <input id="useremail" placeholder="Enter your email" required type="email" name="email" onChange={handlechange} className="w-full border border-blue-300 rounded-2xl p-2"/>
        <label htmlFor="Password" className="block text-gray-700 font-medium mb-1">Password </label>
        <input id="Password"placeholder="Enter Password" required type="password" name="password" onChange={handlechange} className="w-full border border-blue-300 rounded-2xl p-2"/>
        <button type="submit" className="text-xl text-black w-full mt-5  text-blue-500 rounded-md md-2 ">Submit</button>
          <p className="text-center text-sm">New User
                    <Link to="/" className="text-blue-700 underline">Register</Link>
           </p>
    </form>
    </div>
    );
}
export default Login;