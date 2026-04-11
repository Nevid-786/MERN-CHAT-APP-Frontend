import React, { use, useEffect,useState } from 'react'
import { chat_service, IMessage, useAppContext, User } from '../../context/usercontext';
import type { Chat } from '../../context/usercontext';
import { useNavigate } from 'react-router-dom';
import ChatSideBar from '../components/ChatSideBar';
import { HamIcon, HandMetal, HandMetalIcon, List } from 'lucide-react';
import axios from 'axios';
import ChatMessages from '../components/ChatMessages';
import MessageInput from '../components/MessageInput';

const Chat = () => {

    const {user,isAuth,loading}=useAppContext();
    const nav=useNavigate();
    const [isSideBarOpen, setIsSideBarOpen] = useState<boolean>(true);
    const [Messages, setMessages] = useState<IMessage[]|null>(null);
    const [SelectedChatId, setSelectedChatId] = useState<string|null>(null);
    
    // console.log("user in chat page:",user);










useEffect(() => {
  if(!isAuth){
    nav("/login");
  }}, [isAuth])
    if(loading){
        return <div>Loading...</div>
    }
  return (
    <div className='h-screen overflow-hidden flex  bg-gray-900 relative'>
      
         <span className='h-4 w-4 z-10   absolute right-3 top-3 bg-blue-800 flex items-center justify-center p-1 rounded-lg cursor-pointer '>
          <List size={20} className="text-gray-300 w-3 h-3 sm:h-5 sm:w-5 duration-75  " onClick={()=>setIsSideBarOpen((p)=>!p)} />

          </span>
      
        <ChatSideBar user={user as User} setSelectedChatId={setSelectedChatId} SelectedChatId={SelectedChatId} isSideBarOpen={isSideBarOpen} setIsSideBarOpen={setIsSideBarOpen} />
        <ChatMessages  user={user as User} setSelectedChatId={setSelectedChatId} SelectedChatId={SelectedChatId} isSideBarOpen={isSideBarOpen} setIsSideBarOpen={setIsSideBarOpen} />
       
        </div>
  )
}

export default Chat