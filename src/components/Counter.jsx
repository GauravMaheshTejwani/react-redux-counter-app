import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decreament, increament } from '../redux/slices/CounterSlice';

function Counter() {
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();
  return (
    <div className='mt-5 flex gap-x-3 flex-col justify-center items-center'>
        <button className='p-2 rounded-md border cursor-pointer' onClick={() => dispatch(increament())}>Increament</button>
        <br></br>
        <div>
            <p>Count : {count}</p>
        </div>
        <br></br>
        <button className='p-2 rounded-md border cursor-pointer' onClick={() => dispatch(decreament())}>Decreament</button>
    </div>
  )
}

export default Counter