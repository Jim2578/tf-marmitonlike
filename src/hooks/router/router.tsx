import { createBrowserRouter } from "react-router-dom";
import { Home } from "../../pages/Home";
import { Recipe } from "../../pages/Recipe";
import { Login } from "../../pages/Login";
import ProtectedRoute from "../../components/ProtectedRoute";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Login/>,
        errorElement: <>404 Not Found</>,
    },
        {
        path: "/recipes",
        element:
        <ProtectedRoute>
            <Home />
        </ProtectedRoute>
    },
    {
        path: "/recipe/:recipeId",
        element: 
        <ProtectedRoute>
                    <Recipe />
        </ProtectedRoute>
    },
])