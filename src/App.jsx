import { useEffect, useState } from 'react';

import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import History from './components/History';

function App() {

  const [tasks, setTasks] = useState(() => {

    const savedTasks = localStorage.getItem('todoList');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [history, setHistory] = useState(() => {

    const savedHistory = localStorage.getItem('todoHistory');
    return savedHistory ? JSON.parse(savedHistory) : [];
  });

  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {

    localStorage.setItem('todoList', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {

    localStorage.setItem('todoHistory', JSON.stringify(history));
  }, [history]);

  function addTask(text) {

    setTasks([...tasks, text]);
  }

  function completeTask(index) {

    const completedTask = tasks[index];

    setHistory([
      `Completed: ${completedTask}`,
      ...history.slice(0, 9)
    ]);

    const updatedTasks = tasks.filter((task, i) => i !== index);
    setTasks(updatedTasks);
  }

  function deleteTask(index) {

    const deletedTask = tasks[index];

    setHistory([
      `Deleted: ${deletedTask}`,
      ...history.slice(0, 9)
    ]);

    const updatedTasks = tasks.filter((task, i) => i !== index);
    setTasks(updatedTasks);
  }

  return (

    <div className='container py-5'>
      <div className='card shadow-lg p-4'>

        <h1 className='text-center mb-4'>
          TODO APP
        </h1>

        <TaskForm addTask={addTask} />

        <TaskList
          tasks={tasks}
          completeTask={completeTask}
          deleteTask={deleteTask}
        />

        <button
          className='btn btn-dark mt-4'
          onClick={() => setShowHistory(!showHistory)}
        >
          {
            showHistory
              ? 'Hide History'
              : 'Show History'
          }
        </button>

        {
          showHistory &&
          <History history={history} />
        }

      </div>
    </div>
  );
}
export default App;
