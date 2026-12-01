import { useEffect } from "react";
import API from "../../components/api";
import { useState } from "react";

function Admindashboard() {
    const [userdata,setUserdata]=useState([])
useEffect( ()=>{
    const getUser = async ()=>{
    try{
        const response = await API.get("/api/user/getUser")
        if(response.data.success === true){
            setUserdata(response.data.data)
        }
        else{
            console.log(response.data.message)
        }
    }
    catch(error){
        console.log(error.response.data)
    }
}
getUser();
},[])
    return (
        <div className="text-center">
        <h1>Admin Dashboard</h1>
        <table className="mx-auto">
            <thead>
                <tr>
                <th>S.no</th>
                <th>User id</th>
                <th>Name</th>
                <th>email</th>
                <th>age</th>
                </tr>
            </thead>
            <tbody>
              {userdata.map((user,index)=>(
                <tr key={user._id}>
                        <td>{index+1}</td>
                        <td>{user._id}</td>
                         <td>{user.name}</td>
                         <td>{user.email}</td>
                         <td>{user.age}</td>
                </tr>
              ))}
            </tbody>
        </table>
        </div>
    );
}

export default Admindashboard;