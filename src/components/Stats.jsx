export default function Stats({ tasks }) {
  const total = tasks.length;
  const done = tasks.filter((task) => task.done).length;
  const progress = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <section className="stats">
      <div>
        <strong>{total}</strong>
        <span>كل المهام</span>
      </div>
      <div>
        <strong>{done}</strong>
        <span>منجزة</span>
      </div>
      <div>
        <strong>{progress}%</strong>
        <span>التقدم</span>
      </div>
    </section>
  );
}
