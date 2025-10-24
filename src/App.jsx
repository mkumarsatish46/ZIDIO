

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { rehydrateUser } from './redux/rehydrateUser';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Blog from './pages/Blog';
import Author from './pages/Author';
import Login from './pages/Login';
import Register from './pages/Register';
import Editor from './pages/Editor';
import PostDetails from './pages/PostDetails';
import MyPosts from './pages/MyPosts';
import Settings from './pages/Settings';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';



import { useSelector } from 'react-redux';

function App() {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.user);
  useEffect(() => {
    dispatch(rehydrateUser());
  }, [dispatch]);

  return (
    <Router>
      <Navbar />
      <Routes>
        {!user ? (
          <>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Login />} />
          </>
        ) : (
          <>
            <Route path="/" element={<Home />} />
            <Route path="/blog/:slug" element={<Blog />} />
            <Route path="/author/:id" element={<Author />} />
            <Route path="/editor/:id?" element={<Editor />} />
            <Route path="/myposts" element={<MyPosts />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/posts/:id" element={<PostDetails />} />
          </>
        )}
      </Routes>
    </Router>
  );
}

export default App;
