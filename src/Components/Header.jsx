import React from 'react'

const Header = () => {
  return (
    <div className='w-full sticky top-0 p-2 z-50 bg-gradient-to-tr from-[#faf9f7] via-[#f5f3f0] to-[#ede9e5] '>
      <div className='max-w-7xl mx-auto flex justify-between items-center'>
        <div >
          <span className='text-2xl font-serif'>C L U T C H</span>
          <p className='text-xs flex items-center justify-center'> &quot;Style You Can Hold&quot;</p>
        </div>
        
        <div className='flex items-center justify-center gap-60'>
          <div>
            <ul className='flex items-center justify-center gap-20 font-serif text-lg'>
              <li> Homie </li>
              <li> Latest Detail</li>
              <li> Shop Now </li>
              <li> Contact </li>
            </ul>
          </div>
          <button className='px-4 py-2 bg-[#C9A86A] text-white rounded-md hover:bg-yellow-700 transition'>
            Sign In
          </button>
        </div>
    </div>
    </div>  
  )
}

export default Header