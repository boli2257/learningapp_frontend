import React from 'react'
import { useNavigate, useParams } from 'react-router'

export const Card = ({}) => {
const navigate = useNavigate()
const {id} = useParams()
  return (
    <div>
      
      <button onClick={()=>navigate("/addnew/"+id)}>AddNew card</button>
    </div>
  )
}