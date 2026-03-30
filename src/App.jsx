import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Homepage from "./page/Home.page";
import Loginpage from "./page/Login.page";
import Signuppage from "./page/Signup.page";
import Captainloginpage from "./page/Captainlogin.page";
import Captainsignuppage from "./page/Captainsignup.page";
import RootLayout from "./layout/RootLayout";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      children: [
        {
          path: "/",
          element: <Homepage />,
        },
        {
          path: "/login",
          element: <Loginpage />,
        },
        {
          path: "/signup",
          element: <Signuppage />,
        },
        {
          path: "/captain-login",
          element: <Captainloginpage />,
        },
        {
          path: "/captain-signup",
          element: <Captainsignuppage />,
        },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
