
import { useState } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');
  const [displayMessage, setDisplayMessage] = useState('Hello World');

  return (
    <div className="container">
      <h1>React Message Application</h1>

      <label htmlFor="message">Message to Display</label>

      <input
        id="message"
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={() => setDisplayMessage(message)}>
        Display Message
      </button>

      <h2>{displayMessage}</h2>
    </div>
  );
}

export default App;
