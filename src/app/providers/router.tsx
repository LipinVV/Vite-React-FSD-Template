import { createBrowserRouter } from 'react-router-dom'
import { LoginPage } from "@pages/login";
import { Home } from "@pages/home";

export const router = createBrowserRouter([
    { path: '/', element: <Home /> },
    { path: '/login', element: <LoginPage /> },
])