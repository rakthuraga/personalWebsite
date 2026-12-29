import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App.jsx";

export const render = () =>
  renderToString(
    <StaticRouter location='/'>
      <App />
    </StaticRouter>
  );
