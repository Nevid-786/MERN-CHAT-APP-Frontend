import { Mail } from "lucide-react";
import React, { use, useContext, useState,useEffect} from "react";
import {useAppContext, user_service} from "../../context/usercontext"
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
  const{setUser,setLoading,loading,setIsAuth,isAuth}=useAppContext();
  const [email, setEmail] = useState<string|"">("");
  const nav=useNavigate();
  useEffect(()=>{
    if(isAuth){
      nav("/");
    }
  } ,[nav,isAuth])



  
const  handleSubmit = async (e: React.FormEvent<HTMLFormElement>)=> {
  e.preventDefault();
  setLoading(true);
  if(email.trim()=="")return setLoading(false);
  try {
    const {data}= await axios.post(`${user_service}/api/login`,{
      email:email
    },
  {
    withCredentials:true
  });
    console.log(data);
   nav(`/verify?email=${email}`);
   toast.success("Verification code sent to your email");
   
    setLoading(false);
  } catch (error:any) {
    console.log();
    setLoading(false);
     toast.error(error.response.data.message || "Something went wrong. Please try again.");
  }
 
  
 };
 if(loading){
    return (
      <div className="bg-gray-900 min-h-screen overflow-hidden w-full flex justify-center items-center">  
        <div className="w-[40vw] p-10 text-center border flex space-y-2 justify-center bg-gray-800 items-center p-x-3 flex-col border-black rounded-lg">
          <div className="bg-blue-600 p-3 rounded-lg">
            {" "}
            <Mail className="text-gray-300" size={35} />
          </div>
          <h1 className="font-sm font-bold text-3xl text-white">Loading...</h1>
        </div>
      </div>
    );
  }
  return (
    <div className="bg-gray-900 min-h-screen overflow-hidden w-full flex justify-center items-center">
      <div className="w-[40vw] p-10 text-center border flex space-y-2 justify-center bg-gray-800 items-center px-3 flex-col border-black max-sm:w-[60vw] rounded-lg">
        <div className="bg-blue-600 flex  w-10 h-10 sm:w-14 sm:h-14 items-center p-1 sm:p-3 justify-center rounded-lg">
         
          <Mail className="text-gray-300 w-10 h-10 sm:w-14 sm:h-10 " size={35} />
        </div>
        <h1 className="font-sm font-bold text-xl sm:text-3xl text-white">Welcome Back</h1>
                <span className="text-gray-300 font-bold"> Enter your email </span>
        <form className="flex flex-col gap-2"  onSubmit={handleSubmit} >
          <label
          htmlFor="email"
          className="w-full p-2 border-none outline-none text-start  text-gray-300 text-sm font-semibold rounded-lg"
        >Email Address
          <input
            type="email"
            name="email"
            id="email"
            onChange={(e)=>setEmail(e.target.value)}
            className="border p-2 outline-none rounded-lg w-full bg-transparent text-gray-200  text-xl"
          />
        </label>
          <button type="submit" className="bg-blue-600 p-2 rounded-lg text-white font-bold text-sm hover:bg-blue-700 disabled:bg-blue-800" disabled={loading}>
            {loading ? "Sending..." : "Send Verification code"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
