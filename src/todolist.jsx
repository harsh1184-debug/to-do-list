import React, { useState } from "react";
import './todolist.css';

function TodoList() {
    
    const [tasks, setTasks] = useState(["eat breakfast", "walk the dog", "run for a while"]);
    const [newTask, setNewTask] = useState("");
    const [completedTasks, setCompletedTasks] = useState(new Set());

    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function addTask() {
        if (newTask.trim() !== "") {
            setTasks([newTask, ...tasks]); 
            setNewTask("");
        }
    }

    function deleteTask(index) {
        const updatedTasks = tasks.filter((element, i) => i !== index);
        setTasks(updatedTasks); 
    }

    function toggleCompleted(index) {
        const updatedCompleted = new Set(completedTasks);
        if (updatedCompleted.has(index)) {
            updatedCompleted.delete(index);
        } else {
            updatedCompleted.add(index);
        }
        setCompletedTasks(updatedCompleted);
    }

    return (
        <div id="to-do-list">
            <h1>To-do-list</h1>

            <div>
                <input
                     type="text"
                     placeholder="Enter your task"
                     value={newTask}
                     onChange={handleInputChange} 
                />
                <button className="add-button" onClick={addTask}>
                 Add   
                </button>
            </div>

            <ol>
                {tasks.map((task, index) =>
                    <li key={index} className={`task-item ${completedTasks.has(index) ? 'completed' : ''}`}>
                        <input
                            type="checkbox"
                            className="task-checkbox"
                            checked={completedTasks.has(index)}
                            onChange={() => toggleCompleted(index)}
                        />
                        <span className="text">{task}</span>
                        <div className="button-group">
                            <button className="delete-button" 
                            onClick={() => deleteTask(index)}>
                                Delete
                            </button>
                        </div>
                    </li>
                )}
            </ol>
        </div>
    );
}

export default TodoList;