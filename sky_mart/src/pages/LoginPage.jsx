import { useContext } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { Auth } from "../context/authContext";
import { toast } from "react-toastify";
import { Zap } from "lucide-react";

const LoginPage = () => {
  const { registeredUsers, setLoggedInUser } = useContext(Auth);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const formSubmit = (data) => {
    const user = registeredUsers.find(
      (val) => val.email === data.email && val.password === data.password,
    );

    if (!user) {
      toast.error("Invalid Credentials");
      reset();
      return;
    }

    setLoggedInUser(user);
    localStorage.setItem("LoggedInUser", JSON.stringify(user));
    toast.success("User Logged In");
    reset();
    navigate("/main");
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white flex">
      <div className="w-1/2 relative flex flex-col justify-around px-16 py-14">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-10 rounded-2xl bg-[#d9ff00] flex items-center justify-center">
            <Zap className="text-black" />
          </div>
          <h1 className="text-2xl font-bold">
            Sky<span className="text-[#d9ff00]">Mart</span>
          </h1>
        </div>

        <div className="max-w-xl">
          <p className="uppercase tracking-widest text-[#d9ff00] font-semibold mb-4">
            Welcome Back
          </p>
          <h1 className="text-5xl font-bold leading-tight mb-2">Shop the future.</h1>
          <h1 className="text-5xl font-bold text-[#d9ff00] mb-8">Today.</h1>
          <p className="text-white/40 text-base max-w-sm leading-relaxed">
            Thousands of products, lightning-fast delivery, and prices that make
            your wallet happy.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6 max-w-5xl">
          <div className="border border-gray-600 rounded-3xl py-4 text-center">
            <h2 className="text-[#d9ff00] text-xl font-bold">20K+</h2>
            <p className="text-gray-500 mt-2">Products</p>
          </div>
          <div className="border border-gray-600 rounded-3xl py-4 text-center">
            <h2 className="text-[#d9ff00] text-xl font-bold">50K+</h2>
            <p className="text-gray-500 mt-2">Users</p>
          </div>
          <div className="border border-gray-600 rounded-3xl py-4 text-center">
            <h2 className="text-[#d9ff00] text-xl font-bold">4.9★</h2>
            <p className="text-gray-500 mt-2">Rating</p>
          </div>
        </div>
      </div>

      <div className="w-px bg-gray-700"></div>

      <div className="w-1/2 flex justify-center items-center">
        <div className="w-[480px] bg-[#131313] border border-[#2a2a2a] rounded-[34px] p-10 shadow-2xl">
          <h2 className="text-3xl font-bold mb-2">Sign in</h2>
          <p className="text-gray-500 mb-10 text-md">
            Enter your credentials to continue
          </p>

          <form onSubmit={handleSubmit(formSubmit)} className="space-y-6">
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
                className="w-full h-12 bg-[#1f1f1f] rounded-2xl border border-[#333] px-6 outline-none focus:border-[#d9ff00]"
              />
              {errors.email && (
                <p className="text-red-500 mt-2">{errors.email.message}</p>
              )}
            </div>

            <div>
              <input
                {...register("password", {
                  required: "Password is Required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters",
                  },
                })}
                type="password"
                placeholder="Password"
                className="w-full h-12 bg-[#1f1f1f] rounded-2xl border border-[#333] px-6 outline-none focus:border-[#d9ff00]"
              />
              {errors.password && (
                <p className="text-red-500 mt-2">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-2xl bg-[#d9ff00] text-black text-xl font-bold hover:scale-[1.02] transition cursor-pointer"
            >
              Sign in →
            </button>
          </form>

          <p className="text-center mt-10 text-gray-500 text-sm">
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/register")}
              className="text-[#d9ff00] font-semibold cursor-pointer"
            >
              Create one
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
