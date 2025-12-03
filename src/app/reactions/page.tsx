import { ReactionVisualizer } from '@/components/reaction-visualizer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reaction Visualizer | ChemExplainer',
  description: 'Visualize chemical reactions with the help of AI.',
};

export default function ReactionsPage() {
  return (
    <div className="container mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold mb-2">Reaction Visualizer</h1>
        <p className="text-lg text-muted-foreground">See chemical reactions come to life. Enter a reaction and let our AI determine the best visual representation.</p>
      </header>

      <ReactionVisualizer />
    </div>
  );
}
