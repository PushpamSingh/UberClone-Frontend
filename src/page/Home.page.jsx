import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const Homepage = () => {
  return (
    <div> 
      <div className="h-screen bg-[url('/trafic.jpg')] bg-cover bg-center flex flex-col justify-between pt-5">
        <h1 className='ml-8 text-3xl text-white'>Ride</h1>
        <div className='bg-white text-black flex flex-col pb-2'>
            <h1 className='text-2xl mx-4 p-2 mb-4'>Get Started With Ride</h1>
            <button className='text-2xl bg-black text-white w-[90%] p-2 cursor-pointer mx-auto flex items-center justify-center gap-3'>

                <Link to='/login' >Continue</Link>
                <span className='mt-2'><ArrowRight/></span>
            </button>
        </div>
      </div>
    </div>
  )
}

export default Homepage
