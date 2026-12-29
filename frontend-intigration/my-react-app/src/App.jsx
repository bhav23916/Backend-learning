import axios from "axios";

function App() {
  async function getres(){
    // const res = await fetch("http://localhost:8000/")
    // let data = await res.json()
    // console.log(data);

    axios.get("http://localhost:8000/")
    .then((e)=>{
      console.log(e.data.name)
    })
    .catch((e)=>{
      console.log(e)
    })
  }




  return (
    <main>
      <h1>Backend data</h1>
      <button type="button" onClick={()=>getres()}>Receive JSON</button>
    </main>
  );
}

export default App;