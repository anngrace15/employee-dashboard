import React, { useEffect, useState } from 'react';

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Employee Dashboard</h2>
        <p className="mb-0 text-muted">Data from jsonplaceholder.typicode.com</p>
      </div>

      {loading && <div className="alert alert-info">Loading users...</div>}
      {error && <div className="alert alert-danger">Error: {error}</div>}

      <div className="card-grid">
        {users.map(user => (
          <div className="card" key={user.id}>
            <div className="card-body">
              <h5 className="card-title">{user.name}</h5>
              <h6 className="card-subtitle mb-2 text-muted">ID: {user.id}</h6>
              <p className="card-text"><strong>Email:</strong><br/> {user.email}</p>
              <p className="card-text"><small className="text-muted">{user.company?.catchPhrase}</small></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
