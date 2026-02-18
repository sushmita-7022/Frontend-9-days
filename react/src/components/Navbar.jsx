import React from 'react'

const Navbar = ({state,setState}) => {
  return (
    <div>
      <div className='main-header'>
        <div>
<img  className='img' src="https://w0.peakpx.com/wallpaper/418/554/HD-wallpaper-google-play-android-black-cool-diamonds-material-star-store.jpg" alt="" />
        </div>
        <div >
          <ul className='nav-info'  >
            <li className='hover'>Games</li>
            <li>Apps</li>
            <li> Books</li>
            <li > Children </li>
            <li><button onClick={()=>{setState(!state)}}>{state?"Login":"Logout"} </button></li>
          </ul>

        </div>

      </div>
      <div className=' search-bar'>
        🔍search 
         Apps&Gam...
      </div>
        
    </div>
  )
}



export default Navbar