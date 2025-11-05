import React from 'react'
import{Link} from 'react-router-dom'
import food11 from '../food11.jpg'
import food2 from '../food2.jpg'
import food3 from '../food3.jpg'
import food4 from '../food4.jpg'
import food5 from '../food5.jpg'
import food6 from '../food6.jpg'
import food7 from '../food7.jpg'
import food8 from '../food8.jpg'
import food9 from '../food9.jpg'
import food10 from '../food10.jpg'
import '../Menu.css'
const Menu = ({addToCart}) => {
  const items = [
    {id: 1, name: 'Masala Dosa', price: 80, image: food11},
     {id: 2, name: 'Sushi', price: 250, image: food2},
       {id: 3, name: 'Veg Roll', price: 150, image: food3},
         {id: 4, name: 'Pizza', price: 200, image: food4},
           {id: 5, name: 'Samosa', price: 30, image: food5},
             {id: 6, name: 'Panner Pakkoda', price: 80, image: food6},
               {id: 7, name: 'Chinese Noodles', price: 120, image: food7},
                 {id: 8, name: 'Panni Poori', price: 50, image: food8},
                   {id: 9, name: 'Momos', price: 130, image: food9},
                     {id: 10, name: 'burger', price: 220, image: food10},
                    
  ]
  return (
    <div className='menu'>
      <h2>OUR MENU</h2>
      <div className='nav-buttons'>
        <Link to = "/cart" className='main-btn'>cart</Link><br /><br /><br />
        <Link to= "/logout" className='main'> logout</Link>
        </div>
        <div className='items'>
          {items.map((item)=>(
            <div className='card' key={item.id}>
              <img src={item.image} alt={item.name} className='img-an'></img>
        <h3>{item.name}</h3>
        <p>₹{item.price}</p>
        <button  className='add-btn' onClick={()=> addToCart(item)}>Add to cart</button>
      </div>
          ))}
      </div>
    </div>
  )
}

export default Menu;

