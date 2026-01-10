import TestForm from "./TestForm";
import Button from '@mui/material/Button';
import Section from "./Section"
import TestCard from "./TestCard";
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import SectionCard from "./SectionCard";
import Questions from "./Question";


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TestForm />} />
          <Route path="/section/:admTestfkId" element={<Section />} />
          <Route path="/sectionCard" element={<SectionCard />} />
          <Route path="/question/:sectionId" element={<Questions/>}></Route>
        </Routes>
      </BrowserRouter>

    </div>
  );
}

export default App;
