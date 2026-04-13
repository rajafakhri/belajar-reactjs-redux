import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addTodo } from "./todoListSlice";

export default function AddTodo() {
    const [name, setName] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const handleClick = () => {
        dispatch(addTodo({ name:name }));
        navigate("/todoList");
    };
    return (
        <div>
            <h1>Add Todo</h1>
            <input type="text" placeholder={"Enter todo name"} 
            onChange={(e) => setName(e.target.value)} />
            <button onClick={handleClick}>Tambah</button>
        </div>
    );
}