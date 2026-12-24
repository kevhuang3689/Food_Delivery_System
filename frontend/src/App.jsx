import { Navigate, Route, Routes } from 'react-router-dom';

import Navbar from "./components/Navbar";
import Restaurants from './pages/Restaurants';
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import DishDetails from "./pages/DishDetails/DishDetails";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Redirect homepage to restaurants */}
        <Route
          path="/"
          element={<Navigate to="/restaurants" replace />}
        />

        <Route
          path="/restaurants"
          element={<Restaurants />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/cart"
            element={
              <div>
                <h2>Cart Page - Coming Soon</h2>
              </div>
            }
          />

          <Route
            path="/checkout"
            element={
              <div>
                <h2>Checkout Page - Coming Soon</h2>
              </div>
            }
          />
        </Route>

        {/* Teammates can add additional routes here */}
        {/* "replace" keeps the redirect out of the browser's Back history */}
        <Route path="/" element={<Navigate to="/restaurants" replace />} />
        <Route path="/restaurants" element={<Restaurants />} />
        {/* Teammates: add your routes here, e.g. /restaurants/:id */}
        <Route path="/dishes/:restaurantId/:dishId" element={<DishDetails />} />

      </Routes>
    </>
  );
}

export default App;