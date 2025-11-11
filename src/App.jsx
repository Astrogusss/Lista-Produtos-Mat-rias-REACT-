import { useState } from "react";
import Task from "./components/Task";
import AddTask from "./components/AddTask";

//sempre tem que ser com a letra maiuscula
function App() {
  //para criar uma lista de coisas
  const [task, setTask] = useState([
    {
      id: 1,
      nome: "Projeto e analise de algoritmo",
      situacao: false
    },
     
    {
      id: 2,
      nome: "Programação web",
      situacao: false
    },

    {
      id: 3,
      nome: "Prolog",
      situacao: false
    },
  ])

  function clicarTarefa(taskId) {
    const novaLista = task.map(task =>{
      if(task.id === taskId){
        return{...task, situacao: !task.situacao}
      }
      return task
    })    
    setTask(novaLista)
  }

  function deletarTarefa(taskId) {
    const novaLista = task.filter(task => {
      return task.id != taskId
    })
    setTask(novaLista)
  }


  return (
    <div className="w-screen h-screen bg-slate-400 pt-5 flex justify-center" >
      <div>
        <h1 className="text-3xl mb-[5vh] text-center">Gerenciador de Tarefas</h1>
        
        {/* pode passar dois argumentos para a funcao */}
        {/* os nomes das variaveis sao como que as props eram receber, ex: se for peidao={task} na funcao que ela foi chamada pode ser acessada pela props.peidao*/}
        {/* pode passar funcoes tambem como funcao */}
        <Task task={task} clicarTarefa={clicarTarefa} deletarTarefa={deletarTarefa}/>
        <AddTask/>
      </div>
    </div>
  );
}

export default App;
