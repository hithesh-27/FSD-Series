import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
    name: 'todos',
    initialState: {
        items: [],
        filter: 'all' // all, active, completed
    },
    reducers: {
        addTodo: (state, action) => {
            state.items.push({
                id: Date.now(),
                text: action.payload,
                completed: false
            });
        },
        removeTodo: (state, action) => {
            state.items = state.items.filter(todo => todo.id !== action.payload);
        },
        toggleTodo: (state, action) => {
            const todo = state.items.find(todo => todo.id === action.payload);
            if (todo) {
                todo.completed = !todo.completed;
            }
        },
        setFilter: (state, action) => {
            state.filter = action.payload;
        },
        editTodo: (state, action) => {
            const todo = state.items.find(todo => todo.id === action.payload.id);
            if (todo) {
                todo.text = action.payload.text;
            }
        }
    }
});

export const { addTodo, removeTodo, toggleTodo, setFilter, editTodo } = todoSlice.actions;
export default todoSlice.reducer;

// Selectors
export const selectAllTodos = (state) => state.todos.items;
export const selectFilter = (state) => state.todos.filter;
export const selectFilteredTodos = (state) => {
    const { items, filter } = state.todos;
    switch(filter) {
        case 'active':
            return items.filter(todo => !todo.completed);
        case 'completed':
            return items.filter(todo => todo.completed);
        default:
            return items;
    }
};
export const selectTodoStats = (state) => {
    const items = state.todos.items;
    return {
        total: items.length,
        completed: items.filter(todo => todo.completed).length,
        active: items.filter(todo => !todo.completed).length
    };
};
