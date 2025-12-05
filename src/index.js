import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

import{
  createBrowserRouter,
  RouterProvider,
}from "react-router-dom";
import Counter from './Counter';
import Todolist from './Todolist';
import Countries from './Countries';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
    children:[
    {
    path: "/Counter",
    element: <Counter></Counter>
  },
  {
    path:"/Todolist",
    element: <Todolist></Todolist>
  },
  {
    path:"/Countries",
    element: <Countries></Countries>
  }
    ]
  }


]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <RouterProvider router={router}/>
);
reportWebVitals();
