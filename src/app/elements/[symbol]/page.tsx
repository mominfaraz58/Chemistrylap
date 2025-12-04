
import { ElementSection } from '@/components/element-section';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { elements } from '@/lib/data';
import { placeholderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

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

const findImage = (id: string | undefined): ImagePlaceholder | undefined => {
  if (!id) return undefined;
  return placeholderImages.find((img) => img.id === id);
}

const findImages = (ids: string[] | undefined): ImagePlaceholder[] => {
  if (!ids) return [];
  return ids.map(id => findImage(id)).filter((img): img is ImagePlaceholder => !!img);
}

const renderImages = (images: ImagePlaceholder[], layout: 'single' | 'grid' = 'grid') => {
  if (images.length === 0) return null;

  if (layout === 'single' && images.length > 0) {
     const image = images[0];
     return (
       <div className="mt-4">
         <Image src={image.imageUrl} alt={image.description} width={600} height={400} className="rounded-lg object-cover w-full" data-ai-hint={image.imageHint} />
         <p className="text-xs text-center text-muted-foreground mt-1">{image.description}</p>
       </div>
     )
  }

  return (
    <div className={cn("grid grid-cols-1 gap-4 mt-4", images.length > 1 && "sm:grid-cols-2")}>
      {images.map(image => (
        <div key={image.id}>
          <Image src={image.imageUrl} alt={image.description} width={600} height={400} className="rounded-lg object-cover" data-ai-hint={image.imageHint} />
          <p className="text-xs text-center text-muted-foreground mt-1">{image.description}</p>
        </div>
      ))}
    </div>
  );
};


export default function ElementDetailPage({ params }: Props) {
  const element = elements.find((el) => el.symbol.toLowerCase() === params.symbol.toLowerCase());

  if (!element) {
    notFound();
  }

  const protons = element.atomicNumber;
  const electrons = element.atomicNumber;
  const neutrons = typeof element.atomicMass === 'number' ? Math.round(element.atomicMass - element.atomicNumber) : 'N/A';

  const elementImage = findImage(element.imageId);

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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg">{element.summary}</p>
            </CardContent>
          </Card>
          
          <ElementSection title="🔬 Discovery" content={element.history} />
          <ElementSection title="🌍 Occurrence" content={element.occurrence} />
          <ElementSection title="⚒️ Extraction" content={element.extraction} />
          <ElementSection title="⚗️ Reactions & Dangers" content={element.reactions} />
          <ElementSection title="🚀 Commercial Use" content={element.commercialUse} />
          {element.nuclear && <ElementSection title="⚛️ Nuclear Properties" content={element.nuclear} />}
          {element.structure && <ElementSection title="🧱 Structure" content={element.structure} />}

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
              <CardTitle>Quick Properties</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between"><strong>Atomic Number:</strong> <span>{element.atomicNumber}</span></li>
                <li className="flex justify-between"><strong>Atomic Mass:</strong> <span>{element.atomicMass} u</span></li>
                <li className="flex justify-between"><strong>Period / Group:</strong> <span>{element.period} / {element.group}</span></li>
                <li className="flex justify-between"><strong>Protons:</strong> <span>{protons}</span></li>
                <li className="flex justify-between"><strong>Electrons:</strong> <span>{electrons}</span></li>
                <li className="flex justify-between"><strong>Neutrons:</strong> <span>{neutrons}</span></li>
                 <li className="flex justify-between items-center"><strong>Electron Config:</strong> <code className="text-right">{element.electronConfiguration}</code></li>
                <li className="flex justify-between items-center"><strong>Category:</strong> <Badge variant="outline" className="capitalize">{element.category.replace('-', ' ')}</Badge></li>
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
    
