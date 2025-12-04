import { elements } from '@/lib/data';
import { placeholderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowLeft, Atom, FlaskConical, Beaker, Factory, Globe, Binary, BookOpen, Microscope, Recycle, Package } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Metadata } from 'next';
import { cn } from '@/lib/utils';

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
  const relatedImages = findImages(element.relatedImageIds);

  const imagesBySection = {
    occurrence: relatedImages.filter(img => img.description.toLowerCase().includes('occur') || img.description.toLowerCase().includes('found') || img.description.toLowerCase().includes('universe') || img.description.toLowerCase().includes('brine') || img.description.toLowerCase().includes('star')),
    extraction: relatedImages.filter(img => img.description.toLowerCase().includes('extract') || img.description.toLowerCase().includes('process') || img.description.toLowerCase().includes('reforming') || img.description.toLowerCase().includes('electrolysis')),
    commercialUse: relatedImages.filter(img => img.description.toLowerCase().includes('use') || img.description.toLowerCase().includes('fuel') || img.description.toLowerCase().includes('rocket') || img.description.toLowerCase().includes('battery') || img.description.toLowerCase().includes('vehicle')),
  }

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

          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="properties">Properties</TabsTrigger>
              <TabsTrigger value="reactions">Reactions & Uses</TabsTrigger>
              <TabsTrigger value="nuclear">Nuclear</TabsTrigger>
            </TabsList>
            <TabsContent value="details" className="mt-4 space-y-6">
               <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><BookOpen /> History</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{element.history}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Globe /> Occurrence</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>{element.occurrence}</p>
                  {renderImages(imagesBySection.occurrence, 'grid')}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Recycle /> Extraction</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>{element.extraction}</p>
                  {renderImages(imagesBySection.extraction, 'single')}
                </CardContent>
              </Card>
            </TabsContent>
             <TabsContent value="properties" className="mt-4">
               <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Atom /> Atomic Properties</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between"><strong>Atomic Number (Protons):</strong> <span>{protons}</span></li>
                    <li className="flex justify-between"><strong>Electrons:</strong> <span>{electrons}</span></li>
                    <li className="flex justify-between"><strong>Neutrons (most common isotope):</strong> <span>{neutrons}</span></li>
                    <li className="flex justify-between"><strong>Atomic Mass:</strong> <span>{element.atomicMass} u</span></li>
                    <li className="flex justify-between items-center"><strong>Electron Config:</strong> <code className="text-right">{element.electronConfiguration}</code></li>
                    <li className="flex justify-between"><strong>Electron Shells:</strong> <span>{element.electronShells.join(', ')}</span></li>
                     <li className="flex justify-between"><strong>Period / Group:</strong> <span>{element.period} / {element.group}</span></li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="reactions" className="mt-4 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><FlaskConical /> Common Reactions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>{element.reactions}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Package /> Commercial Use</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>{element.commercialUse}</p>
                  {renderImages(imagesBySection.commercialUse)}
                </CardContent>
              </Card>
            </TabsContent>
             <TabsContent value="nuclear" className="mt-4">
               <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Microscope /> Nuclear Properties</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{element.nuclear}</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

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
              <CardTitle className="flex items-center gap-2"><Beaker /> Quick Properties</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between"><strong>Atomic Number:</strong> <span>{element.atomicNumber}</span></li>
                <li className="flex justify-between"><strong>Atomic Mass:</strong> <span>{element.atomicMass} u</span></li>
                <li className="flex justify-between"><strong>Period / Group:</strong> <span>{element.period} / {element.group}</span></li>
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
    
