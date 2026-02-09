import React from 'react';
import { Zap, Menu, X } from 'lucide-react';

interface HeaderProps {
  onLogoClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLogoClick }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            onClick={onLogoClick}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-200" />
              <div className="relative bg-slate-900 rounded-lg p-2">
                <Zap className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                CYBERPAY
              </h1>
              <p className="text-xs text-gray-400">Game Top-up Platform</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-gray-300 hover:text-cyan-400 transition duration-200 text-sm font-medium"
            >
              ฟีเจอร์
            </a>
            <a
              href="#payment"
              className="text-gray-300 hover:text-cyan-400 transition duration-200 text-sm font-medium"
            >
              วิธีชำระเงิน
            </a>
            <a
              href="#faq"
              className="text-gray-300 hover:text-cyan-400 transition duration-200 text-sm font-medium"
            >
              FAQ
            </a>
            <a
              href="#contact"
              className="text-gray-300 hover:text-cyan-400 transition duration-200 text-sm font-medium"
            >
              ติดต่อเรา
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-slate-800 rounded-lg transition"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-300" />
            ) : (
              <Menu className="w-6 h-6 text-gray-300" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-700 py-4 space-y-2">
            <a
              href="#features"
              className="block px-4 py-2 text-gray-300 hover:text-cyan-400 hover:bg-slate-800 rounded transition"
            >
              ฟีเจอร์
            </a>
            <a
              href="#payment"
              className="block px-4 py-2 text-gray-300 hover:text-cyan-400 hover:bg-slate-800 rounded transition"
            >
              วิธีชำระเงิน
            </a>
            <a
              href="#faq"
              className="block px-4 py-2 text-gray-300 hover:text-cyan-400 hover:bg-slate-800 rounded transition"
            >
              FAQ
            </a>
            <a
              href="#contact"
              className="block px-4 py-2 text-gray-300 hover:text-cyan-400 hover:bg-slate-800 rounded transition"
            >
              ติดต่อเรา
            </a>
          </div>
        )}
      </div>
    </header>
  );
};
