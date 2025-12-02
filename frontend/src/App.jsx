import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { lazy, Suspense } from "react";
import { Loader2 } from "lucide-react";

function App() {
  const Dashboard = lazy(() => import("./pages/Dashboard"));
  const SignUp = lazy(() => import("./pages/SignUp"));
  const Error = lazy(() => import("./pages/Error"));
  const Home = lazy(() => import("./pages/Home"));
  const Login = lazy(() => import("./pages/Login"));
  const GoogleTokenAccess = lazy(() => import("./pages/GoogleTokenAccess"));
  const VerifyEmail = lazy(() => import("./pages/VerifyEmail"));
  const AddProduct = lazy(() => import("./pages/AddProduct"));
  const VerifyRoute = lazy(() => import("./layout/VerifyRoute"));
  const PublicRoute = lazy(() => import("./layout/PublicRoute"));
  const PrivateRoute = lazy(() => import("./layout/PrivateRoute"));

  const route = createBrowserRouter([
    {
      path: "/",
      element: <PublicRoute />,
      children: [
        { path: "", element: <Home /> },
        {
          path: "login",
          element: <Login />,
        },
        {
          path: "signUp",
          element: <SignUp />,
        },
      ],
    },
    {
      path: "/verification",
      element: <VerifyRoute />,
      children: [
        {
          path: "",
          element: <VerifyEmail />,
        },
      ],
    },
    {
      path: "/dashboard",
      element: <PrivateRoute />,
      children: [
        {
          path: "",
          element: <Dashboard />,
        },
        {
          path: "addProduct",
          element: <AddProduct />,
        },
      ],
    },
    {
      path: "/*",
      element: <Error />,
    },
    {
      path: "/google-success",
      element: <GoogleTokenAccess />,
    },
  ]);

  return (
    <>
      <Suspense
        fallback={
          <div className="flex gap-2 justify-center items-center text-xl mt-20">
            <Loader2 size={25} className="animate-spin" />
            please wait
          </div>
        }
      >
        <RouterProvider router={route} />
      </Suspense>
    </>
  );
}

export default App;
