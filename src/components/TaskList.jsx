export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return <p className="empty">لا توجد مهام في هذا القسم.</p>;
  }

  return (
    <section className="task-list">
      {tasks.map((task) => (
        <article className={`task-card ${task.done ? 'done' : ''}`} key={task.id}>
          <label>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => onToggle(task.id)}
            />
            <span>{task.title}</span>
          </label>

          <div className="task-actions">
            <span>{task.category}</span>
            <button onClick={() => onDelete(task.id)}>حذف</button>
          </div>
        </article>
      ))}
    </section>
  );
}
