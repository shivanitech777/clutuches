import Image from 'next/image'
import React from 'react'

const More = () => {
  return (
    <div className="max-w-7xl mx-auto ">
        <h1>
            Latest Collection
        </h1>
        <div className="grid gap-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="">
                    <h1> 
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Minima, velit.
                    </h1>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores quis iure ad consequatur, sint soluta ea non magnam adipisci impedit voluptatibus quibusdam quisquam aliquid molestiae atque temporibus beatae omnis dolore?
                    </p>
                </div>
                <Image src="/unnamed (3).jpg"   alt="black clutch" width={500} height={500} className='rounded-lg'/>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Image src="/unnamed (5).jpg" alt="black clutch" width={500} height={500} className='rounded-lg'/>
                <div className="">
                    <h1> 
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Minima, velit.
                    </h1>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores quis iure ad consequatur, sint soluta ea non magnam adipisci impedit voluptatibus quibusdam quisquam aliquid molestiae atque temporibus beatae omnis dolore?
                    </p>
                </div>
                
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="">
                    <h1> 
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Minima, velit.
                    </h1>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores quis iure ad consequatur, sint soluta ea non magnam adipisci impedit voluptatibus quibusdam quisquam aliquid molestiae atque temporibus beatae omnis dolore?
                    </p>
                </div>
                <Image src="/unnamed (1).jpg" alt="black clutch" width={500} height={500} className='rounded-lg'/>
            </div>
        </div>
    </div>
  )
}

export default More