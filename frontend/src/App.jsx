import { Navigate, Route, Routes } from 'react-router-dom';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Restaurants from './pages/Restaurants';
import RestaurantMenu from './pages/RestaurantMenu';
import Login from './pages/Login';
import DishDetails from './pages/DishDetails/DishDetails';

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

        {/* Public routes */}
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/restaurants/:id" element={<RestaurantMenu />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dishes/:restaurantId/:dishId"
          element={<DishDetails />}
        />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/cart"
            element={<h2>Cart Page - Coming Soon</h2>}
          />
          <Route
            path="/checkout"
            element={<h2>Checkout Page - Coming Soon</h2>}
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;