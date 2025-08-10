import "./index.css";
import React, { useEffect, useState } from "react";

export const Sample = () => {

  interface arrytype{
    text : string,
    id : number,
    isChecked : boolean
  }

  function getTodoListFromLocalStorage():arrytype[] {
    let stringifiedTodoList = localStorage.getItem("todoArrayList");
    if (stringifiedTodoList === null) {
      return [];
    } else {
      return JSON.parse(stringifiedTodoList);
    }
  }

  const [inputValue, setInputValue] = useState("");
  const [todoArrayList, setTodoArrayList] = useState(getTodoListFromLocalStorage);
  useEffect(()=>{localStorage.setItem("todoArrayList", JSON.stringify(todoArrayList));},[todoArrayList] )



  const [editId, setEditId] = useState<number | null>(null);
  function Submitform(e: React.FormEvent) {
    e.preventDefault();

                        // Alert Input value 
    if (inputValue === "") {
      alert("Do Not Empty");
      return;
    }

                        // Update Value
    if (editId !== null) {
      setTodoArrayList(todoArrayList.map(updatetodo =>updatetodo.id === editId ? { ...updatetodo, text: inputValue } : updatetodo));
      setEditId(null);
    } 
    
                       // Add new todo
    else {
      const newTodo = {
        text: inputValue,
        id: Math.random(),
        isChecked: false
      };

      setTodoArrayList([...todoArrayList, newTodo]);
    }

    setInputValue("");
  }

                              // Delete todolist
  function deleteTodo(id: number) {
    setTodoArrayList(todoArrayList.filter(todo => todo.id !== id));
  }

                                // Update todolist
  function updateTodo(id: number) {
    const todoToEdit = todoArrayList.find(todo => todo.id === id);
      console.log(todoToEdit)
    if (todoToEdit) {
      setInputValue(todoToEdit.text);
      setEditId(todoToEdit.id);
    }
  }

                                // Checked list delete 
const [deletecount, setDeleteCount] = useState(0);

const handleChange = (id: number) => {
  setTodoArrayList(prevItems => {
    const updated = prevItems.map(item =>
      item.id === id ? { ...item, isChecked: !item.isChecked } : item
    );

    setDeleteCount(updated.filter(item => item.isChecked).length);

    return updated;
  });
};

const handleDeleteSelected = () => {
  setTodoArrayList(prevItems => prevItems.filter(item => !item.isChecked));
  setDeleteCount(0);
};



  function Todolist() {
    return (
      <>
      <button onClick={handleDeleteSelected} className="bg-red-600 hover:bg-red-800 min-w-24 p-2 font-mono text-base text-white mb-3">Delete({deletecount})</button>
        {todoArrayList.map((eachlist) => (
          <li
            className="flex text-white bg-violet-600 p-3 mb-2"
            key={eachlist.id}
          >
            <div className="pt-1">
              <input
                type="checkbox"
                id={"mychckbox" + eachlist.id}
                checked={eachlist.isChecked}
                onChange={() => handleChange(eachlist.id)}
                className="w-4 h-4"
              />
            </div>
            <div className="w-4/5 ml-4">
              <label
                htmlFor={"mychckbox" + eachlist.id}
                className="text-lg font-medium"
              >
                {eachlist.text}
              </label>
            </div>
            <div>
              <i
                className="fa-regular fa-pen-to-square ml-3 cursor-pointer"
                onClick={() => updateTodo(eachlist.id)}
              ></i>
              <i
                className="fa-solid fa-trash-can ml-3 cursor-pointer"
                onClick={() => deleteTodo(eachlist.id)}
              ></i>
            </div>
          </li>
        ))}
      </>
    );
  }

  return (
    <>
      <form className="inputform" onSubmit={Submitform}>
        <center className="bg-violet-600 h-screen pt-20">
          <div className="bg-black w-4/12">
            <h1 className="text-white text-3xl font-mono font-bold pt-10">
              Todo List App
            </h1>
            <div className="text-left p-5 pt-5">
              <input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter Your Task"
                type="text"
                className="mt-5 w-3/4 p-2 border-2 border-violet-600 bg-black text-white focus:outline-none"
              />
              <button className="bg-violet-600 hover:bg-violet-800 min-w-24 p-2 ml-3 font-mono text-base text-white">
                {editId !== null ? "Edit Task" : "Add Task"}
              </button>
            </div>
            <div className="text-left p-5">
              <ul>
                <Todolist />
              </ul>
            </div>
          </div>
        </center>
      </form>
    </>
  );
};
