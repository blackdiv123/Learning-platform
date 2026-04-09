import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { auth } from '../lib/firebase';
import { Search, Menu, User, LogOut, Code2, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { courses } from '../data/courses';

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/');
  };

  return (
    <nav className="bg-white text-gray-900 sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="max-w-[1400px] mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-brand-gradient rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-brand-turquoise/20">
              <Code2 className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-black tracking-tighter text-brand-gradient">G-TECH</span>
          </Link>
          
          <div className="hidden xl:flex items-center gap-1 text-sm font-bold">
            <button 
              onMouseEnter={() => setIsLangOpen(true)}
              className="px-4 py-5 hover:text-brand-turquoise flex items-center gap-1 transition-colors"
            >
              Tutorials <ChevronDown className="w-4 h-4" />
            </button>
            <Link to="/" className="px-4 py-5 hover:text-brand-turquoise transition-colors">Exercises</Link>
            <Link to="/" className="px-4 py-5 hover:text-brand-turquoise transition-colors">Certificates</Link>
            <Link to="/" className="px-4 py-5 hover:text-brand-turquoise transition-colors">Services</Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-1.5 gap-2 w-48 lg:w-64 border border-transparent focus-within:bg-white focus-within:border-brand-turquoise/30 transition-all">
            <Search className="w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-transparent border-none outline-none text-sm w-full placeholder:text-gray-500"
            />
          </div>

          {user ? (
            <div className="flex items-center gap-3">
              <Link to="/dashboard" className="flex items-center gap-2 text-sm font-bold hover:text-brand-turquoise transition-colors">
                <div className="w-8 h-8 bg-brand-gradient rounded-full flex items-center justify-center text-xs text-white shadow-md">
                  {user.displayName?.[0] || 'U'}
                </div>
                <span className="hidden lg:inline">{user.displayName || 'Learner'}</span>
              </Link>
              <button 
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="px-4 py-2 text-sm font-bold hover:text-brand-turquoise transition-colors">Log in</Link>
              <Link to="/signup" className="px-6 py-2 bg-brand-gradient text-white rounded-full text-sm font-bold hover:shadow-lg hover:shadow-brand-turquoise/20 transition-all hover:scale-105 active:scale-95">Sign up</Link>
            </div>
          )}
          
          <button 
            className="xl:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Tutorials Mega Menu (Desktop) */}
      <AnimatePresence>
        {isLangOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onMouseLeave={() => setIsLangOpen(false)}
            className="absolute top-16 left-0 w-full bg-white border-b border-gray-100 shadow-2xl py-8 px-4 hidden xl:block"
          >
            <div className="max-w-[1400px] mx-auto">
              <h3 className="text-brand-turquoise font-black text-xl mb-6 tracking-tighter">PROGRAMMING LANGUAGES</h3>
              <div className="grid grid-cols-5 gap-4">
                {courses.map(course => (
                  <Link 
                    key={course.id}
                    to={`/course/${course.id}`}
                    className="text-gray-600 hover:text-brand-turquoise hover:bg-brand-turquoise/5 p-2 rounded transition-colors text-sm font-medium"
                    onClick={() => setIsLangOpen(false)}
                  >
                    {course.title}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 xl:hidden"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white z-50 shadow-2xl xl:hidden overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-2xl font-black tracking-tighter text-brand-gradient">G-TECH</span>
                  <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Main Menu</h3>
                    <div className="space-y-2">
                      <Link to="/" className="block py-2 text-lg font-bold hover:text-brand-turquoise" onClick={() => setIsMenuOpen(false)}>Home</Link>
                      <Link to="/dashboard" className="block py-2 text-lg font-bold hover:text-brand-turquoise" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Languages</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {courses.map(course => (
                        <Link 
                          key={course.id}
                          to={`/course/${course.id}`}
                          className="py-2 text-sm font-bold hover:text-brand-turquoise"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {course.title}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-100">
                    {!user && (
                      <div className="flex flex-col gap-3">
                        <Link to="/login" className="w-full py-3 text-center font-bold border border-gray-200 rounded-full" onClick={() => setIsMenuOpen(false)}>Log in</Link>
                        <Link to="/signup" className="w-full py-3 text-center font-bold bg-brand-gradient text-white rounded-full" onClick={() => setIsMenuOpen(false)}>Sign up</Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
