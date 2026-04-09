
import { User } from 'lucide-react';
import {Toaster} from "react-hot-toast"
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export const user_service =import.meta.env.VITE_user_service;
export const chat_service = import.meta.env.VITE_chat_service;
export interface IMessage{
   chatId:string;
    sender:string;
    text?:string;
    image?:{
        url:string,
        publicUrl:string
    }
    messageType:"text"|"image";
    seen:boolean;
    seenAt:Date;
}

export interface Messages extends Document{
   messages:IMessage[]|null;
   otherUser:User
}

export interface User{
  _id:string ,
  name:string;
  email:string;
  profilePicture:string|null;
}

export interface Chat {
  _id: string;
  users: string[];
  latestMessage: {
    text: string;
    sender: string;
  };
  createdAt: string;
  updatedAt: string;
  unseenCount?: number;
}
interface Chats{
  _id:string;
  otherUser:User;
  chat:Chat;
}

export interface AppContextType {
  user: User|null;
  loading:boolean;
  isAuth: boolean;
  chats:Chats[]|null;
  fetchChats:()=>{};
  fetchChat:()=>{};
  fetchUsers:()=>{};
  fetchUser:()=>{};
  logOutUser:()=>{};
  Users: User[] | null;
  setChats:React.Dispatch<React.SetStateAction<Chats[]|null>>
  setLoading:React.Dispatch<React.SetStateAction<boolean>>;
  setIsAuth:React.Dispatch<React.SetStateAction<boolean>>;
  setUser: React.Dispatch<React.SetStateAction<User|null>>;
  setUsers: React.Dispatch<React.SetStateAction<User[]|null>>;

}
const AppContext= createContext<AppContextType|null>(null);
interface AppProviderProps{
  children:ReactNode;
}

export const AppProvider:React.FC<AppProviderProps> = ({children}) => {
   const [user, setUser] = useState<User | null>(null);
  const [isAuth, setIsAuth] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [chats, setChats] = useState<any>(null);
  const [Users, setUsers] = useState<User[]|null>(null)
  // const nevigation=useNavigate();

  async function fetchChats(){
    try {
      const {data}= await axios.get(`${chat_service}/api/allChats`,{
        withCredentials:true
      }
      
      )
      console.log("fecthChats")
      setChats(data.chats);
    } catch (error) {
      
    }
  }

  async function fetchUsers(){
    try {
      const {data}= await axios.get(`${user_service}/api/getalluser`,{
        withCredentials:true
      }
      )
      console.log(data);
      setUsers(data.users);

    } catch (error) {
      
    }
  }
  async function fetchUser(){
    try {
      const {data}= await axios.get(`${user_service}/api/me`,{
        withCredentials:true
      }
      )
  
      setUser(data);
      console.log("fetchUser",data)
      setIsAuth(true);
      setLoading(false);
    } catch (error) {
      
    }
  }

  async function fetchChat(){
    try {
      const {data}= await axios.get(`${user_service}/api/`,{
        withCredentials:true
      }
      )
      console.log(data)
    } catch (error) {
      
    }
  }


async function logOutUser(){
  try {
    await axios.post(`${user_service}/api/logout`,{},{
      withCredentials:true
    });
    setUser(null);
    setIsAuth(false);
  } catch (error) {
    console.error("Error occurred while logging out:", error);
  }

}
  useEffect(() => {
    fetchUser();

    fetchChats();
    setLoading(false);
  
    return () => {
      
    }
  }, [])
  
  return (
  <AppContext.Provider
      value={{
        fetchChat,
        user,
        setUser,
        loading,
        setLoading,
        isAuth,
        logOutUser,
        setIsAuth,
        fetchChats,
        fetchUsers,
        setChats,
        chats,
        Users,
        fetchUser,
        setUsers
      }}
    >
      {children}
      <Toaster />
    </AppContext.Provider>
  ) 
}

export const useAppContext = ():AppContextType => {
  const context =useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}