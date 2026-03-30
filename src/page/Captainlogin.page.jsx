import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Captainloginpage = () => {
    const navigate=useNavigate()
  return (
     <div className='h-screen flex flex-col gap-4 pt-5 justify-between pb-5'>
        
        <form className='p-3 flex flex-col gap-3'>
        <h1 className='text-3xl text-black'>Ride</h1>
            <div className='flex flex-col gap-2'>
                <h2 className='text-2xl font-semibold'>What's your email</h2>
                <input 
                type="text" 
                required
                className='p-2 border-2 outline-blue-500 rounded-xs'
                placeholder='email@example.com'
                />
            </div>
            <div className='flex flex-col gap-2'>
                <h2 className='text-2xl font-semibold'>Enter Password</h2>
                <input 
                type="password" 
                required
                 className='p-2 border-2 outline-blue-500 rounded-xs'
                placeholder='********'
                autoComplete='true'
                />
            </div>
            <button className='bg-black text-white font-semibold p-2 cursor-pointer rounded-xs'>Submit</button>
              <p className='w-full text-center'>Want to drive with us?  <Link to='/captain-signup' className='text-blue-600 cursor-pointer'>Sign up as a captain</Link></p>
        </form>
        <div className='flex flex-col px-3 gap-3 justify-center items-center'>
          
              <button onClick={()=>navigate("/login")} className='bg-orange-400 text-white font-semibold p-2 cursor-pointer rounded-xs w-full'>Sign In as User</button>
        </div>
    </div>
  )
}

export default Captainloginpage
