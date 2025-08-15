import { useRef, useState } from "react";
import { MdOutlineAddBox } from "react-icons/md";
import { useContext } from "react";
import { TodoitemsContext } from "../store/to-do-item-store";
function AddTodo (){
  const todoNameElement = useRef();
  const duedateElement = useRef();

  const Objitems=useContext(TodoitemsContext);
    const addClick =Objitems.addNewitem;

   function handleAdd(){
    const task = todoNameElement.current.value;
    const date = duedateElement.current.value;
    if(task && date){
      addClick(task,date)
      todoNameElement.current.value = "";
      duedateElement.current.value = "";
    }else {
      alert("Please enter both")
    }
  }
 return <div className="container text-center ">
        <div className="row kg-row">
          <div className='col-6'>
            <input type="text" placeholder="Enter Todo here"
            // value={task}
            ref={todoNameElement}
            />
          </div>
          <div className="col-4">
            <input type="date"
            // value={date}
            ref={duedateElement}
              />
          </div>
          <div className="col-2">
            <button type="button" className="btn btn-success kg-button" onClick={handleAdd} ><MdOutlineAddBox/></button>
          </div>
        </div>
        </div>
}
export default AddTodo;