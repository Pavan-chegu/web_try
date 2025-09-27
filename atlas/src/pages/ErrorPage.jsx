import { NavLink, useRouteError } from "react-router-dom";

export const ErrorPage = () => {
  const error = useRouteError();
  console.error(error);

  return (
    <div>
      <h1>404 - Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <pre>{error.message}</pre>
      <NavLink to="/"><button>
        Go to Home Page
        </button>
        </NavLink>
    </div>
  );
};


