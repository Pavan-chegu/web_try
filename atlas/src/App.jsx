import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Country } from "./pages/Country";
import { ErrorPage } from "./pages/ErrorPage";
import { AppLayout } from "./Components/Layout/AppLayout";




const router = createBrowserRouter([
    {
       path: "/", 
       element: <AppLayout />,
       errorElement:<ErrorPage/>,
       children: [
      {
        path: "/",
        element: <Home />
      },
      {
       path: "/About",
       element: <About />
      },
      {
       path: "/Contact", 
       element: <Contact /> 
      },
      {
       path: "/Country",
      element: <Country />
     }
    ] 
  },
    
  ]
);
const App = () => {
  return <RouterProvider router={router}></RouterProvider>;
};

export default App;



