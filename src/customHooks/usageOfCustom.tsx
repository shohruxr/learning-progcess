import { useCustom } from "./useCustom";

export const UsageOfCustom = () => {
    const { count, increment, decrement, reset } = useCustom(10);

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}