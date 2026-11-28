import React, { memo } from 'react';

function ChildButton({ onClick, label }) {
  console.log('ChildButton: render');

  return (
    <button className="button button--secondary" onClick={onClick}>
      {label}
    </button>
  );
}

export default memo(ChildButton);
