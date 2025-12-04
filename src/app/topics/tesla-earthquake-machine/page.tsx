import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { placeholderImages } from '@/lib/placeholder-images';
import { AlertTriangle, History, Waves, Lightbulb, Zap } from 'lucide-react';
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
              The core principle behind Tesla's alleged device is <strong>mechanical resonance</strong>. Every physical object has a natural frequency at which it will vibrate if disturbed. Think of pushing someone on a swing: if you push at just the right time (at its resonant frequency), the swing goes higher and higher with minimal effort.
            </p>
            <p>
              Tesla's idea was to apply this principle to a large structure. By applying a small, periodic force from his oscillator at the exact resonant frequency of a building, the vibrational energy would accumulate in the structure, causing the vibrations to grow dramatically in amplitude.
            </p>
            <p>
              While the idea of shaking an entire building to pieces with a small device is likely an exaggeration, the principle of resonance is a real and powerful phenomenon used in everything from musical instruments to MRI machines.
            </p>
          </CardContent>
        </Card>
      </div>
      <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Lightbulb /> How It Was Made & How It Worked</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">While the "earthquake" effect is likely exaggerated, the device itself, which Tesla called his "electro-mechanical oscillator," was real. Its main purpose was not to cause earthquakes, but to generate high-frequency alternating electrical currents. It worked by converting one form of energy into another.</p>
            <ul className="list-disc list-inside space-y-4">
              <li><strong>Power Source:</strong> The device was driven by a <strong className="text-foreground">steam engine</strong>. High-pressure steam was fed into a chamber, pushing a piston back and forth at high speed. This converted the thermal energy of the steam into kinetic (mechanical) energy.</li>
              <li><strong>The Oscillator Engine:</strong> The core of the device was an "air cushion" piston that was electromagnetically controlled. It moved within a casing with virtually no friction, allowing it to achieve very high oscillation speeds. Tesla claimed it could be tuned with "watch-like precision."</li>
              <li><strong>Energy Conversion:</strong> The rapid back-and-forth motion of the piston was the "earthquake" part. When clamped to a platform, it transferred this vibrational energy directly into the structure. For its electrical purpose, this motion would move a magnetic core inside coils of wire, inducing a high-frequency alternating current. This converted the mechanical energy into electrical energy.</li>
              <li><strong>Tuning to a Frequency:</strong> The "earthquake" effect relied on tuning. By precisely controlling the steam pressure and the electromagnetic settings, Tesla could adjust the frequency of the piston's oscillations. The goal was to match the natural resonant frequency of the object he was shaking. When the frequencies matched, every push from the oscillator added to the object's vibration, causing the shaking to intensify dramatically.</li>
            </ul>
             <p className="font-semibold mt-4">In reality, the energy required to cause a significant earthquake is orders of magnitude greater than what such a device could produce. Buildings also have complex damping effects (internal friction, flexibility) that dissipate vibrational energy. The story remains a fascinating blend of scientific fact and sensational myth.</p>
          </CardContent>
        </Card>
    </div>
  );
}
