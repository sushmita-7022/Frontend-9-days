import React from 'react'

const Body = ({ body,img}) => {
  return (
        <div> 
      
      <div className='body1'>
        
        <div>
          <img className='ludoimg' src={img}alt="" />
        </div>
        <div className='textstyle'>
          <p>{body}</p>
          
          
          <p> 4.0⭐ </p> <button className='inbutton'>Install</button>
          
        </div>

      </div>

      
       </div>
  )
}

export default Body