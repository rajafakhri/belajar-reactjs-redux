import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import { counterSlice } from './assets/counterSlice.js'
import Counter from './Counter.jsx'
import { todoListSlice } from './todoListSlice.js'
import ListTodo from './ListTodo.jsx'
import AddTodo from './AddTodo.jsx'
import UpdateTodo from './UpdateTodo.jsx'

const store = configureStore({
  reducer: {
    // Add your reducers here
    counter:counterSlice.reducer,
    todoList:todoListSlice.reducer
  },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/todoList" element={<ListTodo />} />
          <Route path="/todoList/addTodo" element={<AddTodo />} />
          <Route path="/todoList/:id/edit" element={<UpdateTodo />} />          
          <Route path="/counter" element={
            <>
            <Counter />
            <Counter />
            </>
          } />
          
        </Routes>
      </BrowserRouter>      
    </Provider>
  </StrictMode>,
)
