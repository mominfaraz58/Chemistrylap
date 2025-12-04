
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type ElementSectionProps = {
  title: string;
  content: string;
};

const formatContent = (content: string) => {
  // Regex to find bolded words (e.g., **word**) and checkmarks (✔)
  const parts = content.split(/(\*\*.*?\*\*|✔|1\.|2\.|3\.|4\.|5\.)/g);

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="text-accent font-semibold">
          {part.substring(2, part.length - 2)}
        </strong>
      );
    }
    if (part === '✔') {
        return <span key={index} className="text-green-500 mr-2">{part}</span>
    }
    if (/\d\./.test(part)) {
        return <p key={index} className="mt-2"><strong className="text-primary">{part}</strong></p>
    }
    return part;
  });
};


export function ElementSection({ title, content }: ElementSectionProps) {
  if (!content) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="prose prose-blue max-w-none dark:prose-invert">
            {formatContent(content)}
        </div>
      </CardContent>
    </Card>
  );
}
