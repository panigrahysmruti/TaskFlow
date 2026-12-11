import React from 'react'

const Taskitem = ({task}) => {
  const completed = task.completed ?? task.Completed ?? false
  const dueDate = task.dueDate ?? task.due

  return (
    <li>
        <input type="checkbox" checked={completed} readOnly />
        <span>{task.title}</span>
        {dueDate && <span> {dueDate} </span> } 
        <button> Delete </button>
    </li>
  )
}

export default Taskitem