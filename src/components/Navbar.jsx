import React from 'react';

const Navbar = () => {
    return (
        <div className='w-full py-5 px-15 bg-amber-500 flex justify-between sticky top-0'>
            <div>
                Weather app
            </div>
            <div className='flex flex-center gap-10 '>
                <div className='cursor-pointer'>Home</div>
                <div className='cursor-pointer'>About</div>
                <div className='cursor-pointer'>Conatact</div>
            </div>
            
        </div>
    );
}

export default Navbar;
