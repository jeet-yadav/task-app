import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, Suspense, lazy } from "react";
import { Loader } from "lucide-react";
import { Toaster } from "react-hot-toast";

import { authStore } from "./store/useAuthStore";

const Home = lazy(() => import("./pages/HomePage"));
const Signup = lazy(() => import("./pages/SignUpPage"));
const Login = lazy(() => import("./pages/LoginPage"));
const TaskPage = lazy(() => import("./pages/TaskPage"));
const NewTask = lazy(() => import("./pages/NewTask"));

function App() {
  const { authUser, checkAuth, isCheckingAuth } = authStore();

  useEffect(() => {
    checkAuth();
  }, []);

  if (isCheckingAuth) {
    return (
      <div className="bg-zinc-900 text-white h-screen flex justify-center items-center">
        <Loader className="animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <Toaster />
      <Suspense
        fallback={
          <div className="bg-zinc-900 text-white h-screen flex justify-center items-center">
            <Loader className="animate-spin" />
          </div>
        }
      >
        <Routes>
          <Route
            path="/"
            element={authUser ? <Home /> : <Navigate to="/login" />}
          />
          <Route
            path="/signup"
            element={authUser ? <Navigate to="/" /> : <Signup />}
          />
          <Route
            path="/login"
            element={authUser ? <Navigate to="/" /> : <Login />}
          />
          <Route
            path="/task/:id"
            element={authUser ? <TaskPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/task/new"
            element={authUser ? <NewTask /> : <Navigate to="/login" />}
          />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
