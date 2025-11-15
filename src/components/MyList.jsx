import React from 'react';
import '../styles/List.css';

function MyList() {
  const data = [1, 2, 3, 4, 5];

  return (
    <div className="list-container">
      <h2>List Component</h2>
      <ul className="custom-list">
        {data.map((number, index) => (
          <li key={index}>Listitem {number}</li>
        ))}
      </ul>
    </div>
  );
}

export default MyList;

