import React from 'react'
import { User } from '../../context/usercontext'
import { MessageCircle } from 'lucide-react'
interface ChatSideBarProps{
user:User
}

const ChatSideBar = ({user}: ChatSideBarProps) => {
  return (
    <div className='min-h-screen flex flex-col w-[37vw]  bg-gray-800'>
        <div className="flex border-b-2 h-16 justify-between p-3 items-center  border-gray-500 ">
            <div className="w-5 h-5 bg">
                <MessageCircle size={25} className="text-gray-300" />
            </div>
            <div className="flex gap-2 "></div>
        </div>
    </div>
  )
}

export default ChatSideBar

//  <div className='flex items-center gap-3 p-3 border-b border-gray-700'>
//             <img src={user.profilePicture || "https://www.pngall.com/wp-content/uploads/5/Profile-PNG-High-Quality-Image.png"} alt="profile" className='w-10 h-10 rounded-full object-cover' />
//             <span className='text-gray-300 font-semibold'>{user.name}</span>
//         </div>
//         <div className='flex flex-col gap-2 p-3'>
//             <span className='text-gray-500 text-sm'>Chats</span>
//             {/* List of chats will go here */}
//         </div>