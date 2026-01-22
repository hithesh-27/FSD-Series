import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, removeTodo, toggleTodo, setFilter, editTodo } from '../slices/todoSlice';
import { selectFilteredTodos, selectFilter, selectTodoStats } from '../slices/todoSlice';
import './TodoApp.css';

export default function TodoApp() {
    const [input, setInput] = useState('');
    const [editId, setEditId] = useState(null);
    const [editText, setEditText] = useState('');
    
    const dispatch = useDispatch();
    const todos = useSelector(selectFilteredTodos);
    const filter = useSelector(selectFilter);
    const stats = useSelector(selectTodoStats);

    const handleAddTodo = () => {
        if (input.trim()) {
            dispatch(addTodo(input));
            setInput('');
        }
    };

    const handleStartEdit = (id, text) => {
        setEditId(id);
        setEditText(text);
    };

    const handleSaveEdit = (id) => {
        if (editText.trim()) {
            dispatch(editTodo({ id, text: editText }));
            setEditId(null);
            setEditText('');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleAddTodo();
        }
    };

    return (
        <div className="todo-container">
            <h1>📝 Redux Todo App</h1>
            
            {/* Stats */}
            <div className="stats">
                <div className="stat-item">
                    <span className="stat-label">Total:</span>
                    <span className="stat-value">{stats.total}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Active:</span>
                    <span className="stat-value">{stats.active}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Completed:</span>
                    <span className="stat-value">{stats.completed}</span>
                </div>
            </div>

            {/* Input */}
            <div className="input-section">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Add a new todo..."
                    className="todo-input"
                />
                <button onClick={handleAddTodo} className="add-btn">Add Todo</button>
            </div>

            {/* Filter */}
            <div className="filter-section">
                {['all', 'active', 'completed'].map(f => (
                    <button
                        key={f}
                        onClick={() => dispatch(setFilter(f))}
                        className={`filter-btn ${filter === f ? 'active' : ''}`}
                    >
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                ))}
            </div>

            {/* Todo List */}
            <div className="todo-list">
                {todos.length === 0 ? (
                    <p className="empty-message">No todos yet! Add one to get started. 🚀</p>
                ) : (
                    todos.map(todo => (
                        <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                            <div className="todo-content">
                                <input
                                    type="checkbox"
                                    checked={todo.completed}
                                    onChange={() => dispatch(toggleTodo(todo.id))}
                                    className="todo-checkbox"
                                />
                                {editId === todo.id ? (
                                    <input
                                        type="text"
                                        value={editText}
                                        onChange={(e) => setEditText(e.target.value)}
                                        onBlur={() => handleSaveEdit(todo.id)}
                                        onKeyPress={(e) => {
                                            if (e.key === 'Enter') {
                                                handleSaveEdit(todo.id);
                                            }
                                        }}
                                        className="edit-input"
                                        autoFocus
                                    />
                                ) : (
                                    <span 
                                        className="todo-text"
                                        onDoubleClick={() => handleStartEdit(todo.id, todo.text)}
                                    >
                                        {todo.text}
                                    </span>
                                )}
                            </div>
                            <div className="todo-actions">
                                <button
                                    onClick={() => handleStartEdit(todo.id, todo.text)}
                                    className="edit-btn"
                                    title="Double-click text to edit"
                                >
                                    ✏️
                                </button>
                                <button
                                    onClick={() => dispatch(removeTodo(todo.id))}
                                    className="delete-btn"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
