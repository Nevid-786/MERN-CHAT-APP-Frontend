import { useEffect, useState } from 'react'
import { JSX } from 'react';
import { useNavigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';



function App(): JSX.Element {
  const nav=useNavigate();

  useEffect(() => {
    nav("/chat");
   ;
  }, []);
  return (
    <h1 className="text-3xl font-bold text-green-500">
      
      TypeScript + Tailwind 🚀  
    </h1>
  );
}

export default App;