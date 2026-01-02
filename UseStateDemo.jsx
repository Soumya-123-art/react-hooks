import { useState } from 'react';

export default function UseStateDemo() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  return (
    <div>
      <div>
        <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>
      </div>
      <br />
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type something..."
      />
      <p>You typed: {text}</p>
    </div>
  );
}