import logo from './logo.svg';
import './App.css';
import Greet from './components/Greet';
import Counter from './components/Counter';
import FunctionClick from './components/FunctionClick';

function App() {
  return (
    <div className="App">
      {/* <Greet name="Alice">
        <p>This is Alice</p>
      </Greet>
      <Greet name="Bob">
        <button>Action</button>
      </Greet>
      <Greet name="Carol"/> */}

      {/* <Counter /> */}
      <FunctionClick />
    </div>
  );
}

export default App;
