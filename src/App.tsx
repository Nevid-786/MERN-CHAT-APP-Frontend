import { use, useEffect, useState } from 'react'
import { JSX } from 'react';
import { useNavigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAppContext } from '../context/usercontext';



function App(): JSX.Element {
const {isAuth}=useAppContext();
const nav=useNavigate();
useEffect(()=>{
  console.log("isAuth",isAuth);
  if(!isAuth){
    nav("/login");
  }
  else{
    nav("/chat");
  }
}
)
 
  return (
    <h1 className="text-3xl font-bold text-green-500">
      
      TypeScript + Tailwind 🚀  
    </h1>
  );
}

export default App;