import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import { sha1 } from '../utils'




export const MyAuthContext=createContext()

const STORED_HASH = "f7c3bc1d808e04732adf679965ccc34ca7ae3441"

export const AuthContext = ({children}) => {
    const [hasAccess,setHasAccess] = useState(false)

    const verifyKey=async(key)=>{
        const hash = await sha1(key)
        const result = hash===STORED_HASH
        console.log(hash);
        console.log(STORED_HASH);
        
        
        if(result)setHasAccess(true)
            return result
    }
    const clearKey= ()=>{
        setHasAccess(false)
    }


  return (
    <MyAuthContext.Provider value={{hasAccess,verifyKey,clearKey}}>
        {children}
    </MyAuthContext.Provider>
  )
}