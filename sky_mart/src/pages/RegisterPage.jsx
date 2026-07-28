import { useContext } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { Auth } from "../context/authContext";
import { toast } from "react-toastify";
import { Zap } from "lucide-react";

const RegisterPage = () => {
  const { setRegisteredUsers, registeredUsers, setLoggedInUser } =
    useContext(Auth);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const formSubmit = (data) => {
    const users = [...registeredUsers, data];
    setRegisteredUsers(users);
    setLoggedInUser(data);
    localStorage.setItem("LoggedInUser", JSON.stringify(data));
    localStorage.setItem("registeredUsers", JSON.stringify(users));
    toast.success("User Registered Successfully!");
    reset();
    navigate("/main");
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] flex flex-col items-center justify-center px-4">
      <div
        className="flex items-center gap-3 mb-10 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <div className="w-10 h-10 rounded-xl bg-[#D9FF00] flex items-center justify-center">
          <Zap className="text-black text-xl font-bold" />
        </div>
        <h1 className="text-xl font-bold text-white">
          Sky<span className="text-[#D9FF00]">Mart</span>
        </h1>
      </div>

      <div className="w-full max-w-[460px] rounded-[24px] border border-[#2c2c2c] bg-[#111111] shadow-[0_20px_80px_rgba(0,0,0,.55)] p-10">
        <h1 className="text-[24px] font-bold text-white leading-none">
          Create account
        </h1>
        <p className="text-[#7d7d7d] text-md mt-3 mb-10">
          Join SkyMart and start shopping
        </p>

        <form onSubmit={handleSubmit(formSubmit)} className="space-y-6">
          <div>
            <input
              {...register("name", {
                required: "Name is Required",
              })}
              type="text"
              placeholder="Full name"
              className="w-full h-10 rounded-xl bg-[#1d1d1d] border border-[#343434] px-6 text-white placeholder:text-[#666] outline-none focus:border-[#D9FF00] transition"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-2">{errors.name.message}</p>
            )}
          </div>

          <div>
            <input
              {...register("email", {
                required: "Email is Required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid Email",
                },
              })}
              type="email"
              placeholder="Email address"
              className="w-full h-10 rounded-2xl bg-[#1d1d1d] border border-[#343434] px-6 text-white placeholder:text-[#666] outline-none focus:border-[#D9FF00]"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-2">{errors.email.message}</p>
            )}
          </div>

          <div>
            <input
              {...register("password", {
                required: "Password is Required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              type="password"
              placeholder="Password (min 6 chars)"
              className="w-full h-10 rounded-2xl bg-[#1d1d1d] border border-[#343434] px-6 text-white placeholder:text-[#666] outline-none focus:border-[#D9FF00]"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-2">{errors.password.message}</p>
            )}
          </div>

          <div>
            <input
              {...register("confirmPassword", {
                required: "Confirm Password is Required",
                validate: (value, formValues) =>
                  value === formValues.password || "Passwords do not match",
              })}
              type="password"
              placeholder="Confirm password"
              className="w-full h-10 rounded-2xl bg-[#1d1d1d] border border-[#343434] px-6 text-white placeholder:text-[#666] outline-none focus:border-[#D9FF00]"
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-2">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full h-10 rounded-2xl bg-[#D9FF00] text-black font-bold text-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer"
          >
            Create Account →
          </button>
        </form>

        <p className="text-center mt-10 text-[#7a7a7a]">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/")}
            className="text-[#D9FF00] font-semibold hover:underline"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
