import React from 'react'
import Body from './components/Body'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import UncontrolledExample from  "./components/Scroll"
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './components/Login'
import {useState} from 'react'

  



const App = () => {
  const[state,setState]=useState(true);
  
  return (
    <div>
      <Navbar state={state}
      setState={setState} />
      {state?<Login/>: <div>
  
      
      <UncontrolledExample />
      <div style={{justifyContent:"center", display:"flex", flexWrap:"wrap ",gap:"47px"}}> 
      <Body body="Ludo Game " img="https://play-lh.googleusercontent.com/NZ-ZckbMto3RljVP6cVN7wlIyKXXASdjFolBlxvDI3GXeJvGWzU5bEp-QEY3ABLeZOnv=w2560-h1440-rw" />
       <Body body="Talking Tom Gold" img="https://play-lh.googleusercontent.com/vjqmQwlmcuZ_sCZwUZe5dgkVjNifxY5ayUU-BSJ4khd88uZx8r89lLbdM7tnLC5wYQ=w240-h480-rw" />
       <Body body="Asphalt-car" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl3vr3-jj4H9J3doq12mMbZJHD-KuqNxSrIQ&s" />
       <Body body="Brain-Out3" img="https://play-lh.googleusercontent.com/A-docj5YWMhtIsOuk4tORUkAfU68hK4W9GHcKIX9eAAXAKwMWOsFgxGJ1y45xnopE-mJ=w240-h480-rw" />
       <Body body="Block-Blast" img="https://play-lh.googleusercontent.com/R0qgNDYYHbRhw6JFsdEbDMqONplEvJx0m0W9wzYVvY3eNF1c2rfBWYjQxW0sLEzFe1E=w240-h480-rw" />
       <Body body="Find The Difference" img="https://play-lh.googleusercontent.com/5CGOmGoQNugmx66wO2w1AsOjWmv4P6JxjS9y7Aq7u25-5qCgZHseT7hOS0G-w2rHvSZe=w240-h480-rw" />
       <Body body="Chess-Offline Bord" img="https://play-lh.googleusercontent.com/a8hIfAQ6lyF5dDyyKO31T6AymUKvVzPC6KxnYxkHLma6mF2YHAWEYILEWkDGGD-1dQ=w240-h480-rw" />
       <Body body="Hill-Climbing" img="https://store-images.s-microsoft.com/image/apps.27192.9007199266379485.c1ef97c5-cf2f-4dbd-840d-c4c975f1b009.4c147b04-721a-4ac1-b7e9-151ad255f3f3" />
       <Body body="Robbery-Bob2" img="https://upload.wikimedia.org/wikipedia/en/thumb/8/8f/Cover_art_of_Robbery_Bob%2C_2012%2C_Level_Eight.webp/217px-Cover_art_of_Robbery_Bob%2C_2012%2C_Level_Eight.webp.png" />
      <Body body="Stupid-Zombie" img="https://play-lh.googleusercontent.com/4Yeh7xWLbJEySsiu8rwQtjkSEIdvhJD8D9x4OHEln-CgeoazfI_TLNpBceeeA1qdMwk=w240-h480-rw" />
      
        </div>
        
            </div>
}

<Footer/>
    </div>
  )
}

export default App