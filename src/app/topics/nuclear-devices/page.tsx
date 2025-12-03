import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { placeholderImages } from '@/lib/placeholder-images';
import { AlertTriangle, Atom, Zap } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'About Nuclear Devices | ChemExplainer',
  description: 'An educational overview of the science behind nuclear fission and nuclear devices.',
};

export default function NuclearDevicesPage() {
  const fissionImage = placeholderImages.find(p => p.id === 'nuclear-fission');

  return (
    <div className="container mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold mb-2">The Science of Nuclear Devices</h1>
        <p className="text-lg text-muted-foreground">An educational look into the physics of nuclear energy and weaponry.</p>
      </header>

      <Alert variant="destructive" className="mb-8">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>DANGER: For Informational Purposes Only</AlertTitle>
        <AlertDescription>
          The information presented here is for educational and historical context ONLY. The design, creation, or possession of nuclear devices is extremely dangerous, illegal in most countries, and can cause catastrophic harm. This content does NOT provide instructions for building any weapon.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Atom /> What is Nuclear Fission?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Nuclear fission is a nuclear reaction in which the nucleus of an atom splits into smaller parts (lighter nuclei), often producing free neutrons and photons (in the form of gamma rays), and releasing a very large amount of energy.
              Fission is the process that powers nuclear reactors and is the driving force behind nuclear weapons.
            </p>
            {fissionImage && (
              <div className="relative w-full aspect-video mt-4 rounded-lg overflow-hidden">
                <Image
                  src={fissionImage.imageUrl}
                  alt={fissionImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={fissionImage.imageHint}
                />
              </div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Zap /> Chain Reactions & Critical Mass</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              When a fissionable atom like Uranium-235 undergoes fission, it releases neutrons. These neutrons can then strike other Uranium-235 atoms, causing them to split as well. This creates a self-sustaining chain reaction.
            </p>
            <p>
              For a chain reaction to occur, a certain minimum amount of fissile material, known as the <strong>critical mass</strong>, is required. At critical mass, the rate of neutron production is equal to the rate of neutron loss. A supercritical mass is needed for an explosion, where the reaction grows exponentially.
            </p>
            <p>
              Controlling this chain reaction is the key difference between a nuclear reactor (controlled) and a nuclear bomb (uncontrolled).
            </p>
          </CardContent>
        </Card>
      </div>

       <Card className="mt-8">
          <CardHeader>
            <CardTitle>Core Components of a Fission Bomb (Conceptual)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">Conceptually, early fission devices required several key components to achieve an uncontrolled chain reaction:</p>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Fissile Material:</strong> A core of highly enriched uranium (U-235) or plutonium (Pu-239) that is kept in a subcritical configuration.</li>
              <li><strong>Conventional Explosives:</strong> Used to rapidly assemble a supercritical mass. In a "gun-type" device, one piece of subcritical material is fired into another. In an "implosion-type" device, explosives surround the core and compress it.</li>
              <li><strong>Neutron Initiator:</strong> A small device at the center that, when compressed, releases a burst of neutrons at the precise moment of maximum compression to reliably start the chain reaction.</li>
              <li><strong>Tamper/Reflector:</strong> A dense material surrounding the fissile core. It helps to reflect escaping neutrons back into the core, increasing the efficiency of the reaction and holding the core together for a fraction of a second longer to allow more of the material to fission.</li>
            </ul>
             <p className="font-semibold text-destructive mt-4">Again, this is a simplified scientific overview. The engineering and physics involved are immensely complex and dangerous.</p>
          </CardContent>
        </Card>
    </div>
  );
}
