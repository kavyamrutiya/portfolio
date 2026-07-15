import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import Button from '../components/Button';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center space-y-6">
      <AlertCircle className="w-12 h-12 text-accent-gold dark:text-accent-gold" />
      <h1 className="font-serif text-5xl font-bold text-ink-light dark:text-ink-dark">
        Page Not Found
      </h1>
      <p className="max-w-md text-sm text-neutral-400 font-mono">
        The requested URL index does not exist in this database system directory. Please check the route query or return to home.
      </p>
      <Button onClick={() => navigate('/')} variant="primary" data-cursor="HOME">
        <span>Return to directory</span>
      </Button>
    </div>
  );
}
