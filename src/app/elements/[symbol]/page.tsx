import { elements } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowLeft, Atom, FlaskConical, Beaker, Factory, Globe, Binary, BookOpen } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
  const hydrogenStarsImage = placeholderImages.find((img) => img.id === 'hydrogen-stars');
  const hydrogenWaterImage = placeholderImages.find((img) => img.id === 'hydrogen-water');
  const hydrogenElectrolysisImage = placeholderImages.find((img) => img.id === 'hydrogen-electrolysis');
  const hydrogenFuelCellImage = placeholderImages.find((img) => img.id === 'hydrogen-fuel-cell');
  const hydrogenRocketImage = placeholderImages.find((img) => img.id === 'hydrogen-rocket');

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
            <TabsList>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="reactions">Reactions & Uses</TabsTrigger>
              <TabsTrigger value="nuclear">Nuclear Properties</TabsTrigger>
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
                  {element.symbol === 'H' && (
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                      {hydrogenStarsImage && (
                        <div>
                           <Image src={hydrogenStarsImage.imageUrl} alt={hydrogenStarsImage.description} width={600} height={400} className="rounded-lg object-cover" data-ai-hint={hydrogenStarsImage.imageHint} />
                           <p className="text-xs text-center text-muted-foreground mt-1">Vast nebulas are rich in Hydrogen, the birthplace of stars.</p>
                        </div>
                      )}
                       {hydrogenWaterImage && (
                        <div>
                          <Image src={hydrogenWaterImage.imageUrl} alt={hydrogenWaterImage.description} width={600} height={400} className="rounded-lg object-cover" data-ai-hint={hydrogenWaterImage.imageHint} />
                           <p className="text-xs text-center text-muted-foreground mt-1">On Earth, Hydrogen is a key component of water (H₂O).</p>
                        </div>
                       )}
                    </div>
                  )}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Binary /> Extraction</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{element.extraction}</p>
                   {element.symbol === 'H' && hydrogenElectrolysisImage && (
                        <div className="mt-4">
                          <Image src={hydrogenElectrolysisImage.imageUrl} alt={hydrogenElectrolysisImage.description} width={600} height={400} className="rounded-lg object-cover w-full" data-ai-hint={hydrogenElectrolysisImage.imageHint} />
                           <p className="text-xs text-center text-muted-foreground mt-1">{hydrogenElectrolysisImage.description}</p>
                        </div>
                    )}
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="reactions" className="mt-4 space-y-6">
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
                  <CardTitle className="flex items-center gap-2"><Factory /> Commercial Use</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{element.commercialUse}</p>
                   {element.symbol === 'H' && (
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                      {hydrogenFuelCellImage && (
                        <div>
                           <Image src={hydrogenFuelCellImage.imageUrl} alt={hydrogenFuelCellImage.description} width={600} height={400} className="rounded-lg object-cover" data-ai-hint={hydrogenFuelCellImage.imageHint} />
                           <p className="text-xs text-center text-muted-foreground mt-1">Hydrogen fuel cells combine hydrogen and oxygen to produce electricity, with water as the only byproduct.</p>
                        </div>
                      )}
                       {hydrogenRocketImage && (
                        <div>
                          <Image src={hydrogenRocketImage.imageUrl} alt={hydrogenRocketImage.description} width={600} height={400} className="rounded-lg object-cover" data-ai-hint={hydrogenRocketImage.imageHint} />
                           <p className="text-xs text-center text-muted-foreground mt-1">Liquid hydrogen is a powerful rocket fuel, reacting with oxygen to provide immense thrust.</p>
                        </div>
                       )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
             <TabsContent value="nuclear" className="mt-4">
               <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Atom /> Nuclear Properties</CardTitle>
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
