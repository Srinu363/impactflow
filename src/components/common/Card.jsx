import React from 'react';
 export default function Card({
  children,
  className = '',
  hover = false,
  ...props
 }) {
  return (
    <div>
      {children}
    </div>
  );
 }