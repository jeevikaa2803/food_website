import React from 'react'
import { useNavigate } from 'react-router-dom'
import bg from '../videos/bg.mp4'
import"../Home.css"
const Home = () => {
  const navigate = useNavigate()
  const handleLogin = () =>{
    alert ('login successfully')
    navigate ('/Menu')
  }
  return (
    <div className='container'>
      <video src={bg}autoPlay loop muted className='bg-video'/>
       <div className='overlay'>
        <img src="ff.jpg" alt="food" width={200} height={200} className='img-src'/>
        <h1 className='login-title '>WELCOME TO OUR FOODIE SPOT</h1>
        <button className='login-button' onClick={handleLogin}>LOGIN</button>
    
       </div>

    </div>
  )
}

export default Home
