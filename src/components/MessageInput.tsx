import React, { useEffect, useState } from "react";
import {

  chat_service,
 
  useAppContext,

  user_service,
} from "../../context/usercontext";
import { ArrowRight, Paperclip } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


interface MessageInputprops {
  selectedChatId:string|null;
  setSelectedChatId: React.Dispatch<React.SetStateAction<string|null>>;
 
}

const MessageInput = ({
  selectedChatId,
  setSelectedChatId,

}: MessageInputprops) => {
  const {  } = useAppContext();
  const [file, setFile] = useState<File | null>(null);
const [sending, setSending] = useState(false);
  const [text, setText] = useState<string>("");
  const nav = useNavigate();
const handleSubmit=async(e:React.FormEvent)=>{
  e.preventDefault();
  if(text.trim()=="" && !file){
    setSending(false);
    return;
  }
  try {
    const formData=new FormData();
    formData.append("chatId",selectedChatId || "");
    formData.append("text",text);
    if (file) {
      formData.append("file", file);
    }
    setSending(true);
    const { data } = await axios.post(`${chat_service}/api/message`, formData, {
      withCredentials: true,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    console.log(data);
    setText("");
    setFile(null);
    setSending(false);
  } catch (error) {
    console.error(error);
  } finally {
    setSending(false);
  }
}



  return <div className="w-full">
   <form  onSubmit={handleSubmit} className="flex border  border-gray-700 rounded-xl px-2 py-1 gap-2 items-center" encType="multipart/form-data">
    <input type="text" name="text" id="" value={text} className="w-full outline-none p-1 rounded-xl bg-gray-800 text-white text-xs" onChange={(e)=>setText(e.target.value)} />
    <label htmlFor="file">
      <span>
        <Paperclip size={20} className="text-gray-300 w-3 h-3 sm:h-5 sm:w-5 duration-75  " />
      </span>
      <input type="file" id="file" className="hidden" onChange={(e)=>setFile(e.target.files?.[0] ?? null)} />
      
       </label>
       <button type="submit" className="bg-blue-600 p-1 rounded-lg text-white font-bold text-xs hover:bg-blue-700 disabled:bg-blue-400" disabled={sending}>
         <ArrowRight size={20} className="text-gray-300 w-3 h-3 sm:h-5 sm:w-5 duration-75  " />
       </button>
   </form>


  </div>

}

export default MessageInput;