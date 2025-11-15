import { useState, ChangeEvent, FormEvent } from 'react';
import '../styles/Form.css';

interface User {
  firstName: string;
  lastName: string;
  email: string;
}

function MyForm() {
  const [user, setUser] = useState<User>({
    firstName: '',
    lastName: '',
    email: ''
  });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setUser({ ...user, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert(`Hello ${user.firstName} ${user.lastName}!\nEmail: ${user.email}`);
  };

  return (
    <div className="form-container">
      <h2>Form Component</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="firstName">First name:</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            onChange={handleChange}
            value={user.firstName}
            placeholder="Enter first name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="lastName">Last name:</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            onChange={handleChange}
            value={user.lastName}
            placeholder="Enter last name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            onChange={handleChange}
            value={user.email}
            placeholder="Enter email"
          />
        </div>

        <button type="submit" className="submit-button">Submit</button>
      </form>
    </div>
  );
}

export default MyForm;
