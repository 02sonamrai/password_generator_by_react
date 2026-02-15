import { useCallback, useState, useEffect,useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [includeNumber, setIncludeNumber] = useState(false);
  const [includeSymbol, setIncludeSymbol] = useState(false);
  const [secureKey, setSecureKey] = useState("");

  const inputRef = useRef(null);

  let generatePassword = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (includeNumber) str += "0123456789";
    if (includeSymbol) str += "!@#$%^&*";

    let genpass = "";
    for (let i = 0; i < length; i++) {
      let randomIndex = Math.floor(Math.random() * str.length);
      genpass += str[randomIndex];
    }
    setSecureKey(genpass);
  }, [length, includeNumber, includeSymbol]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const handleCopy = useCallback(() => {
    inputRef.current.select();
    navigator.clipboard.writeText(secureKey);
    alert("password copied!");
  }, [secureKey]);

  return (
    <div className="flex justify-center items-center mt-50 text-white px-10 py-8">
      <div className=" bg-gray-900 rounded-1xl min-h-70 min-w-80 rounded-2xl border-2 border-sky-500 transition-transform duration-300 ease-in-out  hover:-translate-y-1 hover:scale-110">
        <h1 className="font-bold text-center text-2xl mt-5 px-3 py-3">
          Password Generator
        </h1>
        <input
          type="text"
          className="h-8 w-70 bg-gray-200 px-2 py-2 ml-3 rounded-2xl text-black"
          value={secureKey}
          readOnly
          ref={inputRef}
        />
        <button
          className="px-5 py-1  bg-blue-800 rounded-2xl ml-2 mr-4 hover:cursor-pointer hover:bg-blue-600 "
          onClick={handleCopy}
        >
          copy
        </button>
        <br />
        <p className="mt-3 ml-3">Length:{length}</p>
        <br />
        <input
          type="range"
          className="min-w-90 ml-3"
          min={0}
          max={50}
          value={length}
          onChange={(e) => setLength(e.target.value)}
        />
        <br />
        <input
          type="checkbox"
          className="ml-3"
          checked={includeNumber}
          onChange={() => setIncludeNumber((pre) => !pre)}
        />{" "}
        Include Number
        <br />
        <input
          type="checkbox"
          className="ml-3"
          checked={includeSymbol}
          onChange={() => setIncludeSymbol((pre) => !pre)}
        />{" "}
        Include Symbols
      </div>
    </div>
  );
}

export default App;
