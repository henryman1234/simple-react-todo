import React, { useEffect, useState } from "react";
import TaskForm from "./components/taskForm/TaskForm";
import Task from "./components/task/Task";

interface Task {
  name: string,
  completed: boolean
}

function App () {
  
  const [tasks, setTasks] = useState<Task[] | []>([])

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");

    if (!storedTasks) {
      return;
    }

    setTasks(JSON.parse(storedTasks));

  }, [])
  
  useEffect(() => {
    if (tasks.length === 0) return;
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])



  const addTask = (taskName: string) => {
    setTasks((prev) => {
      return [...prev, {name: taskName, completed: false}]
    })
  }

  const updateTaskCompleted = (taskIndex:number, newCompleted:boolean) => {
    setTasks((prev) => {
      const newTasks = [...prev];
      newTasks[taskIndex].completed = newCompleted;
      return  newTasks;
    })
  }

  const renameTask = (taskIndex: number, newName: string) => {
    setTasks((prev) => {
      const newTasks = [...prev];
      newTasks[taskIndex].name = newName;
      return newTasks;
    })
  }

  const deleteTask = (taskIndex: number) => {
    setTasks((prev) => {
      return prev.filter((taskObject, index) => index !== taskIndex)
    })
  }

  const completedTasks = tasks.filter((task, index) => task?.completed).length
  const totalTasks = tasks.length
  
  let percentage = 0;
  if (totalTasks >= 1) {
    percentage = (completedTasks/totalTasks )*100
  }


  const getMessage = (percentage: number) => {

    switch(percentage) {
      case 0:
        return "Essai au moins une tache 😐";
        break;
      case 100:
        return "Bravo, tu es un champion 👏";
        break;
      default:
        return "Tu peux le faire 💪"
    } 
  }


  return (
    <main className="">

      <h2 className="title">{percentage}% complèt</h2>
      <h3 className="subTitle">{getMessage(percentage)}</h3>

      <TaskForm onAdd={addTask}/>

      {tasks?.map((task, index) => {
        return <Task 
          {...task}
          onToggle={(newCompleted: boolean) => updateTaskCompleted(index, newCompleted)}
          onDelete={() => deleteTask(index)}
          onRename={(newName:string) => renameTask(index, newName)}

        />

      })}


    </main>
  )
}

export default App