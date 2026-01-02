import { useState, useEffect } from 'react';

export default function UseEffectDemo() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
    return () => clearInterval(interval); // cleanup
  }, []);

  return <p>Timer: {seconds} seconds (check console on unmount)</p>;
}