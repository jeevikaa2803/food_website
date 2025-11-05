import {Routes, Route} from 'react-router-dom'
import Home from './components/Home'
import Menu from './components/Menu'
import Cart from './Cart'
import Logout from './Logout'
import { useState } from 'react'


const App = () => {
  const [cartItems, seCartItems] = useState([])
  const addToCart = (item) =>{
    seCartItems ((prevItems) => [...prevItems, item])
  }

  return (
   <>
    <Routes>
      <Route path='/' element = {<Home />} />
       <Route path='/Menu' element = {<Menu addToCart={addToCart}/>} />
        <Route path='/Cart' element = {<Cart cartItems={cartItems} />} />
         <Route path='/Logout' element = {<Logout />} />
    </Routes>
   </>
  )
}

export default App

