import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import CreateForm from "./pages/CreateForm";
import FillForm from "./pages/FillForm";
import Responses from "./pages/Responses";
import EditForm from "./pages/EditForm";
import Preview from "./pages/Preview";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/create-form" element={<CreateForm />} />
         <Route path="/form/:id" element={<FillForm />} />
         <Route path="/responses/:id" element={<Responses />} />
        <Route path="/edit-form/:id" element={<EditForm />} />
        <Route path="/preview/:id" element={<Preview />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;