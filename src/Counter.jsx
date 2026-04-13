import { use } from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment,decrement, getDoubleCounter } from "./assets/counterSlice";

export default function Counter() {
    const counter = useSelector((state) => state.counter);
    const dispatch = useDispatch();

    function handleIncrement() {
        dispatch(increment());
    }

    function handleDecrement() {
        dispatch(decrement());
    }

    const doubleCounter = useSelector(getDoubleCounter);
    const tripleCounter = useSelector((state) => state.counter * 3);

    return (
        <div>
            <h1>Counter: {counter}</h1>
            <h2>Double Counter: {doubleCounter}</h2>
            <h2>Triple Counter: {tripleCounter}</h2>
            <button onClick={handleIncrement}>Increment</button>
            <button onClick={() => dispatch(increment(5))}>Increment by 5</button>
            <button onClick={handleDecrement}>Decrement</button>
            <button onClick={() => dispatch(decrement(5))}>Decrement by 5</button> 
        </div>
    );
} 