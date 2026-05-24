import React, { useEffect, useState } from "react";
import "./App.css"
function App() {
  const[data,setData]=useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users").then((result) => {

      result.json().then((resp) => {
        //console.warn("result", resp)
        setData(resp);
      })
    })
  }, []
  )
  console.warn(data)
  return (
    <div className="App">
       <h1>GET API CALL </h1>
      <table border="2">
     
        <tr style={{fontSize:"bold"}}>
        <td>Id</td>
        <td>Name</td>
        <td>User-Name</td>
        <td>Email</td>
        
      </tr>
      {
       data.map((item)=>
      <tr>
        <td>{item.id}</td>
        <td>{item.name}</td>
        <td>{item.username}</td>
        <td>{item.email}</td>
      
  
      </tr>)
      }
      </table>
       
     
    </div>
  )
}
export default App