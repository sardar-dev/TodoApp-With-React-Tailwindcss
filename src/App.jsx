
import { useState } from "react";

function App() {
  const [todo, setTodo] = useState([]);
  const [text, setText] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  function change(event) {
    setText(event.target.value);
  }

  // Add and Update Todo
  function click(event) {
    event.preventDefault();

    if (text.trim() === "") {
      return;
    }

    if (editIndex !== null) {
      const updatedTodo = [...todo];
      updatedTodo[editIndex] = text;

      setTodo(updatedTodo);
      setEditIndex(null);
    } else {
      setTodo([...todo, text]);
    }

    setText("");
  }

  // Delete Todo
  function deleteTodo(index) {
    setTodo(todo.filter((item, i) => i !== index));

    if (editIndex === index) {
      setEditIndex(null);
      setText("");
    } else if (editIndex !== null && editIndex > index) {
      setEditIndex(editIndex - 1);
    }
  }

  // Edit Todo
  function editTodo(index) {
    setText(todo[index]);
    setEditIndex(index);
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start px-4 py-12">

      <section className="bg-white w-full max-w-lg p-6 rounded-2xl shadow-lg">

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          My ToDo App
        </h1>

        <form onSubmit={click} className="flex gap-2 mb-6">

          <input
            className="flex-1 min-w-0 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            value={text}
            onChange={change}
            placeholder="Type task to add"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition"
          >
            {editIndex !== null ? "Update" : "Add"}
          </button>

        </form>

        <ul className="space-y-3">

          {todo.map((item, index) => (

            <li
              key={index}
              className="flex items-center justify-between gap-3 bg-gray-50 border border-gray-200 p-3 rounded-lg"
            >

              <span className="text-gray-800 break-all flex-1">
                {item}
              </span>

              <div className="flex gap-2 shrink-0">

                <button
                  onClick={() => editTodo(index)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded-md text-sm font-medium transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTodo(index)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm font-medium transition"
                >
                  Delete
                </button>

              </div>

            </li>

          ))}

        </ul>

        {todo.length === 0 && (
          <p className="text-center text-gray-400 py-4">
            No todos yet. Add your first task!
          </p>
        )}

      </section>

    </div>
  );
}

export default App;
