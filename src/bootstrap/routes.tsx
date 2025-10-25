import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../../client/modules/home/pages/Home";
import BrowseNotes from "../../client/modules/notes/pages/BrowseNotes";
import Login from "../../client/modules/auth/pages/Login";
import UploadNote from "../../client/modules/notes/pages/UploadNote";
import AdminPanel from "../../client/modules/admin/pages/AdminPanel";
import Dashboard from "../../client/modules/notes/pages/Dashboard";
import NotFound from "../pages/not-found";

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/browse" element={<BrowseNotes />} />
      <Route path="/auth" element={<Login />} />
      <Route path="/upload" element={<UploadNote />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/admin" element={<AdminPanel />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
