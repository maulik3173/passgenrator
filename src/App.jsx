import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [password, setPassword] = useState("");
  const [numberallowed, setNumberallowed] = useState(false);
  const [charallowed, setCharallowed] = useState(false);

  const passwordref = useRef(null);

  const passwordgenrator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberallowed) {
      str += "0123456789";
    }
    if (charallowed) {
      str += "!@#$%^&*";
    }
    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numberallowed, charallowed]);

  const copypassword = useCallback(() => {
    if (passwordref.current) {
      passwordref.current.select();
      window.navigator.clipboard.writeText(password);
    }
  }, [password]);

  useEffect(() => {
    passwordgenrator();
  }, [length, numberallowed, charallowed, passwordgenrator]);

  return (
    <>
      <div className="flex items-center justify-center h-screen bg-gradient-to-r from-blue-500 to-purple-600">
        <div className="bg-white p-6 rounded-2xl shadow-xl w-96 text-center">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">🔑 Password Generator</h1>
          <div className="flex items-center justify-between bg-gray-100 p-3 rounded-lg border border-gray-300 shadow-sm">
            <input
              type="text"
              value={password}
              placeholder="password"
              className="w-full bg-transparent outline-none px-2 text-gray-700 font-semibold"
              readOnly
              ref={passwordref}
            />
            <button
              onClick={copypassword}
              className="text-blue-600 hover:text-blue-800 p-2 cursor-pointer"
            >
              Copy
            </button>
          </div>
          <div className="my-6">
            <input
              type="range"
              min="8"
              max="20"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <label className="block mt-2 text-gray-700 font-medium text-lg">
              Length: <span className="text-blue-600 font-bold">{length}</span>
            </label>
          </div>
          <div className="flex items-center justify-center gap-2 mb-4">
            <input
              type="checkbox"
              className="w-5 h-5"
              checked={numberallowed}
              id="numberInput"
              onChange={() => setNumberallowed((prev) => !prev)}
            />
            <label className="text-gray-700 font-medium">Include Number</label>
          </div>
          <div className="flex items-center justify-center gap-2 mb-4">
            <input
              type="checkbox"
              className="w-5 h-5"
              checked={charallowed}
              id="charInput"
              onChange={() => setCharallowed((prev) => !prev)}
            />
            <label className="text-gray-700 font-medium">Include Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
