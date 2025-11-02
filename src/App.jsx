import React, { useEffect, useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch All Tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://monogodb-backend-todo.vercel.app/task");
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ✅ Add New Task
  const addTask = async () => {
    if (!task.trim()) return alert("⚠️ Please enter a task!");

    try {
      await fetch("https://monogodb-backend-todo.vercel.app/task", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task }),
      });

      setTask("");
      fetchTasks();
    } catch (error) {
      console.log("Error adding task:", error);
    }
  };

  // ✅ Delete Task
  const deleteTask = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      await fetch(`https://monogodb-backend-todo.vercel.app/task/${id}`, {
        method: "DELETE",
      });
      fetchTasks();
    }
  };

  // ✅ Toggle Complete
  const toggleComplete = async (id, currentStatus) => {
    try {
      await fetch(`https://monogodb-backend-todo.vercel.app/task/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !currentStatus }),
      });
      fetchTasks();
    } catch (error) {
      console.log("Error updating task:", error);
    }
  };

  // ✅ Handle Enter Key
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-indigo-300 via-blue-200 to-pink-200 flex flex-col items-center justify-start p-4 sm:p-6 lg:p-8">
      
      {/* Main Container */}
      <div className="bg-white/80 backdrop-blur-lg p-6 sm:p-8 rounded-3xl shadow-2xl w-full max-w-md lg:max-w-lg xl:max-w-2xl transition-transform hover:scale-105 mt-8 sm:mt-12">
        
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-800 mb-2 drop-shadow-sm">
            📝 IB_Mern Todo App
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Organize your life, one task at a time
          </p>
        </div>

        {/* Add Task Section */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6 sm:mb-8">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="✍️ Write your next task..."
            className="flex-1 px-4 py-3 sm:py-4 rounded-lg border border-gray-300 bg-white/70 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-base sm:text-lg"
          />
          <button
            onClick={addTask}
            disabled={!task.trim()}
            className="px-6 py-3 sm:py-4 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all shadow-md active:scale-95 text-base sm:text-lg font-semibold min-w-[80px]"
          >
            Add
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6 sm:mb-8">
          <div className="bg-blue-100 p-3 sm:p-4 rounded-xl text-center">
            <p className="text-2xl sm:text-3xl font-bold text-blue-600">{todos.length}</p>
            <p className="text-xs sm:text-sm text-blue-800">Total Tasks</p>
          </div>
          <div className="bg-green-100 p-3 sm:p-4 rounded-xl text-center">
            <p className="text-2xl sm:text-3xl font-bold text-green-600">
              {todos.filter(item => item.completed).length}
            </p>
            <p className="text-xs sm:text-sm text-green-800">Completed</p>
          </div>
        </div>

        {/* ✅ Task List */}
        <div className="max-h-[400px] sm:max-h-[500px] overflow-y-auto">
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto"></div>
              <p className="text-gray-600 mt-4">Loading tasks...</p>
            </div>
          ) : todos.length > 0 ? (
            <ul className="space-y-3 sm:space-y-4">
              {todos.map((item) => (
                <li
                  key={item._id}
                  className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-white/70 p-4 rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-200"
                >
                  {/* Task Content */}
                  <div className="flex items-start gap-3 mb-3 sm:mb-0 flex-1">
                    <input
                      type="checkbox"
                      checked={item.completed || false}
                      onChange={() => toggleComplete(item._id, item.completed)}
                      className="w-5 h-5 sm:w-6 sm:h-6 accent-indigo-500 cursor-pointer mt-1 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <span
                        className={`text-gray-800 font-medium text-base sm:text-lg break-words ${
                          item.completed ? "line-through opacity-60" : ""
                        }`}
                      >
                        {item.task}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">
                        Created: {new Date(item.createdAt || Date.now()).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-1">
                    <button
                      onClick={() => deleteTask(item._id)}
                      className="bg-red-100 text-red-600 px-3 py-2 rounded-lg hover:bg-red-200 transition-all text-sm font-medium min-w-[70px] sm:min-w-[80px]"
                    >
                      🗑️ Delete
                    </button>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.completed
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {item.completed ? "✅ Completed" : "⏳ Pending"}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-8 sm:py-12">
              <div className="text-6xl mb-4">📝</div>
              <p className="text-gray-500 text-lg sm:text-xl">No tasks yet...</p>
              <p className="text-gray-400 text-sm sm:text-base mt-2">
                Add your first task above to get started!
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 sm:mt-8 pt-4 border-t border-gray-300">
          <p className="text-center text-gray-600 text-xs sm:text-sm">
            {todos.filter(item => item.completed).length} of {todos.length} tasks completed
            {" • "}
            {todos.length > 0 ? `${Math.round((todos.filter(item => item.completed).length / todos.length) * 100)}% done` : "0% done"}
          </p>
        </div>
      </div>

   <footer className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 text-center">
  <a
    href="https://github.com/Muhammad-Ibrahim9078/MonogoDB_Backend_Todo"
    target="_blank"
    className="flex items-center gap-3 px-4 py-2 bg-white rounded-xl shadow-md hover:shadow-lg transition-all hover:scale-105"
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/5432/5432506.png"
      width="40"
      alt="Backend Code"
      className="rounded-lg"
    />
    <span className="font-semibold text-gray-700">Backend Code</span>
  </a>

  <a
    href="https://github.com/Muhammad-Ibrahim9078/MonogoDB_Backend_Todo"
    target="_blank"
    className="flex items-center gap-3 px-4 py-2 bg-white rounded-xl shadow-md hover:shadow-lg transition-all hover:scale-105"
  >
    <img
      src="https://cdn-icons-png.freepik.com/512/5433/5433011.png"
      width="40"
      alt="Frontend Code"
      className="rounded-lg"
    />
    <span className="font-semibold text-gray-700">Frontend Code</span>
  </a>
</footer>


      {/* Responsive Note */}
      <div className="mt-6 text-center text-gray-600 text-xs">
        <p>📱 Perfect for mobile, tablet, and desktop</p>
      </div>
    </div>
  );
}

export default App;