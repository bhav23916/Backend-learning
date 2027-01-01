import { useState } from "react";
import axios from "axios";
function App() {
  const [username, setUsername] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");

  async function getres() {
    // axios.get("http://localhost:8000")
    // .then((response)=>{
    //   console.log(response.data);
    // })
    // .catch((e)=>{
    //   console.log(e)
    // })
    axios.post("http://localhost:8000",{
      username,
      city,
      age,
    }).then((e)=>{
      console.log({success:true})
    })
  }

  return (
    <div>
      <input type="text" placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)} />
      <input type="text" placeholder="age" value={age}onChange={(e) => setAge(e.target.value)} />
      <input type="text" placeholder="city" value={city} onChange={(e) => setCity(e.target.value)} />
      <button onClick={()=>getres()}>send</button>
    </div>
  );
}

export default App;