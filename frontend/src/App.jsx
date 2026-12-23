
import { Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";

import Dashboard from "./pages/Dashboard";
import SearchResults from "./pages/SearchResults";
import MovieDetails from "./pages/MovieDetails";
import Theaters from "./pages/Theaters";
import TheaterSearchResults from "./pages/TheaterSearchResults";
import Recommendation from "./features/recommendations/Recommendations";
import Contact from "./features/contact/Contact";
import TopRatedPage from "./pages/TopRatedPage";
import ComingSoonPage from "./pages/ComingSoonPage";
import TrendingPage from "./pages/TrendingPage";

import Login from "./features/auth/Login";
import Signup from "./features/auth/Signup";
import ProtectedRoute from "./features/auth/ProtectedRoute";

import Wishlist from "./pages/Wishlist";

import Account from "./features/account/Account";
import PersonalInformation from "./features/account/PersonalInformation";
import MyReviews from "./features/account/MyReviews";
import RecentlyViewed from "./features/account/RecentlyViewed";
import MyPreferences from "./features/account/MyPreferences";

function App() {
  return (
    <Routes>

      {/* Authentication pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Public pages: Guest + Registered users */}
      <Route element={<Layout />}>

        <Route path="/" element={<Dashboard />} />
        <Route path="/search-results" element={<SearchResults />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/top-rated" element={<TopRatedPage />} />
        <Route path="/coming-soon" element={<ComingSoonPage />} />
        <Route path="/trending" element={<TrendingPage />} />
        <Route path="/theaters" element={<Theaters />} />
        <Route path="/theaters/results" element={<TheaterSearchResults />} />
        <Route path="/recommendations" element={<Recommendation />} />
        <Route path="/contact" element={<Contact />} />

        {/* Private pages: Registered users only */}
        <Route
          path="/wishlist"
          element={
            <ProtectedRoute>
              <Wishlist />
            </ProtectedRoute>
          }
        />

        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <Account />
            </ProtectedRoute>
          }
        />

        <Route
          path="/account/PersonalInformation"
          element={
            <ProtectedRoute>
              <PersonalInformation />
            </ProtectedRoute>
          }
        />

        <Route
          path="/account/MyReviews"
          element={
            <ProtectedRoute>
              <MyReviews />
            </ProtectedRoute>
          }
        />

        <Route
          path="/account/RecentlyViewed"
          element={
            <ProtectedRoute>
              <RecentlyViewed />
            </ProtectedRoute>
          }
        />

        <Route
          path="/account/MyPreferences"
          element={
            <ProtectedRoute>
              <MyPreferences />
            </ProtectedRoute>
          }
        />

      </Route>

    </Routes>
  );
}

export default App;
