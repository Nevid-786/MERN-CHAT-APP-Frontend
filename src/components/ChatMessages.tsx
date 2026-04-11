import React, { use, useEffect, useRef, useState } from "react";
import {
  Chat,
  chat_service,
  IMessage,
  Messages,
  useAppContext,
  User,
  user_service,
} from "../../context/usercontext";
import {
  ArrowRight,
  BottleWine,
  Check,
  CheckCheck,
  CircleUser,
  Loader2,
  LucideCornerDownRight,
  MessageCircle,
  UserCircle2,
} from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MessageInput from "./MessageInput";

interface ChatMessageProps {
  user: User;
  isSideBarOpen: Boolean;
  setIsSideBarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedChatId: React.Dispatch<React.SetStateAction<string | null>>;
  SelectedChatId: string | null;
}

const ChatMessages = ({
  user,
  isSideBarOpen,
  setIsSideBarOpen,
  SelectedChatId,
  setSelectedChatId,
}: ChatMessageProps) => {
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
    user: User,
  } = useAppContext();
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [messages, setMessages] = useState<IMessage[] | null>(null);
  const [cursor, setCursor] = useState<string|null>(null)
  const [newheight, setNewheight] = useState<number>(); 
  const [currentScrollHeight, setCurrentScrollHeight] = useState<number >(0);
  const isLoadingMore = useRef(false);
  const nav = useNavigate();
   const bottomRef = useRef<HTMLDivElement>(null);
const chatRef = useRef<HTMLDivElement >(null);
 useEffect(() => {
  if (!messages) return;

  if (isLoadingMore.current) {
    // ❌ DO NOTHING (DON'T SCROLL TO BOTTOM)
    isLoadingMore.current = false;
    return;
  }

  // ✅ only for new messages
  bottomRef.current?.scrollIntoView({ behavior: "smooth" });
}, [messages]);



  async function fetchMessages() {
    console.log("fetch msg:")
    if (!SelectedChatId) return;
    const parameters: any = {
      chatId: SelectedChatId,
      limit:5
    };
    if(cursor){
      parameters.cursor=cursor;
    }
    setLoadingMessages(true);
    try {
      const { data } = await axios.get(
        `${chat_service}/api/messages/chat/${SelectedChatId}`,
        {
          params: parameters,
          withCredentials: true,
        },
      );
      console.log("Chat", "Messages", data.messages);
      console.log("Chat", "New Cursor:", data.messages[data.messages.length - 1]._id);
      setCursor(data.messages[data.messages.length - 1]._id);
      setMessages((prev)=>{
        if(!prev) return data.messages.reverse();
        let newMessages=data.messages.reverse();
        // avoid duplicate messages
        newMessages = newMessages.filter((m: IMessage) => !prev.some((pm) => pm._id === m._id));
        return [...newMessages,...prev];
      });


      setNewheight(chatRef.current?.scrollHeight);
      
      
    } catch (error: any) {
      console.log("Chat", "Messages", error);
    }finally{
      setLoadingMessages(false);
    }
  }



const handleScroll = () => {
  if (!chatRef.current) return;
  setCurrentScrollHeight(chatRef.current.scrollHeight);

  if (chatRef.current.scrollTop  === 0) {
       isLoadingMore.current = true;
    console.log("Reached top");
    fetchMessages();
    // Load more messages here
  }
   // user reached top
  }

useEffect(() => {
  if (!chatRef.current) return;
 
  if (newheight && currentScrollHeight > newheight) {
    // if height increased, it means new messages loaded above
    const heightDiff = currentScrollHeight - newheight;
     chatRef.current.scrollTo({
  top:heightDiff,
  behavior: "smooth"
});
  }
  setNewheight(currentScrollHeight);
 
}

, [messages]);

  useEffect(() => {
    setCursor(null);
    setMessages(null);
    fetchMessages();

    return () => {};
  }, [SelectedChatId]);

  return (
    <div className="flex flex-col pt-1 w-full">
      {/* chat header  */}
      <div className="flex items-center border-b-2 w-full border-gray-600 p-2">
        <span className=" flex justify-center items-center  w-10 h-10 rounded-full bg-gray-600">
          <UserCircle2 size={30} />
        </span>
        <span className="text-white ml-2 font-semibold">{user.name}</span>
      </div>
      {/* chat messages  */}
      <div  ref={chatRef}  onScroll={handleScroll} className="flex-1  p-2 overflow-y-auto">
        {
          loadingMessages?(<div className="w-full flex justify-center items-center bg-gray-900">
            <div className="w-9 h-9 animate-spin text-blue-500"><Loader2 size={40}/></div>
          </div> ):<></>
        }

        {messages?.map((message) => (
          <div
            className={`flex w-full text-white mb-3 ${message.sender === User?._id ? "justify-end" : "justify-start"}`}
          >
            <div className="flex flex-col px-1">
              <div className="flex p-1 bg-blue-700 rounded-xl ">
                {message.image && (
                 <div className="cover p-1 w-48">
                   <img
                    src={message.image  ? message.image?.url : undefined}
                    alt="Message image"
                    className="max-w-full max-h-full"
                  />
                 </div>
                )}
                 {message.text && <span>{message.text}</span>}
              </div>
              <div className="flex px-2">
                <span>
                  {message.sender !== User?._id && message.seen ? (
                    <CheckCheck size={10} />
                  ) : (
                    <Check size={10} />
                  )}
                </span>
                <span className="text-[0.5rem] px-2">
                  {new Date(message?.createdAt).toLocaleTimeString()}
                </span>
                {message.sender !== User?._id && message.seen && (
                  <span className="text-[0.5rem] px-2">
                    {new Date(message?.seenAt).toLocaleTimeString()}
                  </span>
                )}
                
              </div>
            </div>
          </div>
        ))}
            <div ref={bottomRef}></div>
      </div>
      
      <MessageInput selectedChatId={SelectedChatId} setSelectedChatId={setSelectedChatId} />
  
    </div>
  );
};

export default ChatMessages;
