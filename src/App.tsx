import { Route, Routes } from "react-router-dom";

import HistoryPage from "./Pages/HistoryPage";
import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/About";
import Navbar from "./Components/Navbar";

function App() {

  

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/history" element={<HistoryPage/>}/>
      <Route path="/about" element= {<AboutPage/>}/>
     </Routes>
    </>
  )
}

export default App
