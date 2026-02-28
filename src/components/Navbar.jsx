import React from 'react'

const Navbar = () => {
  return (
    <div>
         <nav>
            <img src="https://res.cloudinary.com/dtq64blcb/image/upload/v1772229199/imgi_2_default_o6kpaj.png" alt="heart" />

            <div>
                <a href="/" className='Home'>Home</a>
                <a href="/">About</a>
                <a href="/">Academy</a>
                <a href="/">Get Involved</a>
                <a href="/">Community</a>
                <a href="/">Media</a>
            </div>

                <button>Join Us</button>
        </nav>

    </div>
  )
}

export default Navbar