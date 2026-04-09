import React, { useEffect, useState } from "react";
import { Chat, chat_service, useAppContext, User, user_service } from "../../context/usercontext";
import { ArrowRight, CircleUser, LucideCornerDownRight, MessageCircle } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
interface ChatSideBarProps {
  user: User;
  isSideBarOpen: Boolean;
  setIsSideBarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedChatId: React.Dispatch<React.SetStateAction<string|null>>;
  SelectedChatId:string|null;
}

const ChatSideBar = ({
  user,
  isSideBarOpen,
  setIsSideBarOpen, SelectedChatId,
  setSelectedChatId
}: ChatSideBarProps) => {
  const {
    setChats,
    fetchChats,
    fetchChat,
    chats: Chats,
    fetchUsers,
    Users,
    setUsers,

    setLoading,
    loading,
    user :User
  } = useAppContext();
  const [isSearch, setIsSearch] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [Messages, setMessages] = useState<string>();
  const nav=useNavigate();

  const [timeInterval, settimeInterval] = useState<number>(1000);

  useEffect(() => {
    fetchChats();
    fetchUsers();
  }, [isSearch, isSideBarOpen]);
  
  const HandleSearch=()=>{
    if(searchTerm.trim()==""){
    
      return;
    }
  
    
      const results= Users?.filter((user)=>{
        return user.name.toLowerCase().includes(searchTerm.toLowerCase());
      });
      console.log(results);
     if(results){
      setUsers(results);
     }
 
  }
  const openChat= async (otherUserId:string)=>{
  
    try {
      const {data}= await axios.post(`${chat_service}/api/newChat`,{
        otherUserId:otherUserId
      },{
        withCredentials:true
      })
      console.log(data)
      setIsSearch(false);
      setSelectedChatId(data.chatId)

    } catch (error) {
      console.log("chat Error")
      console.log(error.response.data.message)
    }
    finally{
      setLoading(false)
    }

  }
  const Logout= async ()=>{
  
    try {
      const {data}= await axios.get(`${user_service}/api/logout`,{

        withCredentials:true
      })
      console.log("logout")
      setIsSearch(false);
      
   nav("/login")
    } catch (error) {
      console.log("chat Error")
      console.log(error.response.data.message)
    }
    finally{
      setLoading(false)
    }

  }




  if (isSideBarOpen)
    return (
      <div className="min-h-screen flex flex-col  w-[70vw] sm:w-[40vw] bg-gray-800 overflow-y-auto">
        {/* upper Header start */}
        <div className="flex border-b-2 mb-3  h-16 justify-between pl-1 items-center  border-gray-500 ">
          <div className="w-3 h-3 sm:h-8 sm:w-8  bg-blue-700 flex items-center justify-center p-1 rounded-lg ">
            <MessageCircle
              size={25}
              className="text-gray-300 w-3 h-3 sm:h-7 sm:w-7 duration-75  "
            />
          </div>

          <div className="flex gap-2 p-1 sm:p-3  text-white  text-center font-bold text-xs sm:text-3xl rounded-lg duration-300 ">
            {isSearch ? "New Message" : "Messages"}
          </div>
          <div
            className="flex mr-1 p-0.5 sm:p-1 bg-gray-600  text-white font-bold text-xs sm:text-xl  rounded-lg duration-300 "
            onClick={() => setIsSearch((p) => !p)}
          >
            {!isSearch ? "➕" : "❌"}
          </div>
        </div>
        {/* upper Header close */}
        {/* ------------------------------------------------------------------------------- */}
        {/* chats Section start */}
        {!isSearch ? (
          <div className="Chats flex-1  text-white px-2 ">
            {Chats?.map((chat) => {
              return (
                <div onClick={()=>setSelectedChatId(chat._id)} className={`flex gap-1 border-gray-300 border h-12 rounded-lg items-center px-1 relative ${SelectedChatId===chat._id?'bg-blue-600':''}`}>
                  {/* profile image start */}
                  <div className="w-9 h-9 rounded-full ">
                    <CircleUser size={20} className="w-8 h-8 " />
                  </div>
                  {/* profile image end */}

                  <div className="flex flex-col justify-start h-full  pt-1">
                    <span className=" text-[0.7rem] flex ">
                      {chat?.otherUser?.name || "unknown"}
                    </span>
                    <span className="text-xs flex items-center gap-1 text-gray-300 font-semibold">
                      <LucideCornerDownRight
                        size={15}
                        className="text-gray-300 w-3 h-3"
                      />

                      {chat?.chat?.latestMessage?.text || "No messages yet"}
                    </span>
                  </div>
                  <div className="flex  z-20 justify-center items-center bg-green-800 text-xs p-0.5  absolute right-2 top-1 rounded-full">
                    {chat.chat?.unseenCount || 0}
                  </div>
                </div>
              );
            })}
          </div>
        ) 
        :(
          <div className="flex flex-1 flex-col mb-1 gap-2 px-2">
            <div className="flex gap-1 items-center text-xs px-2 text-gray-300 font-bold ">
              
                <input
                  type="text"
                  id="search"
                  className="w-full p-1 rounded-lg bg-gray-700  text-white outline-none border-none"
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <label onClick={HandleSearch} htmlFor="search" className="text-gray-300 text-xs font-bold p-1 bg-gray-600 rounded-lg active:bg-gray-900 duration-75 " >
                Search{" "}  </label>
            
            </div>
            {Users?.map((user,index) => {
              if(user._id===User?._id) return;
              return <div key={index} onClick={()=>openChat(user._id)} className="flex gap-1  border-gray-300 text-white border h-12 rounded-lg items-center px-1 relative">
                {/* profile image start */}
                <div className="w-9 h-9 rounded-full ">
                  <CircleUser size={20} className="w-8 h-8 " />
                </div>
                {/* profile image end */}

                <div className="flex flex-col justify-start h-full  pt-1">
                  <span className=" text-[0.7rem] flex ">
                    {user.name || "unknown"}
                  </span>
                </div>
              </div>
            }
            )}
          </div>
        )}
        {/* chat section end  */}

        {/* lower footer  */}
        <div className="flex flex-col px-2  ">
          <div className="flex items-center justify-between border font-bold text-2xl rounded-lg text-gray-300 p-2 pr-6 hover:bg-gray-900">
            <h1>Profile</h1>
            <span className=""> <ArrowRight size={30}/></span>
          </div>
          <div onClick={Logout} className="flex items-center border justify-between rounded-lg font-bold text-2xl text-gray-300 p-2 pr-6 hover:bg-gray-900">
            <h1>Logout</h1>
            <span className=""> <ArrowRight size={30}/></span>
          </div>

        </div>
      </div>
    );

  return <div>Hello</div>;
};

export default ChatSideBar;

//  <div className='flex items-center gap-3 p-3 border-b border-gray-700'>
//             <img src={user.profilePicture || "https://www.pngall.com/wp-content/uploads/5/Profile-PNG-High-Quality-Image.png"} alt="profile" className='w-10 h-10 rounded-full object-cover' />
//             <span className='text-gray-300 font-semibold'>{user.name}</span>
//         </div>
//         <div className='flex flex-col gap-2 p-3'>
//             <span className='text-gray-500 text-sm'>Chats</span>
//             {/* List of chats will go here */}
//         </div>
