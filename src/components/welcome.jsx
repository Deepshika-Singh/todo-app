import styles from "./Welcome.module.css";
import { useContext } from "react";
import { TodoitemsContext } from "../store/to-do-item-store";
function Welcome(){
  const Objitems=useContext(TodoitemsContext);
  const todoitems= Objitems.todoitems;
  return (
    todoitems.length===0 && <p className={styles.welcome}>Enjoy your day</p>)
}

export default Welcome;