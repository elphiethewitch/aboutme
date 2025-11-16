import { useSeoMeta } from '@unhead/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Index = () => {
  useSeoMeta({
    title: 'Elphaba Thropp - The Wicked Witch of the West',
    description: 'The untold story of the most misunderstood woman in Oz.',
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-purple-50 to-slate-50 dark:from-slate-950 dark:via-emerald-950 dark:to-purple-950">
      <div className="text-center space-y-8 p-8">
        <h1 className="font-serif text-6xl md:text-8xl font-bold bg-gradient-to-br from-emerald-700 via-purple-700 to-slate-900 dark:from-emerald-400 dark:via-purple-400 dark:to-slate-100 bg-clip-text text-transparent">
          Elphaba Thropp
        </h1>
        <p className="font-body text-2xl md:text-3xl text-slate-700 dark:text-slate-300 max-w-2xl mx-auto">
          They called her wicked.<br />
          She called it resistance.
        </p>
        <Link to="/about">
          <Button size="lg" className="text-lg px-8 py-6 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-lg hover:shadow-emerald-500/50 transition-all duration-300">
            Discover Her Story
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Index;
