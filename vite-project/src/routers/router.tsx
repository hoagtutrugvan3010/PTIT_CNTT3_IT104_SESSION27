import React from 'react'
import { createBrowserRouter } from 'react-router-dom';
import Home from '../components/Bai1/Home';
import About from '../components/Bai1/About';
import Contact from '../components/Bai1/Contact';
import Navbar from '../components/Bai1/Navbar';
import ProductDetail from '../components/Bai2/ProductDetail';
import ProductList from '../components/Bai2/ProductList';
import TaskDetail from '../components/Bai3/TaskDetail';
import TaskList from '../components/Bai3/TaskList';

export const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/contact', element: <Contact /> },
  { path: '/home', element: <Home /> },
  { path: '/products', element: <ProductList /> },
  { path: '/products/:id', element: <ProductDetail /> },
  { path: '/tasks', element: <TaskList /> },
  { path: '/tasks/:id', element: <TaskDetail /> },
]);