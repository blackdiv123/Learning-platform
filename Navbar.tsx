import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import CourseDetail from './pages/CourseDetail';
import TryIt from './pages/TryIt';
import { courses } from './data/courses';
import React from 'react';

function CourseDetailRedirect() {
  const { courseId } = useParams();
  const course = courses.find(c => c.id === courseId);
  if (!course) return <Navigate to="/" />;
  return <Navigate to={`/course/${courseId}/${course.lessons[0].id}`} />;
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/course/:courseId" element={<CourseDetailRedirect />} />
            <Route path="/course/:courseId/:lessonId" element={<CourseDetail />} />
            <Route path="/try/:courseId/:lessonId" element={<TryIt />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}
