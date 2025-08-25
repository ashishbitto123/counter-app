import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrementCounter, incrementByAmount, incrementCounter, reset } from '../redux/CounterSlice'

function Counter() {

    const [amount, setAmount] = useState(0)
    const count = useSelector((state)=>state.counter.count)
    const dispatch = useDispatch()

    const handleSubmitbutton=()=>{
      if (amount) {
      dispatch(incrementByAmount(+amount))
    }
    else{
      alert("Error")
    }
    }
    

  return (
    <div>
     <div className="row  w-full h-full p-50 bg-sky-100">
                    <p className='text-center text-6xl text-red-400'>Counter App</p>
                    <p className='text-center text-6xl mt-4 text-sky-500'>{count}</p>
                    <div className='flex items-center justify-evenly mt-5'>
                        <button className='bg-red-400 rounded-full shadow-2xl px-3 py-2  text-sky-100' onClick={()=>dispatch(incrementCounter())}>Increment</button>
                         <button className='bg-red-400 rounded-full shadow-2xl px-3 py-2  text-sky-100' onClick={()=>dispatch(decrementCounter())}>Decrement</button>
                          <button className='bg-red-400 rounded-full shadow-2xl px-3 py-2  text-sky-100' onClick={()=>dispatch(reset())}>Reset</button>
                    </div>
                    <div className='flex mt-20 ms-100'>
                            <input type="text" placeholder='Enter amount' className='form-control me-3' onChange={e=>setAmount(e.target.value)} />
                            <button className='bg-red-400 rounded-full shadow-2xl px-3 py-2  text-sky-100' onClick={handleSubmitbutton}>Check</button>
                    </div>
        </div>
    </div>
  )
}

export default Counter