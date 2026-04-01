import React from 'react'

const Card = ({user}) => {
  return (
    <div className="border p-4 m-2">
      <h4>{user.name}</h4>
      <p>{user.email}</p>
    </div>
  )
}

export default Card
