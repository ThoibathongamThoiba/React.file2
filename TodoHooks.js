function TodoHooks() {
  const [todos, setTodos] = React.useState([]);
  const [text, setText] = React.useState("");

  const addTodo = () => {
    setTodos([...todos, { text, done: false }]);
    setText("");
  };

  const toggle = (i) => {
    const copy = [...todos];
    copy[i].done = !copy[i].done;
    setTodos(copy);
  };

  const del = (i) => setTodos(todos.filter((_, index) => index !== i));

  return (
    <div>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={addTodo}>Add</button>

      {todos.map((t, i) => (
        <div key={i}>
          <span style={{ textDecoration: t.done ? "line-through" : "" }}>
            {t.text}
          </span>
          <button onClick={() => toggle(i)}>✔</button>
          <button onClick={() => del(i)}>❌</button>
        </div>
      ))}
    </div>
  );
}