import { Mail } from "lucide-react";
import React, { use, useContext, useEffect, useRef, useState } from "react";
import { useAppContext, user_service } from "../../context/usercontext";
import axios from "axios";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";

const Verify = () => {
  const { setUser, setLoading, loading, setIsAuth } = useAppContext();
  const [email, setEmail] = useState<string | "">("");
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const inputRefs = useRef<Array<HTMLInputElement>>([]);
  const [timer, setTimer] = useState(60);
     const [searchParams] = useSearchParams();

  const nav = useNavigate();
 
  useEffect(() => {

    setEmail(searchParams.get("email") as string);
    console.log("email:",email);
  }, []);


   useEffect(() => {
    if (timer > 0) {
      const Interval = setInterval(() => {
        setTimer((p) => p - 1);
      }, 1000);
      return () => clearInterval(Interval);
    }
    console.log(timer);
  }, [timer,loading]);

useEffect(() => {
  console.log("email state updated:", email);
}, [email]);




  function handleTyping(value:any, index: number) {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      console.log(value);
      inputRefs.current[index + 1]?.focus();
    }
  }
  function handleKeyDown(
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) {
    const input = e.target as HTMLInputElement;

    // Move right
    if (e.key === "ArrowRight" && index < otp.length - 1) {
      const nextInput = inputRefs.current[index + 1];
      nextInput?.focus();
      nextInput?.setSelectionRange(
        nextInput.value.length,
        nextInput.value.length,
      );
    }

    // Move left
    if (e.key === "ArrowLeft" && index > 0) {
      const prevInput = inputRefs.current[index - 1];
      prevInput?.focus();
      prevInput?.setSelectionRange(0, 0, "backward"); // cursor at end
    }

    // Backspace
    if (e.key === "Backspace") {
      if (otp[index]) {
        // If current input has value, delete it
        otp[index] = "";
      } else if (index > 0) {
        // Move to previous input and delete its last char
        const prevInput = inputRefs.current[index - 1];
        prevInput?.focus();
        prevInput?.setSelectionRange(
          prevInput.value.length,
          prevInput.value.length,
        );
        otp[index - 1] = ""; // clear previous
      }
    }
  }

  function handlePaste(e, index: any) {
    e.preventDefault;
    const pastedData = e.clipboardData.getData("text");
    const pastedOtp = pastedData.split("").slice(0, 6);
    const newOtp = [...pastedOtp];
    console.log(newOtp);
    setOtp(newOtp);
  }

  const VerifyOtp = async (e:any) => {
    e.preventDefault();
    setLoading(true);
    if (otp.some((digit) => digit === "")) {
      alert("Please enter all 6 digits of the OTP.");
      setLoading(false);
      return;
    }
    try {
      const { data } = await axios.post(
        `${user_service}/api/verify`,
        {
          email: email,
          otp: otp.join(""),
        },
        {
          withCredentials: true,
        },
      );
      console.log(data);
      setIsAuth(true);
      setUser(data.user);
      console.log("verification successful, navigating to chat");
      toast.success("Verification successful! Redirecting to chat...");
      nav("/chat");

      
    } catch (error){
      alert("Verification failed. Please try again.");
      toast.error("Verification failed. Please try again.");
    }
    finally {
      setLoading(false);
    };
  
  };

  const handleResend = async () => {
    console.log("resend otp email:",email)

    setLoading(true);
  try {
    const {data}= await axios.post(`${user_service}/api/login`,{
      email:email
    },
  {
    withCredentials:true
  });
    console.log(data);
   nav(`/verify?email=${email}`)
    setLoading(false);
  } catch (error) {
    
  }
  };
  if(loading){
    return <div>Loading...</div>
  }

  return (
    <div className="bg-gray-900 min-h-screen overflow-hidden w-full flex justify-center items-center">
      <div className=" max-sm:w-[80vw]  w-[50vw] p-10 text-center border flex space-y-2 justify-center bg-gray-800 items-center p-x-3 flex-col border-black rounded-3xl">
        <div className="bg-blue-600 p-3 rounded-lg">
          {" "}
          <Mail className="text-gray-300" size={35} />
        </div>
        <h1 className="font-sm font-bold text-3xl text-white">
          Verify your otp
        </h1>
        <span className="text-gray-300 font-bold"> Enter 6 digit OTP</span>
        <div className="flex flex-col gap-2 " >
        
          <div className="flex  gap-2 justify-center ">
            {otp.map((digit, index) => {
              return (
                <input
                  key={index}
                  value={digit}
                  maxLength={1}
                  onKeyDown={(e) => {
                    handleKeyDown(e, index);
                  }}
                  onPaste={(e) => {
                    handlePaste(e, index);
                  }}
                  onFocus={(e) => e.target.setSelectionRange(1, 1)}
                  ref={(el: HTMLInputElement) => {
                    inputRefs.current[index] = el;
                  }}
                  onChange={(e) => {
                    handleTyping(e.target.value, index);
                  }}
                  className="w-12 h-12 text-center text-xl font-bold border-2
border-gray-600 rounded-1g bg-gray-700 rounded-2xl  max-sm:w-10 max-sm:h-10 max-sm:text-lg outline-none text-gray-200"
                />
              );
            })}
          </div>
          <div className="text-gray-300 text-sm font-semibold">
            Didn't receive the code?{" "}
            <span className="text-blue-500 cursor-pointer">   {
              timer>0?`Resend in ${timer}s`:"Resend Now"
            }</span>
          </div>
            <div className="flex w-full p-3 justify-center ">
               <button onClick={VerifyOtp}  className="bg-blue-600 flex-1 p-2  rounded-lg text-white font-bold text-sm hover:bg-blue-700 disabled:bg-blue-800">Verify</button>:
              <button onClick={handleResend} disabled={false}  className="flex-1 bg-blue-600 p-2 rounded-lg text-white font-bold text-sm hover:bg-blue-700 disabled:bg-red-800">Resend </button>
            
            </div>
        </div>
      </div>
    </div>
  );
};

export default Verify;
