'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { getVisualizationSuggestion } from '@/app/actions';
import type { ReactionVisualizerOutput } from '@/ai/flows/reaction-visualizer-assistance';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Zap, Framer, Code, Bot } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  reaction: z.string().min(3, "Please enter a valid chemical reaction.").max(200, "Reaction is too long."),
});

const VisualizationPlaceholder = ({ icon, title, text }: { icon: React.ReactNode, title: string, text: string }) => (
  <div className="border-dashed border-2 rounded-lg p-8 flex flex-col items-center justify-center text-center h-full">
    {icon}
    <h3 className="text-xl font-semibold mt-4">{title}</h3>
    <p className="text-muted-foreground mt-2 text-sm">{text}</p>
  </div>
);

export function ReactionVisualizer() {
  const [result, setResult] = useState<ReactionVisualizerOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      reaction: '2H₂ + O₂ → 2H₂O',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);

    const { data, error } = await getVisualizationSuggestion(values);

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error,
      });
    } else if (data) {
      setResult(data);
    }
    
    setIsLoading(false);
  }

  const renderVisualization = () => {
    if (!result) return null;

    switch (result.visualizationType) {
      case '3D animation':
        return <VisualizationPlaceholder icon={<Zap className="h-12 w-12 text-accent" />} title="3D Animation Suggested" text={result.reasoning} />;
      case '2D diagram':
        if (result.diagram) {
            return (
                <div>
                    <Alert>
                        <Bot className="h-4 w-4" />
                        <AlertTitle>AI Suggestion: 2D Diagram</AlertTitle>
                        <AlertDescription>{result.reasoning}</AlertDescription>
                    </Alert>
                    <div className="mt-4 border rounded-lg p-4 bg-background" dangerouslySetInnerHTML={{ __html: result.diagram }} />
                </div>
            );
        }
        return <VisualizationPlaceholder icon={<Framer className="h-12 w-12 text-accent" />} title="2D Diagram" text={result.reasoning} />;
      case 'particle simulation':
        return <VisualizationPlaceholder icon={<Bot className="h-12 w-12 text-accent" />} title="Particle Simulation Suggested" text={result.reasoning} />;
      case 'textual description':
        if (result.description) {
            return (
                 <div>
                    <Alert>
                        <Bot className="h-4 w-4" />
                        <AlertTitle>AI Suggestion: Textual Description</AlertTitle>
                        <AlertDescription>{result.reasoning}</AlertDescription>
                    </Alert>
                    <div className="mt-4 border rounded-lg p-4 bg-background">
                      <p className="text-sm">{result.description}</p>
                    </div>
                </div>
            )
        }
        return <VisualizationPlaceholder icon={<Code className="h-12 w-12 text-accent" />} title="Textual Description" text={result.reasoning} />;
      default:
        return <VisualizationPlaceholder icon={<Code className="h-12 w-12 text-accent" />} title="Textual Description" text={result.reasoning} />;
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Reaction Visualizer</CardTitle>
          <CardDescription>Enter a chemical reaction (e.g., "2H₂ + O₂ → 2H₂O") and our AI will suggest and generate a visualization for it.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="reaction"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Chemical Reaction</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the reaction here..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Visualize
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <Card className="flex items-center justify-center min-h-[300px]">
        <CardContent className="p-6 w-full">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center text-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="mt-4 text-muted-foreground">AI is thinking...</p>
            </div>
          ) : result ? (
            renderVisualization()
          ) : (
            <div className="text-center text-muted-foreground">
              <p>Your visualization will appear here.</p>
              <p className="text-xs">Try an example like "CH₄ + 2O₂ → CO₂ + 2H₂O"</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
