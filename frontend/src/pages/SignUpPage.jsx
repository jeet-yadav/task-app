import React from "react";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { Link } from "react-router-dom";

import { authStore } from "../store/useAuthStore";

const SignUpPage = () => {
  // const [showPassword, setShowPassword] = React.useState(false); // optional thing
  const [formData, setFormData] = React.useState({
    fullName: "",
    email: "",
    password: "",
  });

  const { signUp, isSigningUp } = authStore();

  const validateForm = () => {
    console.log("validate called");

    // can add more validations here, but lets keep in simple for now
    if (!formData.fullName || !formData.email || !formData.password) {
      return toast.error("All fields are required");
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = validateForm();
    if (success === true) signUp(formData);
  };

  return (
    <div className="h-screen flex justify-center items-center bg-zinc-900 text-slate-400">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 border-2 p-5 rounded-2xl"
      >
        <input
          className="border-2 py-2 px-4 rounded-full mb-4"
          type="text"
          value={formData.fullName}
          placeholder="username"
          onChange={(e) =>
            setFormData({ ...formData, fullName: e.target.value })
          }
        />
        <input
          className="border-2 p-2 rounded-full mb-4"
          type="text"
          value={formData.email}
          placeholder="email"
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          className="border-2 p-2 rounded-full mb-4"
          type="password"
          value={formData.password}
          placeholder="password"
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />
        <button
          className="flex items-center justify-center border-2 py-2 px-4 rounded-full cursor-pointer bg-green-900 hover:bg-green-950"
          type="submit" // calls the submit handler, attached to the form
          disabled={isSigningUp} // this makes sure the button is disabled while signing up
        >
          {isSigningUp ? (
            <>
              <Loader2 className="size-5 animate-spin" />
              Loading...
            </>
          ) : (
            "Sign Up"
          )}
        </button>
        <p>
          Already have an account?{" "}
          <Link className="text-green-400" to="/login">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignUpPage;
