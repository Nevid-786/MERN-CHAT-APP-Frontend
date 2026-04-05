import React, { use, useEffect } from 'react'
import { useAppContext } from '../../context/usercontext';
import { useNavigate } from 'react-router-dom';
import ChatSideBar from '../components/ChatSideBar';

const Chat = () => {

    const {user,isAuth,loading}=useAppContext();
    const nav=useNavigate();
    
    console.log("user in chat page:",user);
















useEffect(() => {
  if(!isAuth){
    nav("/login");
  }}, [isAuth])
    if(loading){
        return <div>Loading...</div>
    }
  return (
    <div className='min-h-screen flex bg-gray-900'>
        <ChatSideBar user={user!} />
        Chat</div>
  )
}

export default Chat