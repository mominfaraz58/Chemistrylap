import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Atom, FlaskConical, TestTube, Microscope } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { placeholderImages } from "@/lib/placeholder-images";

const features = [
  {
    icon: <Atom className="h-8 w-8 text-primary" />,
    title: "Element Encyclopedia",
    description: "Dive deep into the properties of every element in the periodic table.",
    href: "/elements",
  },
  {
    icon: <FlaskConical className="h-8 w-8 text-primary" />,
    title: "Reaction Visualizer",
    description: "See how elements interact with our AI-powered reaction simulations.",
    href: "/reactions",
  },
  {
    icon: <TestTube className="h-8 w-8 text-primary" />,
    title: "Experiment Database",
    description: "Explore safe, educational chemistry experiments with step-by-step guides.",
    href: "/experiments",
  },
  {
    icon: <Microscope className="h-8 w-8 text-primary" />,
    title: "Special Topics",
    description: "Understand complex subjects like nuclear physics and historic scientific concepts.",
    href: "/topics/nuclear-devices",
  },
];

export default function Home() {
  const heroImage = placeholderImages.find(p => p.id === "hero-background");

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center text-center text-white">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover -z-10 brightness-50"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto space-y-4">
              <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                ChemExplainer
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/90">
                Unravel the mysteries of chemistry. From single atoms to complex reactions, explore the building blocks of our universe.
              </p>
              <div>
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/elements">Start Exploring</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">
                  A Universe of Knowledge
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our platform provides comprehensive and interactive tools to make learning chemistry intuitive and engaging for everyone.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-4 mt-12">
              {features.map((feature) => (
                <Card key={feature.title} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="flex flex-col items-center text-center gap-4">
                    {feature.icon}
                    <CardTitle className="font-headline">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center text-sm text-muted-foreground">
                    <p>{feature.description}</p>
                    <Button variant="link" asChild className="mt-2 text-accent">
                      <Link href={feature.href}>
                        Learn More
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="flex items-center justify-center py-6 w-full shrink-0 border-t bg-background">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} ChemExplainer. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
