import { elements } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowLeft, Atom, FlaskConical, Beaker, Factory, Globe, Binary, BookOpen, Microscope, Recycle, Package } from 'lucide-react';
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

  const protons = element.atomicNumber;
  const electrons = element.atomicNumber;
  const neutrons = typeof element.atomicMass === 'number' ? Math.round(element.atomicMass - element.atomicNumber) : 'N/A';

  const elementImage = placeholderImages.find((img) => img.id === element.imageId);
  
  // Specific images for elements that have them
  const hydrogenImages = {
    stars: placeholderImages.find((img) => img.id === 'hydrogen-stars'),
    water: placeholderImages.find((img) => img.id === 'hydrogen-water'),
    electrolysis: placeholderImages.find((img) => img.id === 'hydrogen-electrolysis'),
    fuelCell: placeholderImages.find((img) => img.id === 'hydrogen-fuel-cell'),
    rocket: placeholderImages.find((img) => img.id === 'hydrogen-rocket'),
    methaneReforming: placeholderImages.find((img) => img.id === 'hydrogen-methane-reforming'),
    haberProcess: placeholderImages.find((img) => img.id === 'haber-process'),
  }

  const lithiumImages = {
     battery: placeholderImages.find((img) => img.id === 'element-lithium'),
     brinePool: placeholderImages.find((img) => img.id === 'lithium-brine-pool'),
     ev: placeholderImages.find((img) => img.id === 'lithium-ev'),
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
                   {element.symbol === 'H' && (
                     <div className="space-y-4">
                      <p>As the most abundant element, Hydrogen is the main fuel for stars, including our Sun, through nuclear fusion. Giant clouds of hydrogen gas are stellar nurseries where new stars are born.</p>
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                        {hydrogenImages.stars && (
                          <div>
                             <Image src={hydrogenImages.stars.imageUrl} alt={hydrogenImages.stars.description} width={600} height={400} className="rounded-lg object-cover" data-ai-hint={hydrogenImages.stars.imageHint} />
                             <p className="text-xs text-center text-muted-foreground mt-1">Vast nebulas are rich in Hydrogen, the birthplace of stars.</p>
                          </div>
                        )}
                         {hydrogenImages.water && (
                          <div>
                            <Image src={hydrogenImages.water.imageUrl} alt={hydrogenImages.water.description} width={600} height={400} className="rounded-lg object-cover" data-ai-hint={hydrogenImages.water.imageHint} />
                             <p className="text-xs text-center text-muted-foreground mt-1">On Earth, Hydrogen isn't found as a gas in the atmosphere. Instead, it's locked up in trillions of tons of water (H₂O).</p>
                          </div>
                         )}
                      </div>
                    </div>
                  )}
                  {element.symbol === 'Li' && lithiumImages.brinePool && (
                    <div className="mt-4">
                      <Image src={lithiumImages.brinePool.imageUrl} alt={lithiumImages.brinePool.description} width={600} height={400} className="rounded-lg object-cover w-full" data-ai-hint={lithiumImages.brinePool.imageHint} />
                      <p className="text-xs text-center text-muted-foreground mt-1">Vast evaporation ponds in South America concentrate lithium from underground brine.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Recycle /> Extraction</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>{element.extraction}</p>
                   {element.symbol === 'H' && (
                     <div className="space-y-4">
                        <p>The most common industrial method is <strong>steam-methane reforming</strong>, where natural gas (methane, CH₄) reacts with high-temperature steam to produce hydrogen, carbon monoxide, and carbon dioxide.</p>
                         {hydrogenImages.methaneReforming && (
                              <div className="mt-4">
                                <Image src={hydrogenImages.methaneReforming.imageUrl} alt={hydrogenImages.methaneReforming.description} width={600} height={400} className="rounded-lg object-cover w-full" data-ai-hint={hydrogenImages.methaneReforming.imageHint} />
                                <p className="text-xs text-center text-muted-foreground mt-1">{hydrogenImages.methaneReforming.description}</p>
                              </div>
                          )}
                        <p>A cleaner but more energy-intensive method is <strong>electrolysis</strong>, where electricity is used to split water into its constituent elements: hydrogen and oxygen. This is a key technology for "green hydrogen" if the electricity comes from renewable sources.</p>
                        {hydrogenImages.electrolysis && (
                              <div className="mt-4">
                                <Image src={hydrogenImages.electrolysis.imageUrl} alt={hydrogenImages.electrolysis.description} width={600} height={400} className="rounded-lg object-cover w-full" data-ai-hint={hydrogenImages.electrolysis.imageHint} />
                                 <p className="text-xs text-center text-muted-foreground mt-1">{hydrogenImages.electrolysis.description}</p>
                              </div>
                          )}
                    </div>
                    )}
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
                   {element.symbol === 'H' && (
                     <div className="space-y-4">
                      <p>The most famous reaction is its combustion with oxygen: <strong>2H₂ + O₂ → 2H₂O</strong>. This highly exothermic reaction releases a large amount of energy, which is why it's used as a rocket fuel. It produces only water, making it a clean reaction.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Package /> Commercial Use</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>{element.commercialUse}</p>
                   {element.symbol === 'H' && (
                     <div className="space-y-4">
                      <p>A primary use of hydrogen is in the <strong>Haber-Bosch process</strong>, where it's combined with nitrogen under high pressure and temperature to produce ammonia (NH₃). Ammonia is critical for making agricultural fertilizers.</p>
                      {hydrogenImages.haberProcess && (
                        <div>
                           <Image src={hydrogenImages.haberProcess.imageUrl} alt={hydrogenImages.haberProcess.description} width={600} height={400} className="rounded-lg object-cover" data-ai-hint={hydrogenImages.haberProcess.imageHint} />
                           <p className="text-xs text-center text-muted-foreground mt-1">{hydrogenImages.haberProcess.description}</p>
                        </div>
                      )}
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                        {hydrogenImages.fuelCell && (
                          <div>
                             <Image src={hydrogenImages.fuelCell.imageUrl} alt={hydrogenImages.fuelCell.description} width={600} height={400} className="rounded-lg object-cover" data-ai-hint={hydrogenImages.fuelCell.imageHint} />
                             <p className="text-xs text-center text-muted-foreground mt-1">Hydrogen fuel cells combine hydrogen and oxygen to produce electricity, with water as the only byproduct.</p>
                          </div>
                        )}
                         {hydrogenImages.rocket && (
                          <div>
                            <Image src={hydrogenImages.rocket.imageUrl} alt={hydrogenImages.rocket.description} width={600} height={400} className="rounded-lg object-cover" data-ai-hint={hydrogenImages.rocket.imageHint} />
                             <p className="text-xs text-center text-muted-foreground mt-1">Liquid hydrogen is a powerful rocket fuel, reacting with oxygen to provide immense thrust.</p>
                          </div>
                         )}
                      </div>
                    </div>
                  )}
                  {element.symbol === 'Li' && (
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                        {lithiumImages.battery && (
                          <div>
                             <Image src={lithiumImages.battery.imageUrl} alt={lithiumImages.battery.description} width={600} height={400} className="rounded-lg object-cover" data-ai-hint={lithiumImages.battery.imageHint} />
                             <p className="text-xs text-center text-muted-foreground mt-1">Lithium is essential for modern rechargeable batteries that power everything from phones to laptops.</p>
                          </div>
                        )}
                         {lithiumImages.ev && (
                          <div>
                            <Image src={lithiumImages.ev.imageUrl} alt={lithiumImages.ev.description} width={600} height={400} className="rounded-lg object-cover" data-ai-hint={lithiumImages.ev.imageHint} />
                             <p className="text-xs text-center text-muted-foreground mt-1">The electric vehicle revolution is heavily dependent on large lithium-ion battery packs.</p>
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
    
