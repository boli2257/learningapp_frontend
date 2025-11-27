import React from 'react'
import { useState } from 'react'
import { addTopic, readTopics } from '../myBackend'
import { useEffect } from 'react'

export const Topic = () => {
    const [topics,setTopics] = useState([])
    const [newTopic,setNewTopic] = useState("")
    useEffect(()=>{
        readTopics(setTopics)
    },[])
    const handleAddTopic=()=>{
        console.log(newTopic);
        if(!newTopic) return
        addTopic(newTopic)
    }
    console.log(topics);
    
  return (
    <div>
      {topics && topics.length>0 && topics.map(obj=><div>{obj.name}</div>)}
      
      <input type="text" value={newTopic} onChange={(e)=>setNewTopic(e.target.value)}/>
      <button onClick={handleAddTopic}>Új témakör létrehozása!</button>
    </div>
  )
}