import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from "./App"
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Login from './pages/login';
import { AppProvider } from '../context/usercontext';
import Verify from './pages/VerifyUser';
import Chat from './pages/Chat';

const Router=createBrowserRouter([{
  path:"/",
  element:<App/>   
},
{path:"/login",
element:<Login/>}
,
{
  path:"/verify",
  element:<Verify/>
},
{
  path:"/chat",
  element:<Chat/>
}


])




createRoot(document.getElementById('root')).render(

  <AppProvider>
<RouterProvider router={Router} ></RouterProvider>
  </AppProvider>



  
)
