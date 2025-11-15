import '../styles/Table.css';

interface Car {
  id: number;
  brand: string;
  model: string;
}

function MyTable() {
  const data: Car[] = [
    { id: 1, brand: 'Ford', model: 'Mustang' },
    { id: 2, brand: 'VW', model: 'Beetle' },
    { id: 3, brand: 'Tesla', model: 'Model S' }
  ];

  return (
    <div className="table-container">
      <h2>Table Component</h2>
      <table className="custom-table">
        <thead>
          <tr>
            <th>Brand</th>
            <th>Model</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item: Car) => (
            <tr key={item.id}>
              <td>{item.brand}</td>
              <td>{item.model}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MyTable;
