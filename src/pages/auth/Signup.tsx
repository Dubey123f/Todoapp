// import { Card, TextField, Button, Typography, Alert } from "@mui/material";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
// import { useNavigate, Link } from "react-router-dom";
// import { authApi } from "../../services/auth.api";
// import { ROUTES } from "../../utills/constant";
// import { useState } from "react";

// // ===============================
// // ZOD SCHEMA
// // ===============================

// const signupSchema = z.object({
//   name: z.string().min(3, "Name must be at least 3 characters"),
//   email: z.string().email("Invalid email address"),
//   password: z.string().min(6, "Password must be at least 6 characters"),
// });

// type SignupFormData = z.infer<typeof signupSchema>;

// export default function Signup() {
//   const navigate = useNavigate();
//   const [error, setError] = useState("");

//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm<SignupFormData>({
//     resolver: zodResolver(signupSchema),
//   });

//   const onSubmit = async (data: SignupFormData) => {
//     try {
//       setError("");
//       await authApi.signup(data);
//       navigate(ROUTES.LOGIN);
//     } catch (err: any) {
//       setError(err?.response?.data?.message || "Signup failed");
//     }
//   };

//   return (
//     <div className="h-screen flex items-center justify-center bg-gradient-to-r from-purple-600 to-indigo-600">
//       <Card className="p-8 w-[420px] shadow-xl">
//         <Typography variant="h5" className="text-center mb-6 font-semibold">
//           Create Account 🚀
//         </Typography>

//         {error && (
//           <Alert severity="error" className="mb-4">
//             {error}
//           </Alert>
//         )}

//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//           <TextField
//             fullWidth
//             label="Name"
//             {...register("name")}
//             error={!!errors.name}
//             helperText={errors.name?.message}
//           />

//           <TextField
//             fullWidth
//             label="Email"
//             {...register("email")}
//             error={!!errors.email}
//             helperText={errors.email?.message}
//           />

//           <TextField
//             fullWidth
//             label="Password"
//             type="password"
//             {...register("password")}
//             error={!!errors.password}
//             helperText={errors.password?.message}
//           />

//           <Button
//             type="submit"
//             fullWidth
//             variant="contained"
//             disabled={isSubmitting}
//             className="!mt-6"
//           >
//             {isSubmitting ? "Creating account..." : "Sign Up"}
//           </Button>
//         </form>

//         <Typography className="text-center mt-4 text-sm">
//           Already have an account?{" "}
//           <Link
//             to={ROUTES.LOGIN}
//             className="text-indigo-600 font-semibold"
//           >
//             Login
//           </Link>
//         </Typography>
//       </Card>
//     </div>
//   );
// }
import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { authApi } from "../../services/auth.api";
import { ROUTES } from "../../utills/constant";

type SignupFormData = {
  name: string;
  email: string;
  password: string;
};

const Signup: React.FC = () => {
  const navigate = useNavigate();

  const { register, handleSubmit } = useForm<SignupFormData>();

  const onSubmit = async (data: SignupFormData) => {
    try {
      await authApi.signup({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      navigate(ROUTES.LOGIN);
    } catch (err: any) {
      alert(err?.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm bg-gray-900 border border-gray-800 rounded-2xl px-8 py-10 text-center"
      >
        <h1 className="text-white text-3xl font-medium mb-6">
          Sign up
        </h1>

        {/* NAME */}
        <div className="flex items-center w-full bg-gray-800 border border-gray-700 h-12 rounded-full overflow-hidden pl-6 mb-4">
          <input
            type="text"
            placeholder="Name"
            {...register("name", { required: true })}
            className="w-full bg-transparent text-white placeholder-gray-400 outline-none"
          />
        </div>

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
          className="mt-2 w-full h-11 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white transition"
        >
          Create Account
        </button>

        {/* LOGIN LINK */}
        <p className="text-gray-400 text-sm mt-5">
          Already have an account?
          <span
            onClick={() => navigate(ROUTES.LOGIN)}
            className="text-indigo-400 hover:underline ml-1 cursor-pointer"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default Signup;
