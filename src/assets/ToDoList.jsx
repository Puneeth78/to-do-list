import React from 'react'
import { useState } from 'react'

const ToDoList = () => {
    const[task,setTask]=useState(["EatBreakFast","take a shower","walk the dog"]);
    const [newTask,setNewTask]=useState("");

    function handleInputchange(event){
        setNewTask(event.target.value);
      
    }

      function AddTask(){

        if(newTask.trim()!==""){
        setTask(t=>[...t,newTask]);
        setNewTask("");

        }



      }

      function DeleteTask(index){
        const updatedTask=task.filter((_,i)=>i!==index);
        setTask(updatedTask);



      }

      function moveTaskUp(index){

        if(index >0){
            const updatedTasks=[...task];
            [updatedTasks[index],updatedTasks[index-1]]=
            [updatedTasks[index-1],updatedTasks[index]];
            setTask(updatedTasks);
        }


      }

      function moveTaskDown(index){
         if(index < task.length-1){
            const updatedTasks=[...task];
            [updatedTasks[index],updatedTasks[index+1]]=
            [updatedTasks[index+1],updatedTasks[index]];
            setTask(updatedTasks);
        }

        
      }
  return (
    <div className='to-do-list'>
    <h1>To-Do-List</h1>

    <div>
        <input type="text"
        placeholder='enter a task' 
        value={newTask}
        onChange={handleInputchange}/>

        <button
        className='add-button'  
        onClick={AddTask}
        >Add</button>
    </div>

    <ol>
        {task.map((task,index) =>
        <li key={index}>
            <span className='text'>{task}</span>
            <button
            className='delete-button'
            onClick={() => DeleteTask(index)}>
                Delete
            </button>

            <button
            className='move-button'
            onClick={() => moveTaskUp(index)}>
               👆 
            </button>

            <button
            className='move-button'
            onClick={() => moveTaskDown(index)}>
               👇 
            </button>
        </li>
        
        )}
    
    </ol>

    </div>
  )
}

export default ToDoList