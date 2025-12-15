import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import "./Components/DescribeComponent";
import { DescribeComponent } from './Components/DescribeComponent';

function App() {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [score, setScore] = useState('');
  const [type, setType] = useState('');
  const [img, setImg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // values are passed to DescribeComponent via props below
  };

  return (
    <div className="App">
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Name: <input value={name} onChange={(e) => setName(e.target.value)} />
          </label>
        </div>
        <div>
          <label>
            Address: <input value={address} onChange={(e) => setAddress(e.target.value)} />
          </label>
        </div>
        <div>
          <label>
            Score: <input value={score} onChange={(e) => setScore(e.target.value)} />
          </label>
        </div>
        <div>
          <label>
            Type: <input value={type} onChange={(e) => setType(e.target.value)} />
          </label>
        </div>
        <div>
          <label>
            Image URL: <input value={img} onChange={(e) => setImg(e.target.value)} />
          </label>
        </div>
        <button type="submit">Apply</button>
      </form>

      {/* Pass the user-entered values to DescribeComponent as props. */}
      <DescribeComponent name={name} address={address} score={score} type={type} img={img} />
    </div>
  );
}

export default App;
