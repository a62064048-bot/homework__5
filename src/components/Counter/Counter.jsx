import React from 'react';
import { useCallback, useState } from 'react';
import ChildButton from './ChildButton.jsx';

export default function Counter() {
  const [count, setCount] = useState(0);
  console.log('Counter: render');

  const handleClick = useCallback(() => {
    console.log('handleClick: increment counter');
    setCount((currentCount) => currentCount + 1);
  }, []);

  return (
    <section className="card">
      <h2>Задание 1. Счётчик</h2>
      <p>Счётчик: <strong>{count}</strong></p>
      <ChildButton onClick={handleClick} label="Увеличить" />
      <p className="hint">
        При нажатии Counter рендерится снова. ChildButton пропускает рендер,
        потому что его props не изменились.
      </p>
    </section>
  );
}
