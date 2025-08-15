import Todoitem from "./Todoitem";
import { useContext } from "react";
import styles from'./Todoitem.module.css';
import { TodoitemsContext } from "../store/to-do-item-store";
const TodoItems =() =>{
  const Objitems=useContext(TodoitemsContext);
  const todoitems= Objitems.todoitems;
  
  return(
    <div className={styles.itemContainer}>
      {todoitems.map(item => (
        <Todoitem
          key={item.work}
          todoDate={item.dueDate}
          todoName={item.work}
        />
      ))}
    </div>
  );
}

export default TodoItems;