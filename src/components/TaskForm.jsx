import { useState } from 'react';

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('React');

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) return;

    onAddTask({
      title: title.trim(),
      category
    });

    setTitle('');
    setCategory('React');
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="اكتب مهمة جديدة..."
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <select value={category} onChange={(event) => setCategory(event.target.value)}>
        <option value="React">React</option>
        <option value="JavaScript">JavaScript</option>
        <option value="Git">Git</option>
        <option value="CSS">CSS</option>
      </select>

      <button type="submit">إضافة</button>
    </form>
  );
}
