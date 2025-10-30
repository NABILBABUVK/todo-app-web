import { useState } from 'react';
import './App.css';

const App = () => {
  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState([]);

  const handleAddTodo = () => {
    if (inputValue.trim() !== '') {
      const newTodo = {
        text: inputValue.trim(),
        timestamp: new Date().toLocaleString(),
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
    }
  };

  const handleDeleteTodo = index => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div className="todo-container">
      <h1 className="todo-title">TaskFlow App</h1>
      <p className="todo-description">
        Add your tasks below and manage your to-do list efficiently.
      </p>
      <div className="todo-nav">
        <input
          type="text"
          className="todo-input"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
        />

        <button className="btn" onClick={handleAddTodo}>
          ADD
        </button>
      </div>

      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li key={index} className="todo-item">
            <div>
              <div>{todo.text}</div>
              <small className="todo-timestamp">{todo.timestamp}</small>
            </div>
            <button
              className="delete-btn"
              onClick={() => handleDeleteTodo(index)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
