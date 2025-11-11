import React, { useState } from 'react'

export default function Taskform() {
  
  const [task, setTask] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [category, setCategory] = useState('General')

  // Note: what ever i enter in input field state variable will accept in it to store where as const variable connot accept different values other than constant value. here useState is hook used with defult value empty string and in order to store what ever we enter we use 'task' variable and state handler is used to collect the task whenever user enters the task in input field.

  return (
   
    <form id="task-form">
      <div id='inp'>
          <input type='text' placeholder='Enter the task'
          onChange={(e)=> setTask(e.target.value)} />
          {/* Note: here onChange event is used to read and target the data or value what ever given in input field  and for this onChange event passing onChange object called as 'e', whenever you type the event is occuring where this event is handled with the help of object 'e'(as it is functional component so using object 'e') and event input field is targeted and collected value with help of 'setTask' and stored back in task.   */}
          <span><button type="submit">Add task</button></span>
          {/* <h1> {task} </h1> */}
      </div>
  
      <div className='btns'>
        <select onChange={(e)=> setPriority(e.target.value)}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

         <select onChange={(e)=> setCategory(e.target.value)}>
          <option value="general">General</option>
          <option value="work">Work</option>
          <option value="personal">Personal</option>
        </select>
      </div>

      <h1>{task} {priority} {category} </h1>
     </form>
  )
}
