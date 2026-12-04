import { useState } from "react";

export const useCustom = (initialValue: number = 0) => {
    const [count, setCount] = useState(initialValue);
    const increment = () => setCount((prevCount) => prevCount + 1);
    const decrement = () => setCount((prevCount) => prevCount - 1);
    const reset = () => setCount(initialValue);

    return { count, increment, decrement, reset };  
}