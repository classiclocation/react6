import React, { useState } from 'react'

export default function TodoList() {
  const [tasks, setTasks] = useState([])
  const [text, setText] = useState('')

  function addTask(event) {
    event.preventDefault()
    if (!text.trim()) return

    const task = { id: Date.now(), text: text.trim(), done: false }
    setTasks([...tasks, task])
    setText('')
  }

  function toggleTask(id) {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        return { ...task, done: !task.done }
      }
      return task
    }))
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  return (
    <main>
      <h1>To-Do List</h1>
      <form onSubmit={addTask}>
        <input
          placeholder="Enter a task"
          value={text}
          onChange={event => setText(event.target.value)}
        />
        <button>Add</button>
      </form>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />
              <span>{task.text}</span>
            </label>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
