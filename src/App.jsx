import { useState } from 'react'

function App() {
  const [task, setTask] = useState('')
  const [list, setList] = useState([])

  function addTask() {
    if (task === '') return
    setList([...list, task])
    setTask('')
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1> To-Do List 📝</h1>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="to do list?"
        style={{ padding: '10px', fontSize: '18px' }}
      />
      <button onClick={addTask} style={{ padding: '10px', marginLeft: '10px', fontSize: '18px' }}>
        Add
      </button>

      {list.map((item, index) => (
        <p key={index} style={{ fontSize: '20px' }}>✅ {item}</p>
      ))}
    </div>
  )
}

export default App