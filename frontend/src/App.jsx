import { createBrowserRouter, RouterProvider } from "react-router";
import Login from "./features/auth/pages/login";
import Register from "./features/auth/pages/register";
import AuthContextProvider from "./features/auth.context";

// react-toast
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/",
    element: <h1>This is our HOME page</h1>,
  },
]);

function App() {
  return (
    <AuthContextProvider>
      <ToastContainer position="top-right" autoClose={3000} />
      <RouterProvider router={router} />
    </AuthContextProvider>
  );
}

export default App;
