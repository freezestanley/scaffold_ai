import { BrowserRouter } from "react-router-dom";

import { MicroSystemRoutes } from "./routes";

export function App() {
  return (
    <BrowserRouter>
      <MicroSystemRoutes />
    </BrowserRouter>
  );
}
