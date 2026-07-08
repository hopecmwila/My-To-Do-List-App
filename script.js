const { useState } = React;

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [draft, setDraft] = useState("");

  function addTodo() {
    if (draft.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text: draft }]);
    setDraft("");
  }

  function removeTodo(id) {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  return (
    <div className="card">
      <h2>My To-Do List</h2>
      
      <div className="row">
        
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a task..."
        />
        
        <button onClick={addTodo}>Add</button>
      </div>

      <ul>
        {todos.map((todo) => (
          
          <li key={todo.id} className={todo.completed ? "completed" : ""}>
            
            <div className="todo-content">
              
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />
              
              <span className="todo-text">{todo.text}</span>
            </div>
            
            <button onClick={() => removeTodo(todo.id)}>×</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<TodoApp />);
