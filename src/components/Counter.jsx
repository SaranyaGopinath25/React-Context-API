import React, { useContext } from 'react'
import CounterContext from '../contexts/CounterContext';

const Counter = () => {
    const {count, increment} = useContext(CounterContext);
  return (
    <div>
        <h1>My Count is {count}</h1>
        <button onClick={increment}>Increment</button>

    </div>
  )
}
export default Counter;
