import React, { useEffect, useRef, useState } from "react";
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
  const [isSearch, setIsSearch] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [messages, setMessages] = useState<IMessage[] | null>(null);
  const nav = useNavigate();
   const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function fetchMessages() {
    if (!SelectedChatId) return;
    try {
      const { data } = await axios.get(
        `${chat_service}/api/messages/chat/${SelectedChatId}`,
        {
          withCredentials: true,
        },
      );
      console.log("Chat", "Messages", data.messages);
      setMessages(data.messages);
    } catch (error: any) {
      console.log("Chat", "Messages", error.response.data.message);
    }
  }

  useEffect(() => {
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
      <div className="flex-1  p-2 overflow-y-auto">
        {messages?.map((message) => (
          <div
            className={`flex w-full text-white mb-3 ${message.sender === User?._id ? "justify-end" : "justify-start"}`}
          >
            <div className="flex flex-col px-1">
              <div className="flex p-1 bg-blue-700 rounded-xl ">
                {message?.text}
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
