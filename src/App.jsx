import { useEffect, useMemo, useState } from 'react';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import Stats from './components/Stats.jsx';

const starterTasks = [
  { id: 1, title: 'راجع JavaScript basics', category: 'React', done: false },
  { id: 2, title: 'اعمل أول Component', category: 'React', done: true },
  { id: 3, title: 'ارفع المشروع على GitHub', category: 'Git', done: false }
];

function loadTasks() {
  const saved = localStorage.getItem('study-tasks');
  return saved ? JSON.parse(saved) : starterTasks;
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('study-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (filter === 'done') return tasks.filter((task) => task.done);
    if (filter === 'active') return tasks.filter((task) => !task.done);
    return tasks;
  }, [tasks, filter]);

  function addTask(task) {
    setTasks((currentTasks) => [
      { id: Date.now(), ...task, done: false },
      ...currentTasks
    ]);
  }

  function toggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  return (
    <main className="app">
      <section className="hero">
        <p className="eyebrow">React Mini Project</p>
        <h1>منظّم مهام الدراسة</h1>
        <p>
          مشروع بسيط للتدريب على Components و State و Props و useEffect و localStorage.
        </p>
      </section>

      <Stats tasks={tasks} />

      <TaskForm onAddTask={addTask} />

      <section className="filters" aria-label="فلترة المهام">
        <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>
          الكل
        </button>
        <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>
          غير منجزة
        </button>
        <button className={filter === 'done' ? 'active' : ''} onClick={() => setFilter('done')}>
          منجزة
        </button>
      </section>

      <TaskList tasks={filteredTasks} onToggle={toggleTask} onDelete={deleteTask} />
    </main>
  );
}
