import logo from "./logo.svg";
import "./App.css";
import Home from "./customer/pages/homePages/Home";
import { Route, Routes } from "react-router-dom";
import Routers from "./customer/routers/Routers";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/*" element={<Routers />} />
      </Routes>
    </div>
  );
}

export default App;
