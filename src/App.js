// import logo from './logo.svg';
import React, {useState} from 'react'; 
// import './App.css';
import Counter from './Counter';

function App() {
// const [counter, setCounter] = useState(0);

// const handleIncrement = (count) => {
//   setCounter((count) => count + 1);
// }

// const handleDecrement = (count) => {
//   setCounter((count) => count - 1);
// }

  return (
    <div className="App">
      {/* <h1>Counter App</h1>
      <p>count: {counter}</p>
      <div>
          <button onClick={handleIncrement}>Increment</button>
          <button onClick={handleDecrement}>Decrement</button>
      </div> */}

      <Counter />
    </div>
  );
}

export default App;
