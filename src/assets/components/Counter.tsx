import {useEffect, useState} from "react";

export default function Counter(
    {
        initialValue = 0,
        step = 1,
        min = -Infinity,
        max = Infinity} :
    {
        initialValue?: number,
        step?: number,
        min?: number,
        max?: number
    }
) {
    const [count, setCount] = useState(() => {
        const stored = localStorage.getItem('counter.value');
        return stored !== null ? Number(stored) : initialValue;
    })

    useEffect(() => {
        localStorage.setItem('counter.value', String(count));
    }, [count]);

    const increment = () => setCount(c => Math.min(c + step, max));
    const decrement = () => setCount(c => Math.max(c - step, min))
    const reset = () => setCount(initialValue)

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowUp') increment()
            if (e.key === 'ArrowDown') decrement()
            if (e.key.toLowerCase() === 'r') reset()
        };
        window.addEventListener('keydown', onKey)

        return () => window.removeEventListener('keydown', onKey)
    }, [initialValue, step, min, max]);

    return (
        <div className={'counter'} role={'group'} aria-label={'counter'}>
            <div className={'value'} aria-live={'polite'}>{count}</div>
            <div className={'controls'}>
                <button onClick={decrement} aria-label={'decrement'}>-</button>
                <button onClick={reset} aria-label={'reset'}>reset</button>
                <button onClick={increment} aria-label={'increment'}>+</button>
            </div>
        </div>
    )
}