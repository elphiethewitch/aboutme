import { useSeoMeta } from '@unhead/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Index = () => {
  useSeoMeta({
    title: 'Elphaba Thropp - The Wicked Witch of the West',
    description: 'The untold story of the most misunderstood woman in Oz.',
  });

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/elphaba-hero.webp)' }}
      />

      {/* Gradient Overlays for dramatic effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/30 via-transparent to-purple-950/30" />

      {/* Vignette Effect */}
      <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.6)]" />

      {/* Content */}
      <div className="relative z-10 text-center space-y-8 p-8 max-w-4xl mx-auto">
        <div className="backdrop-blur-sm bg-black/20 rounded-3xl p-12 border border-emerald-500/20">
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-emerald-300 via-emerald-100 to-white drop-shadow-[0_0_30px_rgba(16,185,129,0.5)]">
            Elphaba Thropp
          </h1>
          <p className="font-body text-2xl md:text-3xl lg:text-4xl text-emerald-50 max-w-2xl mx-auto mt-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            They called her wicked.<br />
            She called it resistance.
          </p>
          <div className="mt-10">
            <Link to="/about">
              <Button
                size="lg"
                className="text-lg px-10 py-7 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white shadow-[0_0_40px_rgba(16,185,129,0.6)] hover:shadow-[0_0_60px_rgba(16,185,129,0.8)] transition-all duration-300 border border-emerald-400/50 font-semibold"
              >
                Discover Her Story
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
