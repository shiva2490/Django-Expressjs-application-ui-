import { useCallback, useState } from 'react'
import './App.css'
import Hello from './Hello'
import { useEffect } from 'react'
import axios from 'axios';

function App() {
  const [count, setCount] = useState(0)
  const [data, setData] = useState([]);
  console.log("App component rendered")
  useEffect (() => {
    async function fetchData(){
      try{
      const res = await(axios.get("http://localhost:5000/api/contacts/"));
     setData(res.data);
      }
      catch(error){
        console.error("Failed to fetch data:", error);
      }
    }
fetchData()
},[])
  console.log(data)

  const countFunction = useCallback(()=> {
    setCount(count+1);
  },[count])

  return (
    <>
    <Hello count={count}/>
    <h2>Conter: {count}</h2>
    <button onClick={countFunction}>Increament</button>
    </>
  )
}

export default App
