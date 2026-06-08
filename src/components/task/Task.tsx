import React, { useState, type FormEvent } from "react";
import "./task.css";
import Checkbox from "../checkbox/Checkbox";
import { Edit, Form, Trash } from "lucide-react";

interface TaskProps {
    name: string,
    completed: boolean,
    onToggle: (arg:boolean) => void,
    onDelete: () => void,
    onRename: (arg: string) => void
}
const Task:React.FC<TaskProps> = ({name, completed, onToggle, onDelete, onRename}) => {

    const [editMode, setEditMode] = useState(false)

    const handleSubmit = (e:FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setEditMode(false)
    }

    return (
        <div className={`task  ${completed ?  "checked" : ""}`}>

            <Checkbox onClick={() => onToggle(!completed)}  checked={completed}/>

            {!editMode && <div className="spanDiv"><span>{name}</span></div>}

            {editMode  &&  <form onSubmit={handleSubmit} className="editForm">
                <input type="text" onChange={(e) => onRename(e.target.value)} value={name} className="" />
            </form>}

            <div className="actionsDiv">

                <div onClick={() => setEditMode(true)} >
                    <Edit className="icon"/>
                </div>

                <div  onClick={onDelete}>
                    <Trash className="icon"/>
                </div>
            </div>

        </div>
    )
}

export default Task