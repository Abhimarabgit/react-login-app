import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { name: 'John Doe', salary: 50000 },
  { name: 'Jane Smith', salary: 62000 },
  { name: 'Mike Johnson', salary: 58000 },
  { name: 'Emily Davis', salary: 75000 },
  { name: 'Matthew Lee', salary: 54000 },
  { name: 'Sophia Brown', salary: 60000 },
  { name: 'William Harris', salary: 57000 },
  { name: 'Olivia Clark', salary: 52000 },
  { name: 'James Lewis', salary: 61000 },
  { name: 'Isabella Walker', salary: 68000 },
];

const BarGraphPage = () => {
  return (
    <div
      style={{
        width: '100%',
        height: '100vh', // Important!
        padding: 30,
        backgroundColor: '#f4f4f9',
      }}
    >
      <h2
        style={{
          textAlign: 'center',
          color: '#00796b',
          marginBottom: 30,
        }}
      >
        Employee Salary Bar Graph
      </h2>

      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="name"
            interval={0}
            angle={-30}
            textAnchor="end"
            tick={{ fontSize: 12 }}
          />
          <YAxis
            tickFormatter={(value) => `$${value.toLocaleString()}`}
          />
          <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
          <Bar dataKey="salary" fill="#00796b" barSize={40} radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarGraphPage;