import React , { useState } from 'react';

function ToDoList(){
    
    const[tasks, setTasks] = useState([]);
    const[newtasks, setNewTasks] = useState("");

    function handleInputChange(event){
        setNewTasks(event.target.value);
    } 

    function addTask(){
        if(newtasks.trim() !==""){
            setTasks(t => [...t, newtasks])
            setNewTasks("");
        }
    }
    function deleteTask(index){
        const updateIteams = tasks.filter((_, i) => i !== index);
        setTasks(updateIteams);
    }

    function moveUpTask(index){
        if(index > 0){
            const updateIteams = [...tasks];
            [updateIteams[index],updateIteams[index - 1]] =
            [updateIteams[index - 1],updateIteams[index]] 
            setTasks(updateIteams)  ;                    
        }
    }
        function moveDownTask(index){
            if(index < tasks.length-1){
            const updateIteams = [...tasks];
            [updateIteams[index],updateIteams[index + 1]] =
            [updateIteams[index + 1],updateIteams[index]] 
            setTasks(updateIteams)  ;                    
        }
}

    return(
          <div className="to-do-list">
               <h1>To-do-list</h1> 
               <input type="text"
                      placeholder="add some iteams..."
                      value={newtasks}
                      onChange={handleInputChange}
             />
                        <button onClick={addTask}>Add</button>
               <ol>
                 {tasks.map((task, index) => (
                              <li key={index}>
                                  <span className="task" >{task}</span>
                                
                    
                
                 <button className="delete-button" onClick={() => deleteTask(index)}>Delete</button>
                 <button className="MoveUp-button" onClick={() => moveUpTask(index)}>moveUp</button>
                 <button className="Movedown-button" onClick={() => moveDownTask(index)}>moveDown</button>
                 </li>
                 ))}
               </ol>
          </div>
        
    );
}


export default ToDoList;