import { experiments } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, List, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const experiment = experiments.find((exp) => exp.id === params.id);
  
  if (!experiment) {
    return { title: 'Experiment Not Found' };
  }

  return {
    title: `${experiment.title} | ChemExplainer`,
    description: experiment.description,
  };
}

export default function ExperimentDetailPage({ params }: Props) {
  const experiment = experiments.find((exp) => exp.id === params.id);

  if (!experiment) {
    notFound();
  }

  const experimentImage = placeholderImages.find((img) => img.id === experiment.imageId);

  return (
    <div className="container mx-auto">
       <Link href="/experiments" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft size={16} />
        Back to Experiments
      </Link>
      <header className="mb-8">
        <h1 className="text-5xl font-headline font-bold mb-2">{experiment.title}</h1>
        <p className="text-lg text-muted-foreground">{experiment.description}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><List /> Materials Needed</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1">
                {experiment.materials.map((material, i) => (
                  <li key={i}>{material}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal list-inside space-y-2">
                {experiment.instructions.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><CheckCircle className="text-green-500" /> Expected Outcome</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{experiment.outcome}</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Safety First!</AlertTitle>
            <AlertDescription>
              <ul className="list-disc list-inside mt-2">
                {experiment.safety.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>

          {experimentImage && (
            <Card className="overflow-hidden">
              <div className="relative w-full aspect-video">
                <Image
                  src={experimentImage.imageUrl}
                  alt={experimentImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={experimentImage.imageHint}
                />
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return experiments.map((exp) => ({
    id: exp.id,
  }));
}
