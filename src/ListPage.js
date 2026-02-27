import React from 'react';
import { useNavigate } from 'react-router-dom';

const styles = {
  container: {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f4f4f9',
    borderRadius: '8px',
    maxWidth: '600px',
    margin: '40px auto',
  },
  header: {
    textAlign: 'center',
    color: '#333',
    fontSize: '24px',
    marginBottom: '20px',
  },
  list: {
    listStyleType: 'none',
    paddingLeft: '0',
  },
  listItem: {
    backgroundColor: '#fff',
    borderRadius: '5px',
    padding: '15px',
    marginBottom: '10px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease',
  },
  name: {
    fontWeight: 'bold',
    fontSize: '18px',
    color: '#333',
  },
  city: {
    fontSize: '16px',
    color: '#555',
  },
  icon: {
    fontSize: '20px',
    color: '#00796b',
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '15px',
  },
  button: {
    padding: '8px 16px',
    fontSize: '14px',
    backgroundColor: '#00796b',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  }
};

const ListPage = () => {
  const navigate = useNavigate();

  const data = [
    { id: 1, name: 'John Doe', city: 'New York', salary: 50000 },
    { id: 2, name: 'Jane Smith', city: 'Los Angeles', salary: 62000 },
    { id: 3, name: 'Mike Johnson', city: 'Chicago', salary: 58000 },
    { id: 4, name: 'Emily Davis', city: 'San Francisco', salary: 75000 },
    { id: 5, name: 'Matthew Lee', city: 'Miami', salary: 54000 },
    { id: 6, name: 'Sophia Brown', city: 'Dallas', salary: 60000 },
    { id: 7, name: 'William Harris', city: 'Houston', salary: 57000 },
    { id: 8, name: 'Olivia Clark', city: 'Phoenix', salary: 52000 },
    { id: 9, name: 'James Lewis', city: 'Philadelphia', salary: 61000 },
    { id: 10, name: 'Isabella Walker', city: 'Seattle', salary: 68000 },
  ];

  const goToDetails = (id) => {
    navigate(`/details/${id}`);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>List of Employees</h2>

      <div style={styles.buttonContainer}>
        <button
          style={styles.button}
          onClick={() => navigate('/bar-graph')}
        >
          View Salary Bar Graph
        </button>

        <button
          style={styles.button}
          onClick={() => navigate('/map')}
        >
          View Cities Map
        </button>
      </div>

      <ul style={styles.list}>
        {data.map((item) => (
          <li
            key={item.id}
            style={styles.listItem}
            onClick={() => goToDetails(item.id)}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#e0f7fa')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#fff')}
          >
            <div>
              <span style={styles.name}>{item.name}</span> - <span style={styles.city}>{item.city}</span>
            </div>
            <span style={styles.icon}>➡️</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListPage;