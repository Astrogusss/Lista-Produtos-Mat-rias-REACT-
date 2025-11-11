function Task(props) {
  return (
    <ul className="space-y-1 bg-slate-600 rounded-2xl w-[70vh] py-[5vh] px-[7vh]">
      {props.task.map((task) => (
        <li key={task.id} className="flex rounded-2xl">
            <div className={`w-full bg-slate-300 rounded-2xl py-[1vh] px-[2vh] ${task.situacao && 'line-through'}`}>{task.nome}</div>
            <button onClick={() => props.clicarTarefa(task.id)} className="bg-slate-300 rounded-2xl py-[1vh] px-[2vh] ml-[1vh]">-</button>
            <button onClick={() => props.deletarTarefa(task.id)} className="bg-slate-300 rounded-2xl py-[1vh] px-[2vh] ml-[1vh]"> R</button>
        </li>
      ))}
    </ul>
  );
}

export default Task;
