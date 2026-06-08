import React, { useState, type FormEvent } from "react";
import "./taskform.css";

const TaskForm = ({onAdd}) => {

    const [taskName, setTaskName] = useState<string>("")

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (taskName === "") {
            return ;
        }
        onAdd(taskName)
        setTaskName("")
    }

    return (
        <form className="taskForm" onSubmit={handleSubmit}>

            <button className="addButton">+</button>

            <input 
                type="text" 
                placeholder="veuillez saisir une tache" 
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
            />
        </form>
    )
}

export default TaskForm