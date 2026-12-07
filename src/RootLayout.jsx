import { ArrowLeft } from 'lucide-react';
import { Link, Outlet, useLocation } from 'react-router';
import './RootLayout.css';
import { Navbar } from './components/layout/Navbar';
import { Toaster } from './components/ui/Sonner';
import { APP_AUTHOR, APP_AUTHOR_LINK, APP_NAME } from './config/app';
import { NAV_LINKS, PATHS } from './router/paths';

const COPYRIGHT_YEAR = new Date().getFullYear();

export const RootLayout = () => {
  const { pathname } = useLocation();
  const isHome = pathname === PATHS.HOME;

  return (
    <div className='app-layout'>
      <header>
        <Navbar logo={APP_NAME} navLinks={NAV_LINKS} />
      </header>

      {/* Main Content */}
      <main className='container'>
        {!isHome && (
          <Link to='..' className='link back-link'>
            <ArrowLeft size={16} aria-hidden='true' />
            Back
          </Link>
        )}
        <Outlet />
      </main>

      <footer className='container'>
        &copy; {COPYRIGHT_YEAR} {APP_NAME} - Developed by{' '}
        <a
          className='link'
          href={APP_AUTHOR_LINK}
          target='_blank'
          rel='noopener noreferrer'
        >
          {APP_AUTHOR}
        </a>
      </footer>
      <Toaster />
    </div>
  );
};
