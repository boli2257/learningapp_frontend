import React from 'react'
import { useState } from 'react'
import { readTopics } from '../myBackend'
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { AccessKeyModal } from '../components/AccessKeyModal'
import { useContext } from 'react'
import { MyAuthContext } from '../Context/AuthContext'
import { Button } from '@mui/joy'

export const Topic = ({id}) => {
  const navigate = useNavigate()
  const [open,setOpen]=React.useState(false)
    const [topics,setTopics] = useState([])
    const [newTopic,setNewTopic] = useState("")
    const {hasAccess}=useContext(MyAuthContext)
    useEffect(()=>{
        readTopics(setTopics)
    },[])
    const handleAddTopic=()=>{
          if(hasAccess) navigate("/")
            else setOpen(true)
    }
    console.log(topics);
    
  return (
    <div> 
      <Button onClick={handleAddTopic} >Téma Hozzáadása</Button>
      {topics && topics.length>0 && topics.map(obj=><div key={obj.id} onClick={()=>navigate("/topics/"+obj.id)}>{obj.name}</div>)}
      <AccessKeyModal open={open} onClose={()=>setOpen(false)} onSuccess={()=>navigate('/addtopic')}/>
    </div>
  )
}