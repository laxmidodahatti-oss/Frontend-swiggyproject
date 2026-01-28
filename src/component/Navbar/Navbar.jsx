import React from 'react'
import './navbar.css'

const Navbar = () => {
  return (
    <div className='swiggy_navbar'>
      
       < div>
             <img className="logo-style"src="https://cdn.bitrefill.com/content/cn/b_rgb%3AFE5005%2Cc_pad%2Ch_600%2Cw_1200/v1724690242/2024_logos/swiggy-svg.webp" alt=""/>
        </div>
        <div className='search'>
          <button >Search for items ,restaurant or more</button>
        </div>
       <div className='pooja '>
         
            <h4>Swiggy Corporate</h4>
            
            <h4>partner with us</h4>
                <br />

            
               <button className='get'>Get the App</button>
              <br />
                <button className='sign'>Sign in</button>
          
        
            
       </div>
      


        
      
      
    </div>
  )
}

export default Navbar
