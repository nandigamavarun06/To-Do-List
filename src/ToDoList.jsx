import React, { useState } from 'react'

const ToDoList = () => {
  const [tasks, setTasks] = useState(["Play Cricket", "Take Break", "Eat Apple"]);
  const [newTask, setNewTask] = useState("");
  function handleInputChange(event) {
    setNewTask(event.target.value)
  }
  function addTask() {
    if (newTask.trim() !== "") {
      setTasks((t) => [...t, newTask])
      setNewTask("");
    }
  }
  function deleteTask(index) {
    setTasks((t) => t.filter((_, i) => i !== index))
  }
  function moveUp(index) {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
      setTasks(updatedTasks);
    }
  }
  function moveDown(index) {
    if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
      setTasks(updatedTasks);
    }
  }

  return (
    <div className='todo'>
      <h1>To-Do-List</h1>
      <div>
        <input type="text" placeholder='Enter a task...' value={newTask} onChange={handleInputChange} />
        <button className='add' onClick={addTask}>Add</button>
      </div>
      <ol>
        {tasks.map((task, index) => <li key={index}>
          <span className='text'>{task}</span>
          <button className='delete' onClick={() => deleteTask(index)}>Delete</button>
          <button className='move' onClick={() => moveUp(index)}>Up</button>
          <button className='move' onClick={() => moveDown(index)}>Down</button>
        </li>)
        }
      </ol>
    </div>
  )
}

export default ToDoList

