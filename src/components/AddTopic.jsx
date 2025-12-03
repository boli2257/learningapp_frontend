import React from 'react'
import { useContext } from 'react'
import { useState } from 'react'
import { MyAuthContext } from '../Context/AuthContext'
import { Button } from '@mui/joy'
import { useNavigate } from 'react-router'

export const AddTopic = () => {
  const navigate = useNavigate()
  
  const [name,setName] = useState("")
  const {hasAccess,clearKey}=useContext(MyAuthContext)
  const handleLogout=()=>{
    clearKey()
    navigate('/topics')
  }
  return (
    <div>
      

      {hasAccess&&
      <Button onClick={handleLogout}>Button</Button>
      }
    </div>
  )
}