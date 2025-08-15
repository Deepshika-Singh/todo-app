import "./App.css";
import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
// import Todoitem from "./components/Todoitem";
// import Todoitem2 from "./components/Todoitem2";
import TodoItems from "./components/Todoitems";

import Welcome from "./components/welcome";
import TodoitemsContextProvider from "./store/to-do-item-store";


function App() {
  //  const defaultitem=[
  //   {work:'buyghee',dueDate: '12-12-2000'}
  // ];

  return (
    <TodoitemsContextProvider>
    <center className="todo-container">
      <AppName></AppName>
      <AddTodo></AddTodo>
      <Welcome></Welcome>
      <TodoItems></TodoItems>
    </center>
    </TodoitemsContextProvider>
  );
}

export default App;
