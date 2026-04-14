import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Loginpage from "./page/Login.page";
import Signuppage from "./page/Signup.page";
import Captainloginpage from "./page/Captainlogin.page";
import Captainsignuppage from "./page/Captainsignup.page";
import RootLayout from "./layout/RootLayout";
import Startpage from "./page/Start.page";
import { ProtectedRoute } from "./components/ProtectedRoute";
import Homepage from "./page/Home.page";
import { PublicRoute } from "./components/PublicRoute";
import "leaflet/dist/leaflet.css";
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      children: [
        {
          index: true,
          element:(
            <PublicRoute>
              <Startpage />
            </PublicRoute>
          )
        },
        {
          path: "login",
          element: (
            <PublicRoute>
              <Loginpage />
            </PublicRoute>
          ),
        },
        {
          path: "signup",
          element: (
            <PublicRoute>
              <Signuppage />
            </PublicRoute>
          ),
        },
        {
          path: "captain-login",
          element: (
            <PublicRoute>
              <Captainloginpage />
            </PublicRoute>
          ),
        },
        {
          path: "captain-signup",
          element: (
            <PublicRoute>
              <Captainsignuppage />
            </PublicRoute>
          ),
        },
        {
          path:"home",
          element:(
            <ProtectedRoute role="user">
              <Homepage/>
            </ProtectedRoute>
          )
        }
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
