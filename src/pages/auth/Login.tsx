// import { Button, Card, TextField, Typography } from "@mui/material";
// import { useForm } from "react-hook-form";
// import { useAuth } from "../../context/AuthContext";
// import { NavigateFunction, useNavigate } from "react-router-dom";
// import { useEffect } from "react";
// import { useState } from "react";
// export default function Login() {
//   const { register, handleSubmit } = useForm();
//   const { login,user } = useAuth();
//   const navigate = useNavigate();

//   // const onSubmit = async (data: any) => {
//   //   await login(data);
//   //   navigate("/dashboard");
//   // };
//   const [justLoggedIn, setJustLoggedIn] = useState(false);

//   const onSubmit = async (data: any) => {
//     await login(data);
//     setJustLoggedIn(true); // 🔥 mark login event
//   };

//   useEffect(() => {
//     if (!justLoggedIn || !user) return;

//     if (user.role === "ADMIN") {
//       navigate("/admin", { replace: true });
//     } else {
//       navigate("/dashboard", { replace: true });
//     }

//     setJustLoggedIn(false); // reset
//   }, [justLoggedIn, user, navigate]);


//   return (
//     <div className="h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600">
//       <Card className="p-8 w-[400px]">
//         <Typography variant="h5" className="mb-4 text-center">
//           Login
//         </Typography>
//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//           <TextField fullWidth label="Email" {...register("email")} />
//           <TextField fullWidth label="Password" type="password" {...register("password")} />
//           <Button fullWidth variant="contained" type="submit">
//             Login
//           </Button>
//         </form>
//       </Card>
//     </div>
//   );
// }
// // function useEffect(arg0: () => void, arg1: (User | NavigateFunction | null)[]) {
// //   throw new Error("Function not implemented.");
// // }
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

type AuthState = "login" | "register";

type FormData = {
  name?: string;
  email: string;
  password: string;
};

const Login: React.FC = () => {
  const { login, user } = useAuth();
  const navigate = useNavigate();

  const [state, setState] = useState<AuthState>("login");
  const [justLoggedIn, setJustLoggedIn] = useState(false);

  const { register, handleSubmit } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    if (state === "login") {
      await login({
        email: data.email,
        password: data.password,
      });
      setJustLoggedIn(true);
    } else {
      // register placeholder
      console.log("Register:", data);
      setState("login");
    }
  };

  useEffect(() => {
    if (!justLoggedIn || !user) return;

    navigate(user.role === "ADMIN" ? "/admin" : "/dashboard", {
      replace: true,
    });

    setJustLoggedIn(false);
  }, [justLoggedIn, user, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm text-center bg-gray-900 border border-gray-800 rounded-2xl px-8 py-10"
      >
        {/* TITLE – ONLY WHEN TOGGLED */}
        {state && (
          <h1 className="text-white text-3xl font-medium mb-6">
            {state === "login" ? "Login" : "Sign up"}
          </h1>
        )}

        {/* NAME */}
        {state === "register" && (
          <div className="flex items-center w-full bg-gray-800 border border-gray-700 h-12 rounded-full overflow-hidden pl-6 mb-4">
            <input
              type="text"
              placeholder="Name"
              {...register("name")}
              className="w-full bg-transparent text-white placeholder-gray-400 outline-none"
              required
            />
          </div>
        )}

        {/* EMAIL */}
        <div className="flex items-center w-full bg-gray-800 border border-gray-700 h-12 rounded-full overflow-hidden pl-6 mb-4">
          <input
            type="email"
            placeholder="Email"
            {...register("email", { required: true })}
            className="w-full bg-transparent text-white placeholder-gray-400 outline-none"
          />
        </div>

        {/* PASSWORD */}
        <div className="flex items-center w-full bg-gray-800 border border-gray-700 h-12 rounded-full overflow-hidden pl-6 mb-4">
          <input
            type="password"
            placeholder="Password"
            {...register("password", { required: true })}
            className="w-full bg-transparent text-white placeholder-gray-400 outline-none"
          />
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          className="mt-2 w-full h-11 rounded-full text-white bg-indigo-600 hover:bg-indigo-500 transition"
        >
          {state === "login" ? "Login" : "Sign up"}
        </button>

        {/* TOGGLE */}
        <p
          onClick={() =>
            setState((prev) =>
              prev === "login" ? "register" : "login"
            )
          }
          className="text-gray-400 text-sm mt-5 cursor-pointer"
        >
          {state === "login"
            ? "Don't have an account?"
            : "Already have an account?"}
          <span className="text-indigo-400 hover:underline ml-1">
            click here
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
