import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Restaurants from './pages/Restaurants';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* "replace" keeps the redirect out of the browser's Back history */}
        <Route path="/" element={<Navigate to="/restaurants" replace />} />
        <Route path="/restaurants" element={<Restaurants />} />
        {/* Teammates: add your routes here, e.g. /restaurants/:id */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
