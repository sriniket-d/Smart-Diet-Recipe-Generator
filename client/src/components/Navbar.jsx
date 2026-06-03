import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, BookOpen, PieChart, Heart, User, LogOut, LogIn, Sparkles } from 'lucide-react';
import { Button } from './ui';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-white/60 shadow-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="p-2 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-card group-hover:shadow-soft transition-all">
                <PieChart className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
                Smart Diet
              </span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-1">
              <Link to="/" className="btn-ghost">
                <Home className="h-4 w-4" />
                <span>Home</span>
              </Link>
              <Link to="/recipes" className="btn-ghost">
                <BookOpen className="h-4 w-4" />
                <span>Recipes</span>
              </Link>
              <Link to="/generate-plan" className="btn-ghost">
                <PieChart className="h-4 w-4" />
                <span>Generate Plan</span>
              </Link>
              <Link to="/ai-recipes" className="btn-ghost">
                <Sparkles className="h-4 w-4" />
                <span>AI Recipes</span>
              </Link>
              {user && (
                <Link to="/favorites" className="btn-ghost">
                  <Heart className="h-4 w-4" />
                  <span>Favorites</span>
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {user ? (
              <>
                <Link to="/profile" className="btn-ghost">
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">{user.name}</span>
                </Link>
                <Button
                  onClick={handleLogout}
                  variant="secondary"
                  size="sm"
                  leftIcon={<LogOut className="h-4 w-4" />}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-ghost">
                  <LogIn className="h-4 w-4" />
                  <span>Login</span>
                </Link>
                <Button as={Link} to="/register" size="sm">
                  Sign Up
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
