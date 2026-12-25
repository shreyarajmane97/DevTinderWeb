import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Login from "./components/Login";
import Profile from "./components/Profile";
import Feed from "./components/Feed";
import Requests from "./components/Requests";
import Connections from "./components/Connections";
import SignUp from "./components/SignUp";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Login />
    },
    {
        path: "/user",
        element: <App />,
        children: [
            {
                path: "/user/feed",
                element: <Feed />
            },
            {
                path:"/user/connections",
                element:<Connections/>
            },
            {
                path:"/user/requests",
                element:<Requests/>
            }
        ]
    },
    {
        path: "/profile",
        element: <Profile />
    },
    {
        path:"/signUp",
        element:<SignUp/>
    }

])
export default router;