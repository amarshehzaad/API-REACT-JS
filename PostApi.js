import { useState } from "react";
import "./App.css";
function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  function NewUser() {
    console.warn(name, email, mobile)
    let data = { name, email, mobile }
    fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-type": "application/json"
      },
      body: JSON.stringify(data)
    }).then((result) => {
      console.warn("result",result)
      result.json().then((resp) => {
        console.warn("resp", resp)
      })
    })
  }
  return (
    <div className="App">
      <h1>POST API </h1>
      <input type="text" value={name} name="name" onChange={(e) => setName(e.target.value)} /><td />
      <input type="text" value={email} name="email" onChange={(e) => setEmail(e.target.value)} /> <td />
      <input type="text" value={mobile} name="mobile" onChange={(e) => setMobile(e.target.value)} />
      <td />
      <button onClick={NewUser}>add New user </button>
    </div>
  )
}
export default App;