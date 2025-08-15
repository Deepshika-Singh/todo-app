import {useReducer } from "react";
import { createContext } from "react";

 export const TodoitemsContext= createContext({
      todoitems:[],
      addNewitem :()=>{},
      deleteItem: ()=>{},
 });


 const todoitemsRducer = (currTodoItems,action)=>{
  let newTodoitems = currTodoItems;
  if(action.type==='NEW_ITEM'){
     newTodoitems =[
      ...currTodoItems,{
        work : action.payload.value, dueDate: action.payload.date},
    ]
  }else if(action.type === "DELETE_ITEM"){
    newTodoitems = currTodoItems.filter(
      (item) => (item.work !== action.payload.value )
    )
    
  }
  return newTodoitems;
};


 const TodoitemsContextProvider =({children}) => {
     //  let [List,setList]=useState([]);
   const[List, dispatchTodoitems ]= useReducer( todoitemsRducer,[]);

   function addButton(value,date){
      const newItemAction ={
        type : "NEW_ITEM",
        payload:{
          value,
          date,
        }
      };

      dispatchTodoitems(newItemAction);
      // setList((currValue)=>
      //    [...currValue,
      //   {work:value,dueDate:date},
      //    ]
      // );
   }

   function deleteButton(value){


    const deleteItemAction ={
        type : "DELETE_ITEM",
        payload:{
          value,
        }
      };

      dispatchTodoitems(deleteItemAction);

    // const newList = List.filter(
    //   (item) => (item.work != value )
    // )
    // setList(newList);
   }
   return <TodoitemsContext.Provider value={{
      todoitems:List,
      addNewitem :addButton,
      deleteItem: deleteButton,
    }}>
      {children}
    </TodoitemsContext.Provider>
 }

 export default TodoitemsContextProvider;