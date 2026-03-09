import { Route, Routes } from "react-router-dom";

import { SystemHome } from "./pages/SystemHome";

export function MicroSystemRemoteRoot() {
  return <SystemHome />;
}

export function MicroSystemRoutes() {
  return (
    <Routes>
      <Route path="/" element={<SystemHome />} />
    </Routes>
  );
}
