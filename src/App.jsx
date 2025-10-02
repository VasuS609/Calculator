import React, { useState } from 'react';

const App = () => {
  const [input, setInput] = useState('');
  const [previousValue, setPreviousValue] = useState('');

  const handleClick = (value) => {
    if (value === '=') {
      try {
        const result = eval(input).toString();
        setPreviousValue(input + ' =');
        setInput(result);
      } catch {
        setInput("Error");
        setPreviousValue('');
      }
    } else {
      setInput((prev) => prev + value);
      setPreviousValue('');
    }
  };

  const handleClear = () => {
    setInput('');
    setPreviousValue('');
  };

  const handleBackspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Calculator Container */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl shadow-2xl p-6 border border-gray-700">
          
          {/* Display */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 mb-6 shadow-inner border border-gray-700">
            {previousValue && (
              <div className="text-gray-500 text-sm font-mono mb-2 h-6 overflow-hidden text-ellipsis whitespace-nowrap">
                {previousValue}
              </div>
            )}
            <input 
              type="text" 
              value={input || '0'} 
              readOnly 
              className="w-full bg-transparent text-right text-4xl font-light text-white font-mono outline-none"
            />
          </div>

          {/* Button Grid */}
          <div className="grid grid-cols-4 gap-3">
            
            {/* Clear Button */}
            <button
              onClick={handleClear}
              className="col-span-2 p-4 bg-gradient-to-br from-red-500 to-red-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-red-500/50 hover:scale-105 active:scale-95 transition-all duration-200"
            >
              Clear
            </button>

            {/* Backspace Button */}
            <button
              onClick={handleBackspace}
              className="p-4 bg-gradient-to-br from-gray-700 to-gray-600 text-white text-xl rounded-xl shadow-lg hover:shadow-gray-500/50 hover:scale-105 active:scale-95 transition-all duration-200"
            >
              ⌫
            </button>

            {/* Division */}
            <button
              onClick={() => handleClick('/')}
              className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 text-white text-2xl rounded-xl shadow-lg hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-200"
            >
              ÷
            </button>


            <button onClick={() => handleClick('7')} className="p-4 text-xl font-semibold bg-gradient-to-br from-gray-700 to-gray-800 text-white rounded-xl shadow-lg hover:shadow-gray-500/30 hover:scale-105 active:scale-95 transition-all duration-200">7</button>
            <button onClick={() => handleClick('8')} className="p-4 text-xl font-semibold bg-gradient-to-br from-gray-700 to-gray-800 text-white rounded-xl shadow-lg hover:shadow-gray-500/30 hover:scale-105 active:scale-95 transition-all duration-200">8</button>
            <button onClick={() => handleClick('9')} className="p-4 text-xl font-semibold bg-gradient-to-br from-gray-700 to-gray-800 text-white rounded-xl shadow-lg hover:shadow-gray-500/30 hover:scale-105 active:scale-95 transition-all duration-200">9</button>
            <button onClick={() => handleClick('*')} className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 text-white text-2xl rounded-xl shadow-lg hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-200">×</button>

            {/* Row 2: 4, 5, 6, − */}
            <button onClick={() => handleClick('4')} className="p-4 text-xl font-semibold bg-gradient-to-br from-gray-700 to-gray-800 text-white rounded-xl shadow-lg hover:shadow-gray-500/30 hover:scale-105 active:scale-95 transition-all duration-200">4</button>
            <button onClick={() => handleClick('5')} className="p-4 text-xl font-semibold bg-gradient-to-br from-gray-700 to-gray-800 text-white rounded-xl shadow-lg hover:shadow-gray-500/30 hover:scale-105 active:scale-95 transition-all duration-200">5</button>
            <button onClick={() => handleClick('6')} className="p-4 text-xl font-semibold bg-gradient-to-br from-gray-700 to-gray-800 text-white rounded-xl shadow-lg hover:shadow-gray-500/30 hover:scale-105 active:scale-95 transition-all duration-200">6</button>
            <button onClick={() => handleClick('-')} className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 text-white text-2xl rounded-xl shadow-lg hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-200">−</button>

            {/* Row 3: 1, 2, 3, + */}
            <button onClick={() => handleClick('1')} className="p-4 text-xl font-semibold bg-gradient-to-br from-gray-700 to-gray-800 text-white rounded-xl shadow-lg hover:shadow-gray-500/30 hover:scale-105 active:scale-95 transition-all duration-200">1</button>
            <button onClick={() => handleClick('2')} className="p-4 text-xl font-semibold bg-gradient-to-br from-gray-700 to-gray-800 text-white rounded-xl shadow-lg hover:shadow-gray-500/30 hover:scale-105 active:scale-95 transition-all duration-200">2</button>
            <button onClick={() => handleClick('3')} className="p-4 text-xl font-semibold bg-gradient-to-br from-gray-700 to-gray-800 text-white rounded-xl shadow-lg hover:shadow-gray-500/30 hover:scale-105 active:scale-95 transition-all duration-200">3</button>
            <button onClick={() => handleClick('+')} className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 text-white text-2xl rounded-xl shadow-lg hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-200">+</button>

            {/* Row 4: 0 (spans 2), ., = */}
            <button onClick={() => handleClick('0')} className="col-span-2 p-4 text-xl font-semibold bg-gradient-to-br from-gray-700 to-gray-800 text-white rounded-xl shadow-lg hover:shadow-gray-500/30 hover:scale-105 active:scale-95 transition-all duration-200">0</button>
            <button onClick={() => handleClick('.')} className="p-4 text-xl font-semibold bg-gradient-to-br from-gray-700 to-gray-800 text-white rounded-xl shadow-lg hover:shadow-gray-500/30 hover:scale-105 active:scale-95 transition-all duration-200">.</button>
            <button onClick={() => handleClick('=')} className="p-4 bg-gradient-to-br from-blue-500 to-cyan-500 text-white text-xl font-bold rounded-xl shadow-lg hover:shadow-blue-500/50 hover:scale-105 active:scale-95 transition-all duration-200">=</button>
          </div>
        </div>

      
      </div>
    </div>
  );
};

export default App;