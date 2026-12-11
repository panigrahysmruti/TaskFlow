import React from 'react'
import Tasklist from '../components/Tasklist'

const Dashboard = () => {
  
  const tasks = [
    {
      id:1 , 
      title: "Buy Grocery",
      due: "2026-12-10",
      Completed: false
    },

    {
      id:2,
      title: "Do Exercise",
      due: "2026-12-10",
      Completed: false
    },

    {
      id: 3,
      title: 'Call the dentist',
      dueDate: null,
      completed: true,
    },

    {
      id: 4,
      title: 'Read a chapter of a book',
      dueDate: '2026-12-09',
      completed: true,
    }
  ];
  
  return (
    <div>

      <h1>Dashboard</h1>

      <Tasklist tasks = {tasks} />

    </div>

  )
}

export default Dashboard;