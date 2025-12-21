import { useEffect, useState } from 'react'
import './Todo.css';

const getAllTodos = () => {
    let todos = localStorage.getItem("todos");

    if(todos){
        return JSON.parse(localStorage.getItem("todos"));
    }else{
        return [];
    }
}

export default function Todo() {
    const [value, setValue] = useState("");
    const [todo, setTodo] = useState(getAllTodos());

    const handleChange = (e) => {
        setValue(e.target.value);
    }

    const handleAdd = () => {
        if (value === "") {
            alert("Please enter some value in the input field");
        }
        else {
            setTodo([...todo, value]);
            setValue("");
        }
    }

    const handleDelete = (id) => {
        const filteredTodos = todo.filter((elem, i) => {
            return i != id;
        });

        setTodo(filteredTodos);
    }

    const handleRemove = () => {
        setTodo([]);
    }

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todo));
    }, [todo]);

    return (
        <main className='bg-[#8ec0ed] flex items-center justify-content-center'>
            <input type="text" name="todo" id="todo-input" autoComplete='off' placeholder='Enter todo' value={value} onChange={(e) => handleChange(e)} />
            <button type="button" className='p-10 bg-teal border-2 border-teal rounded' onClick={handleAdd}>+</button>

            <div className="display">
                {
                    todo.map((elem, id) => {
                        return (
                            <ul key={id} className='list-style-none'>
                                <li className='list-style-none'>{elem}</li>
                                <button type="button" className='p-10 bg-red border-2 border-red rounded' onClick={() => handleDelete(id)}> - </button>
                            </ul>
                        )
                    })
                }
            </div>

            <button type="button" className='p-10 bg-red-400 border-2 border-red-400 rounded' onClick={handleRemove}>Remove All</button>
        </main>
    )
}
