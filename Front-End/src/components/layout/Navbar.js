import React from 'react';

export default function Navbar() {
  return React.createElement(
    'nav',
    { className: 'navbar navbar-dark bg-dark px-3' },
    React.createElement('span', { className: 'navbar-brand' }, 'IT Manager')
  );
}