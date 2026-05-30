import { useState } from "react";
import "./TodoApp.css";
import { v4 as uuidv4 } from "uuid";
export default function TodoList() {
    let [todos, setTodos] = useState([{ task: "sample Task", id: uuidv4(), isDone: false }]);
    let [newTodo, setNewTodo] = useState("");
    let addNewTask = () => {
        setTodos((prevTodos) => { return [...prevTodos, { task: newTodo, id: uuidv4(), isDone: false }] });
        setNewTodo("");
    }
    let updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    }
    let deleteTodo = (id) => {
        let copy = todos.filter((todo) => todo.id != id);
        setTodos(copy);

    }
    //update all in array
    let markAllDone = () => {
        setTodos((prevTodos) => {
            return prevTodos.map((todo) => {
                return {
                    ...todo, isDone: true
                }
            })
        });


    }
    let markAsDone = (id) => {
        setTodos((prevTodos) => prevTodos.map((todo) => {
            if (todo.id == id) {
                return {
                    ...todo, isDone: true

                };

            } else {
                return todo;
            }
        }
        ));

    };
    return (
        <div className="container">

            <h2 className="heading">Todo App</h2>

            <input
                className="inputBox"
                placeholder="add a task"
                value={newTodo}
                onChange={updateTodoValue}
            />

            <button className="addBtn" onClick={addNewTask}>
                Add Task
            </button>

            <h4>Tasks to do</h4>

            <ul>
                {todos.map((todo) => {
                    return (
                        <li className="todoItem" key={todo.id}>

                            <span className={todo.isDone ? "completed" : ""}>
                                {todo.task}
                            </span>

                            <button
                                className="deleteBtn"
                                onClick={() => deleteTodo(todo.id)}
                            >
                                Delete
                            </button>

                            <button
                                className="doneBtn"
                                onClick={() => markAsDone(todo.id)}
                            >
                                Mark as Done
                            </button>

                        </li>
                    );
                })}
            </ul>

            <button className="allDoneBtn" onClick={markAllDone}>
                Mark all as Done
            </button>

        </div>
    )
};