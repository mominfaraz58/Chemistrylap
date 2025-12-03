import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { placeholderImages } from '@/lib/placeholder-images';
import { AlertTriangle, History, Waves, Lightbulb } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: "Tesla's Earthquake Machine | ChemExplainer",
  description: 'Exploring the science and myth behind Nikola Tesla\'s alleged earthquake machine.',
};

export default function TeslaDevicePage() {
    const teslaImage = placeholderImages.find(p => p.id === 'tesla-coil');

  return (
    <div className="container mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold mb-2">Tesla's "Earthquake Machine"</h1>
        <p className="text-lg text-muted-foreground">A look at the science and legend of Nikola Tesla's mechanical oscillator.</p>
      </header>

      <Alert variant="destructive" className="mb-8">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Disclaimer: Historical & Speculative</AlertTitle>
        <AlertDescription>
          This page discusses a device based on historical accounts and scientific principles of resonance. Attempting to build or operate such a device is dangerous, potentially illegal, and not advised. This content is for educational purposes only.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><History /> The Legend</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              The story goes that in 1898, Nikola Tesla developed a small, steam-powered mechanical oscillator that, when attached to his lab building in New York City, began to shake the building and surrounding structures violently.
            </p>
            <p>
              Tesla claimed he could tune the frequency of the oscillator to the natural resonant frequency of the building, causing it to vibrate with increasing amplitude. Fearing a disaster, he allegedly smashed the device with a sledgehammer. The device was dubbed the "earthquake machine" by the press.
            </p>
             {teslaImage && (
              <div className="relative w-full aspect-video mt-4 rounded-lg overflow-hidden">
                <Image
                  src={teslaImage.imageUrl}
                  alt={teslaImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={teslaImage.imageHint}
                />
              </div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Waves /> The Science of Resonance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              The core principle behind Tesla's alleged device is <strong>mechanical resonance</strong>. Every object has a natural frequency at which it will vibrate if disturbed.
            </p>
            <p>
              If you apply a periodic force to an object at its resonant frequency, the amplitude of the vibration will increase dramatically. A famous example is a singer shattering a wine glass by singing a note at its exact resonant frequency.
            </p>
            <p>
              Theoretically, if a small oscillator could match the resonant frequency of a large structure like a bridge or building, it could transfer a significant amount of energy and cause large-scale vibrations.
            </p>
          </CardContent>
        </Card>
      </div>
      <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Lightbulb /> Feasibility and Components</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">While the "earthquake" effect is likely exaggerated, the device itself, known as a "Teleforce" oscillator, was real. Its primary purpose was to generate high-frequency electrical currents.</p>
            <p>The components would have been based on 19th-century technology:</p>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Steam Engine or Pneumatic Piston:</strong> A power source to drive a piston up and down at high speed.</li>
              <li><strong>Magnetic Core and Coils:</strong> The piston would move a magnetic core inside electrical coils, inducing an alternating current. The frequency was determined by the speed of the piston.</li>
              <li><strong>Tuning Mechanism:</strong> A way to adjust the pressure or flow of steam/air to change the piston's frequency, allowing Tesla to "tune" it.</li>
              <li><strong>Sturdy Casing:</strong> A robust iron or steel casing to contain the immense pressures and forces generated.</li>
            </ul>
             <p className="font-semibold mt-4">In reality, the energy required to cause a significant earthquake is orders of magnitude greater than what such a small device could produce. Buildings also have complex damping effects that dissipate vibrational energy. The story remains a fascinating blend of scientific fact and sensational myth.</p>
          </CardContent>
        </Card>
    </div>
  );
}
