import { useState } from 'react';
import './App.css';

function App() {
  const [todo, setTodo] = useState('');
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null); // Menyimpan index yang sedang di-edit

  // Tambah to-do
  const handleAdd = () => {
    if (todo.trim() === '') return;

    if (editIndex !== null) {
      // Mode edit
      const updatedTodos = [...todos];
      updatedTodos[editIndex].text = todo;
      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      // Mode tambah
      const newTodo = {
        text: todo,
        completed: false,
        time: new Date().toLocaleString(),
      };
      setTodos([...todos, newTodo]);
    }
    setTodo('');
  };

  // Hapus to-do
  const handleDelete = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  // Tandai selesai / belum selesai
  const handleToggle = (index) => {
    const updatedTodos = [...todos];
    updatedTodos[index].completed = !updatedTodos[index].completed;
    setTodos(updatedTodos);
  };

  // Edit to-do
  const handleEdit = (index) => {
    setTodo(todos[index].text);
    setEditIndex(index);
  };

  // Tekan Enter untuk tambah/edit
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

return (
  <div className="container">
    <h1>📋 To-Do List</h1>
    <div style={{ display: 'flex', flexWrap: 'wrap' }}>
      <input
        type="text"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder="Apa yang ingin kamu lakukan?"
      />
      <button onClick={handleAdd}>
        {editIndex !== null ? 'Simpan' : 'Tambah'}
      </button>
    </div>

    <ul>
      {todos.map((item, index) => (
        <li key={index}>
          <input
            type="checkbox"
            checked={item.completed}
            onChange={() => handleToggle(index)}
          />
          <span
            style={{
              textDecoration: item.completed ? 'line-through' : 'none',
              marginLeft: 8,
            }}
          >
            {item.text}
          </span>
          <small style={{ marginLeft: 10 }}>({item.time})</small>
          <div style={{ display: 'flex', gap: '5px' }}>
            <button onClick={() => handleEdit(index)}>Edit</button>
            <button onClick={() => handleDelete(index)}>Hapus</button>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

}

export default App;
