import './App.css'
import Counter from "./assets/components/Counter.tsx";

function App() {
    return (
        <div className={'app'}>
            <h1>Counter</h1>
            <Counter initialValue={0} step={1} min={-Infinity} max={Infinity}/>
        </div>
    )
}

export default App
