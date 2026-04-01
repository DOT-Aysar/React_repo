import React, { useEffect, useState,  } from 'react'
import Details from '../Details/Details';
import axios from 'axios';
import Users from '../Users/Users';

const Body = () => {

    const[count , Setcount] = useState(0);
    const [name , setName] = useState(0);
    const [data , setData] = useState([]);

    const getName = (e)=>setName(e.target.value)
    const inc = ()=>{
        Setcount(count + 1)
    }
    const dec = ()=>{
        Setcount(count - 1)
    }
//useeffect callback, dependency array
    // useEffect(()=>{
    //     console.log("kdnkdnkn")

    // },[name])
/////////////////////////using <promis> and fetch
    // useEffect(()=>{
    //     fetch("https://jsonplaceholder.typicode.com/users")
    //     .then((result)=>result.json())
    //     .then((result)=>console.log(result))
    //     .catch((err)=>console.log(err))
    // },[])

    /////////////////////////using <async> and fetch
    // const fetching = async ()=>{
    //     try{
    //      const result = await fetch("https://jsonplaceholder.typicode.com/users")
    //      const data = await result.json()
    //     console.log(data)
    //     }
    //     catch(err){
    //             console.log(err)
    //     }
    
    // }
    // useEffect(()=>{
    //     fetching()
    // },[])
       
    ////////////////////using <promis> and axios
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then((result)=>setData(result.data))
        .catch((err)=>console.log(err))
    },[])

  return (
    <div className ="h-[100vh] bg-gray-900 text-white text-center text-2xl pt-4">
      <h3>count is : {count}</h3>
      <div className="flex justify-center gap-[2vw] mt-[20px]">
      <button onClick={inc} className='border p-[10px]' >Add</button>
      <button onClick={dec} className='border p-[10px]'>min</button>
      </div>
            <Details name ={name}/>

        <input onChange={(e)=>getName(e)} className='border p-2 m-5 ' type="text" placeholder='plz put your name ...' />
        
        <Users data={data} />
    </div>

  )
}

export default Body
