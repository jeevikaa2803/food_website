import React from 'react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
const Logout = () => {
    const navigate = useNavigate()
    useEffect (()=>{
        alert('logged out successfully')
        navigate('/')
    },[navigate])
  return (
    <div>
      
    </div>
  )
}

export default Logout
