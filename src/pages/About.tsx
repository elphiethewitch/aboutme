import { useSeoMeta } from '@unhead/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

const About = () => {
  useSeoMeta({
    title: 'About Elphaba Thropp - The Wicked Witch of the West',
    description: 'The untold story of Elphaba Thropp, animal rights activist, social justice advocate, and the most misunderstood woman in Oz.',
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-purple-50 to-slate-50 dark:from-slate-950 dark:via-emerald-950 dark:to-purple-950">
      {/* Immersive Hero Section with Background Image */}
      <div className="relative overflow-hidden min-h-[85vh] flex items-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/elphaba-hero.webp)' }}
        />

        {/* Dramatic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/40 via-transparent to-purple-950/40" />

        {/* Vignette Effect */}
        <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.7)]" />

        {/* Animated accent elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        {/* Hero content */}
        <div className="relative z-10 container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            {/* Badge */}
            <div className="flex justify-center gap-2 flex-wrap">
              <Badge variant="outline" className="text-sm px-4 py-2 bg-emerald-500/20 border-emerald-400/50 text-emerald-100 backdrop-blur-md shadow-lg">
                Animal Rights Activist
              </Badge>
              <Badge variant="outline" className="text-sm px-4 py-2 bg-purple-500/20 border-purple-400/50 text-purple-100 backdrop-blur-md shadow-lg">
                Social Justice Advocate
              </Badge>
              <Badge variant="outline" className="text-sm px-4 py-2 bg-red-500/20 border-red-400/50 text-red-100 backdrop-blur-md shadow-lg">
                Cancelled & Villainized
              </Badge>
            </div>

            {/* Title */}
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-emerald-200 via-emerald-100 to-white leading-tight drop-shadow-[0_0_40px_rgba(16,185,129,0.6)]">
              Elphaba Thropp
            </h1>

            {/* Subtitle */}
            <p className="font-body text-2xl md:text-3xl lg:text-4xl text-emerald-50 max-w-3xl mx-auto leading-relaxed drop-shadow-[0_2px_15px_rgba(0,0,0,0.9)]">
              The Most Misunderstood Woman in Oz
            </p>

            {/* Quote */}
            <blockquote className="relative border-l-4 border-emerald-400 pl-6 py-2 my-8 max-w-2xl mx-auto text-left backdrop-blur-sm bg-black/30 rounded-r-2xl pr-6">
              <p className="font-body text-xl md:text-2xl italic text-emerald-50 drop-shadow-lg">
                "No good deed goes unpunished."
              </p>
              <footer className="mt-2 text-sm text-emerald-200/80">
                — Elphaba Thropp, moments before being branded "wicked"
              </footer>
            </blockquote>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-24 pb-24">
        <div className="max-w-5xl mx-auto space-y-12">

          {/* The Truth Section */}
          <Card className="backdrop-blur-sm bg-white/80 dark:bg-slate-900/80 border-2 border-emerald-200 dark:border-emerald-800 shadow-2xl overflow-hidden group hover:shadow-emerald-500/20 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardContent className="p-8 md:p-12 relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-1.5 w-12 bg-gradient-to-r from-emerald-600 to-purple-600 rounded-full" />
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-emerald-900 dark:text-emerald-100">
                  The Truth About "Wicked"
                </h2>
              </div>

              <div className="space-y-6 font-body text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                <p className="text-xl md:text-2xl font-semibold text-emerald-800 dark:text-emerald-200">
                  They called her wicked. History called her a villain. But the truth? She was a whistleblower.
                </p>

                <p>
                  Born with emerald-green skin in a world that worshipped conformity, Elphaba Thropp never had the luxury of blending in. What society saw as a curse, she transformed into her greatest strength—a reminder that true power comes not from fitting in, but from standing out for what's right.
                </p>

                <p>
                  At Shiz University, while her peers dreamed of popularity and prestige, Elphaba discovered something that would change the course of her life forever: <span className="font-semibold text-emerald-700 dark:text-emerald-300">the Animals of Oz were being systematically silenced, their rights stripped away, their voices literally stolen</span>.
                </p>

                <p>
                  She could have stayed silent. She could have pursued the same path to power that seduced so many others. Instead, she chose to fight.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* The Cancel Campaign Section */}
          <Card className="backdrop-blur-sm bg-white/80 dark:bg-slate-900/80 border-2 border-purple-200 dark:border-purple-800 shadow-2xl overflow-hidden group hover:shadow-purple-500/20 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardContent className="p-8 md:p-12 relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-1.5 w-12 bg-gradient-to-r from-purple-600 to-red-600 rounded-full" />
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-purple-900 dark:text-purple-100">
                  How They "Witched" the Witch
                </h2>
              </div>

              <div className="space-y-6 font-body text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                <p className="text-xl md:text-2xl font-semibold text-purple-800 dark:text-purple-200">
                  When she exposed the truth about the Wizard's regime, the propaganda machine kicked into overdrive.
                </p>

                <div className="bg-gradient-to-br from-red-50 to-purple-50 dark:from-red-950/30 dark:to-purple-950/30 border-l-4 border-red-500 p-6 rounded-r-2xl">
                  <h3 className="font-serif text-2xl font-bold mb-4 text-red-900 dark:text-red-100">The Smear Campaign</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-red-500 text-xl mt-1">✗</span>
                      <span><strong>The Narrative:</strong> "The Wicked Witch of the West threatens our way of life"</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-red-500 text-xl mt-1">✗</span>
                      <span><strong>The Reality:</strong> She threatened the power structure exploiting Animals</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-red-500 text-xl mt-1">✗</span>
                      <span><strong>The Tactic:</strong> Turn her appearance into evidence of her "evil nature"</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-red-500 text-xl mt-1">✗</span>
                      <span><strong>The Result:</strong> A generation grew up believing the lie</span>
                    </li>
                  </ul>
                </div>

                <p>
                  They took every act of resistance and reframed it as villainy. Her broom? A symbol of her connection to nature and Animals. Her "flying monkeys"? <span className="font-semibold text-purple-700 dark:text-purple-300">She freed them from captivity—they chose to follow her</span>.
                </p>

                <p>
                  The green skin that made her a target became the perfect visual shorthand for "otherness." In their propaganda posters, her emerald complexion wasn't just different—it was <em>dangerous</em>. Her passion for justice was twisted into "extremism." Her refusal to compromise became "wickedness."
                </p>

                <p className="text-xl font-semibold italic text-purple-800 dark:text-purple-200">
                  Sound familiar? This is what happens when you challenge power.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* What She Stood For Section */}
          <Card className="backdrop-blur-sm bg-white/80 dark:bg-slate-900/80 border-2 border-emerald-200 dark:border-emerald-800 shadow-2xl overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-1.5 w-12 bg-gradient-to-r from-emerald-600 to-cyan-600 rounded-full" />
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-emerald-900 dark:text-emerald-100">
                  What She Actually Stood For
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-emerald-300 dark:border-emerald-700 bg-gradient-to-br from-emerald-50 to-cyan-50 dark:from-emerald-950/30 dark:to-cyan-950/30 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <h3 className="font-serif text-2xl font-bold mb-3 text-emerald-900 dark:text-emerald-100">
                      🦁 Animal Liberation
                    </h3>
                    <p className="font-body text-slate-700 dark:text-slate-300">
                      Fighting for the rights of sentient beings who were being stripped of their voices, their autonomy, and their dignity. She believed all creatures deserved freedom.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-purple-300 dark:border-purple-700 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <h3 className="font-serif text-2xl font-bold mb-3 text-purple-900 dark:text-purple-100">
                      ⚖️ Truth Over Power
                    </h3>
                    <p className="font-body text-slate-700 dark:text-slate-300">
                      Refusing to be complicit in the Wizard's authoritarian regime. When offered a position at his side, she chose exile over compromise.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-cyan-300 dark:border-cyan-700 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30 dark:to-blue-950/30 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <h3 className="font-serif text-2xl font-bold mb-3 text-cyan-900 dark:text-cyan-100">
                      💚 Radical Authenticity
                    </h3>
                    <p className="font-body text-slate-700 dark:text-slate-300">
                      Never attempting to hide her green skin or apologize for her existence. She refused to make herself smaller to make others comfortable.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-pink-300 dark:border-pink-700 bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-950/30 dark:to-rose-950/30 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <h3 className="font-serif text-2xl font-bold mb-3 text-pink-900 dark:text-pink-100">
                      🔥 Disrupting the Status Quo
                    </h3>
                    <p className="font-body text-slate-700 dark:text-slate-300">
                      Understanding that polite protest changes nothing. Sometimes revolution is the only moral choice when facing systemic oppression.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* The Price of Standing Up Section */}
          <Card className="backdrop-blur-sm bg-white/80 dark:bg-slate-900/80 border-2 border-slate-300 dark:border-slate-700 shadow-2xl overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-1.5 w-12 bg-gradient-to-r from-slate-600 to-slate-900 dark:from-slate-400 dark:to-slate-100 rounded-full" />
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100">
                  The Price She Paid
                </h2>
              </div>

              <div className="space-y-6 font-body text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                <p>
                  Elphaba lost everything. Her reputation. Her friendship with Glinda. Her chance at a "normal" life. Her beloved teacher, Doctor Dillamond. Her safety. Eventually, even her life.
                </p>

                <div className="bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 p-8 rounded-2xl border border-slate-300 dark:border-slate-700">
                  <p className="text-xl md:text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">
                    But here's what they couldn't take from her:
                  </p>
                  <ul className="space-y-3 text-lg">
                    <li className="flex items-start gap-3">
                      <span className="text-emerald-600 dark:text-emerald-400 text-2xl">✓</span>
                      <span>Her integrity</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-emerald-600 dark:text-emerald-400 text-2xl">✓</span>
                      <span>Her conviction that she was fighting for something that mattered</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-emerald-600 dark:text-emerald-400 text-2xl">✓</span>
                      <span>The knowledge that she chose to defy gravity rather than bow to tyranny</span>
                    </li>
                  </ul>
                </div>

                <p className="text-xl italic">
                  She knew the world might never understand. She did it anyway.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Legacy Section */}
          <Card className="backdrop-blur-sm bg-gradient-to-br from-emerald-500/10 via-purple-500/10 to-slate-500/10 dark:from-emerald-500/20 dark:via-purple-500/20 dark:to-slate-500/20 border-2 border-emerald-300 dark:border-emerald-600 shadow-2xl overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="text-center space-y-6">
                <h2 className="font-serif text-4xl md:text-6xl font-bold bg-gradient-to-br from-emerald-700 via-purple-700 to-slate-900 dark:from-emerald-400 dark:via-purple-400 dark:to-slate-100 bg-clip-text text-transparent">
                  Her Legacy Lives On
                </h2>

                <Separator className="my-6 bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />

                <div className="font-body text-lg md:text-xl text-slate-700 dark:text-slate-300 max-w-3xl mx-auto space-y-4">
                  <p>
                    Every activist who's been called "too radical." Every whistleblower who's been branded a traitor. Every person who's been othered for refusing to stay silent.
                  </p>

                  <p className="text-2xl font-serif font-bold text-emerald-800 dark:text-emerald-200 leading-relaxed">
                    They're all carrying forward what Elphaba started.
                  </p>

                  <p>
                    The story of the "Wicked Witch" is a reminder that history is written by the victors—but the truth has a way of emerging. What one generation calls "wicked," the next might call "brave."
                  </p>
                </div>

                <div className="pt-8">
                  <blockquote className="font-serif text-2xl md:text-3xl italic font-bold text-emerald-900 dark:text-emerald-100 leading-relaxed">
                    "I'm through accepting limits<br />
                    'Cause someone says they're so"
                  </blockquote>
                  <p className="mt-4 text-muted-foreground font-body">
                    — Elphaba Thropp, "Defying Gravity"
                  </p>
                </div>

                <div className="pt-8 flex flex-wrap gap-4 justify-center">
                  <Button size="lg" className="text-lg px-8 py-6 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-lg hover:shadow-emerald-500/50 transition-all duration-300">
                    Join the Resistance
                  </Button>
                  <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 border-purple-600 text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/30 shadow-lg transition-all duration-300">
                    Learn Her Story
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Footer Quote */}
          <div className="text-center py-12 space-y-4">
            <p className="font-body text-xl md:text-2xl text-slate-600 dark:text-slate-400 italic max-w-2xl mx-auto">
              "Are people born wicked? Or do they have wickedness thrust upon them?"
            </p>
            <p className="text-sm text-muted-foreground">
              — Gregory Maguire, <em>Wicked: The Life and Times of the Wicked Witch of the West</em>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;
