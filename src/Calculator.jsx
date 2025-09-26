
import React, { useState, useCallback, useMemo } from 'react';
import './Calculator.css';

const CalcButton = React.memo(({ onClick, children }) => {
  return <button onClick={onClick}>{children}</button>;
});

const Calculator = () => {
  const [display, setDisplay] = useState('');

  const delete1 = useCallback(() => {
    setDisplay(prev => prev.slice(0, prev.length - 1));
  }, []);

  const reset = useCallback(() => {
    setDisplay('');
  }, []);

  const handleClick = useCallback((value) => {
    if (value === '=') {
      try {
        const result = eval(display); 
        setDisplay(String(result));
      } catch (err) {
        setDisplay('Error');
      }
    } else {
      setDisplay(prev => prev + value);
    }
  }, [display]);

  const preview = useMemo(() => {
    try {
      return display ? eval(display) : '';
    } catch {
      return '';
    }
  }, [display]);

  return (
    <>
      <h1 id="main">Calculator</h1>
      <div id="outerbody">
        <input id="screen" value={display} placeholder="0" input />
       
        <input id='screen' value={preview} placeholder="0" readOnly />

        <div className="key-row">
          <CalcButton onClick={reset}>AC</CalcButton>
          <CalcButton onClick={() => handleClick('%')}>%</CalcButton>
          <CalcButton onClick={delete1}>⌫</CalcButton>
          <CalcButton onClick={() => handleClick('/')}>/</CalcButton>
        </div>
        <div className="key-row">
          <CalcButton onClick={() => handleClick('7')}>7</CalcButton>
          <CalcButton onClick={() => handleClick('8')}>8</CalcButton>
          <CalcButton onClick={() => handleClick('9')}>9</CalcButton>
          <CalcButton onClick={() => handleClick('*')}>*</CalcButton>
        </div>
        <div className="key-row">
          <CalcButton onClick={() => handleClick('4')}>4</CalcButton>
          <CalcButton onClick={() => handleClick('5')}>5</CalcButton>
          <CalcButton onClick={() => handleClick('6')}>6</CalcButton>
          <CalcButton onClick={() => handleClick('-')}>-</CalcButton>
        </div>
        <div className="key-row">
          <CalcButton onClick={() => handleClick('1')}>1</CalcButton>
          <CalcButton onClick={() => handleClick('2')}>2</CalcButton>
          <CalcButton onClick={() => handleClick('3')}>3</CalcButton>
          <CalcButton onClick={() => handleClick('+')}>+</CalcButton>
        </div>
        <div className="key-row">
          <CalcButton onClick={() => handleClick('00')}>00</CalcButton>
          <CalcButton onClick={() => handleClick('0')}>0</CalcButton>
          <CalcButton onClick={() => handleClick('.')}>.</CalcButton>
          <CalcButton onClick={() => handleClick('=')}>=</CalcButton>
        </div>
      </div>
    </>
  );
};

export default Calculator;
