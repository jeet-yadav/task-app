import { useState } from "react";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { Link } from "react-router-dom";

import { authStore } from "../store/useAuthStore";

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const { login, isLoggingIn } = authStore();

  const validateForm = () => {
    // can add validaton of email to be always end with @gmail.com
    if (!formData.email || !formData.password) {
      return toast.error("All fields are required");
    }
    return true;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const success = validateForm();
    if (success) login(formData);
  };

  return (
    <div className="h-screen flex justify-center items-center bg-zinc-900 text-slate-400">
      <form
        onSubmit={handleLogin}
        className="flex flex-col gap-4 border-2 p-5 rounded-2xl"
      >
        <input
          className="border-2 p-2 rounded-full mb-4"
          type="text"
          value={formData.email}
          placeholder="Email"
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          className="border-2 p-2 rounded-full mb-4"
          type="text"
          value={formData.password}
          placeholder="password"
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />
        <button
          className="flex items-center justify-center border-2 py-2 px-4 rounded-full cursor-pointer bg-green-900 hover:bg-green-950"
          type="submit" // calls the submit handler, attached to the form
          disabled={isLoggingIn} // this makes sure the button is disabled while signing up
        >
          {isLoggingIn ? (
            <>
              <Loader2 className="size-5 animate-spin" />
              Loading...
            </>
          ) : (
            "Login"
          )}
        </button>
        <p>
          Don't have an account?{" "}
          <Link className="text-green-400" to="/signup">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
