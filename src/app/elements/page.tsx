import { elements } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Elements Encyclopedia | ChemExplainer',
  description: 'Explore the periodic table and learn about each chemical element.',
};

const categoryColors: Record<string, string> = {
  'noble-gas': 'bg-purple-200 text-purple-800',
  'alkali-metal': 'bg-red-200 text-red-800',
  'alkaline-earth-metal': 'bg-orange-200 text-orange-800',
  'diatomic-nonmetal': 'bg-green-200 text-green-800',
  'polyatomic-nonmetal': 'bg-green-300 text-green-900',
  'transition-metal': 'bg-blue-200 text-blue-800',
  'post-transition-metal': 'bg-blue-300 text-blue-900',
  'lanthanide': 'bg-indigo-200 text-indigo-800',
  'actinide': 'bg-pink-200 text-pink-800',
  'metalloid': 'bg-yellow-200 text-yellow-800',
  'unknown': 'bg-gray-200 text-gray-800'
};


export default function ElementsPage() {
  return (
    <div className="container mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold mb-2">Elements Encyclopedia</h1>
        <p className="text-lg text-muted-foreground">Click on an element to discover its properties, history, and more.</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
        {elements.sort((a, b) => a.atomicNumber - b.atomicNumber).map((element) => (
          <Link href={`/elements/${element.symbol.toLowerCase()}`} key={element.symbol}>
            <Card className="h-full hover:scale-105 hover:shadow-lg transition-transform duration-200 flex flex-col justify-center items-center text-center">
              <CardHeader className={cn("p-4 w-full rounded-t-lg", categoryColors[element.category] || 'bg-gray-200 text-gray-800')}>
                <div className="text-xs">{element.atomicNumber}</div>
                <CardTitle className="text-3xl font-bold">{element.symbol}</CardTitle>
                <CardDescription className="text-xs truncate text-inherit">{element.name}</CardDescription>
              </CardHeader>
              <CardContent className="p-2 text-xs">
                {typeof element.atomicMass === 'number' ? element.atomicMass.toFixed(3) : element.atomicMass}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
