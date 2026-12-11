import React from 'react'
import Taskitem from './Taskitem'

const Tasklist = ({ tasks = [] }) => {
  return (
    <ul>
      {tasks.map((task) => (
        <Taskitem key={task.id} task={task} />
      ))}
    </ul>
  )
}

export default Tasklist