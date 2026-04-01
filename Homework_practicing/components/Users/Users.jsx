import React, { use, useEffect } from 'react'
import Card from '../Card'

const Users = ({ data }) => {

    useEffect(()=>{
            console.log("Users data:", data)
    },[data])
  return (
    <div className="mt-10 h-[50vh] overflow-y-scroll">
      {data.map((user,index) => (
        <>
        <Card user ={user} />
        </> 
      ))}
    </div>
  )
}

export default Users
