import { elements } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowLeft, Atom, FlaskConical, Beaker, Factory, Binary, Globe } from 'lucide-react';
import type { Metadata } from 'next';

type Props = {
  params: { symbol: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const element = elements.find((el) => el.symbol.toLowerCase() === params.symbol.toLowerCase());
  
  if (!element) {
    return {
      title: 'Element Not Found',
    };
  }

  return {
    title: `${element.name} (${element.symbol}) | ChemExplainer`,
    description: `Learn all about ${element.name}. ${element.summary}`,
  };
}

export default function ElementDetailPage({ params }: Props) {
  const element = elements.find((el) => el.symbol.toLowerCase() === params.symbol.toLowerCase());

  if (!element) {
    notFound();
  }

  const elementImage = placeholderImages.find((img) => img.id === element.imageId);

  return (
    <div className="container mx-auto">
      <Link href="/elements" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft size={16} />
        Back to Elements
      </Link>
      <header className="mb-8">
        <h1 className="text-5xl font-headline font-bold mb-2">{element.name} ({element.symbol})</h1>
        <Badge variant="secondary" className="capitalize">{element.category.replace('-', ' ')}</Badge>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg">{element.summary}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>History</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{element.history}</p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Globe /> Occurrence & Extraction</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold">Where It's Found:</h4>
                <p>{element.occurrence}</p>
              </div>
              <div>
                <h4 className="font-semibold">How It's Captured:</h4>
                <p>{element.extraction}</p>
              </div>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><FlaskConical /> Common Reactions</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{element.reactions}</p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Atom /> Nuclear Properties</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{element.nuclear}</p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Factory /> Commercial Use</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{element.commercialUse}</p>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          {elementImage && (
            <Card className="overflow-hidden">
              <div className="relative w-full aspect-video">
                <Image
                  src={elementImage.imageUrl}
                  alt={elementImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={elementImage.imageHint}
                />
              </div>
            </Card>
          )}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Beaker /> Properties</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between"><strong>Atomic Number:</strong> <span>{element.atomicNumber}</span></li>
                <li className="flex justify-between"><strong>Atomic Mass:</strong> <span>{element.atomicMass} u</span></li>
                <li className="flex justify-between items-center"><strong>Electron Config:</strong> <code className="text-right">{element.electronConfiguration}</code></li>
                <li className="flex justify-between"><strong>Period / Group:</strong> <span>{element.period} / {element.group}</span></li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return elements.map((element) => ({
    symbol: element.symbol.toLowerCase(),
  }));
}
