import React, { useState } from 'react';
import './App.css';

function App() {
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState(null);
  const [operation, setOperation] = useState(null);
  const [output, setOutput] = useState('');
const handleClick = (btn) => {
  if (['+', '-', '*', '/'].includes(btn)) {
    handleOperationClick(btn);
  } else if (btn === '=') {
    calculateResult();
  } else if (btn === 'C') {
    clearAll();
  } else {
    handleNumberClick(btn);
  }
};
  const handleNumberClick = (num) => {
    setInput1(input1 + num);
  };

  const handleOperationClick = (op) => {
    if (input1 === '') return; 
    setInput2(parseFloat(input1));
    setOperation(op);
    setInput1('');
  };

  const calculateResult = () => {
    if (input2 === null ||operation === null || input1 === '') return;
    const secondNumber = parseFloat(input1);
    let out;
    switch (operation) {
      case '+': out = input2 + secondNumber; break;
      case '-': out =input2  - secondNumber; break;
      case '*': out = input2  * secondNumber; break;
      case '/':out = secondNumber !== 0 ? input2  / secondNumber : 'Error'; break;
      default: out = '';
    }
    setOutput(out);
    setInput1('');
    setInput2(null);
    setOperation(null);
  };

  const clearAll = () => {
    setInput1('');
    setInput2(null);
    setOperation(null);
    setOutput('');
  };

  return (
    <div className="calculator">
  <h1><u>Mini Calculator</u></h1>
  <div className="display">{input1 || output  ||'Enter number'}</div>

 <div className="buttons">
  <div className="row">
    <button onClick={() => handleClick('1')}>1</button>
    <button onClick={() => handleClick('2')}>2</button>
    <button onClick={() => handleClick('3')}>3</button>
    <button onClick={() => handleClick('C')}>C</button>
  </div>
  <div className="row">
    <button onClick={() => handleClick('4')}>4</button>
    <button onClick={() => handleClick('5')}>5</button>
    <button onClick={() => handleClick('6')}>6</button>
    <button onClick={() => handleClick('0')}>0</button>
  </div>
  <div className="row">
    <button onClick={() => handleClick('7')}>7</button>
    <button onClick={() => handleClick('8')}>8</button>
    <button onClick={() => handleClick('9')}>9</button>
    <button onClick={() => handleClick('=')}>=</button>
  </div>
  <div className="row">
    <button onClick={() => handleClick('+')}>+</button>
    <button onClick={() => handleClick('-')}>-</button>
    <button onClick={() => handleClick('*')}>X</button>
    <button onClick={() => handleClick('/')}>÷</button>
  </div>
</div>
</div>
  );
}

export default App;