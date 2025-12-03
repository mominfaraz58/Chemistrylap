'use client';

import { useState, useRef, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Loader2, User, Bot, CornerDownLeft } from 'lucide-react';
import { getChatbotResponse } from '@/app/actions';
import { ChatbotResponse } from '@/ai/flows/element-chatbot-flow';

const chatSchema = z.object({
  currentMessage: z.string().min(1, "Message cannot be empty."),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })),
});

type ChatFormValues = z.infer<typeof chatSchema>;

export default function ChatbotPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const form = useForm<ChatFormValues>({
    resolver: zodResolver(chatSchema),
    defaultValues: {
      currentMessage: '',
      history: [],
    },
  });

  const { fields, append, update } = useFieldArray({
    control: form.control,
    name: "history",
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [fields]);

  async function onSubmit(values: ChatFormValues) {
    setIsLoading(true);
    const userMessage = values.currentMessage;
    const currentHistory = values.history;

    append({ role: 'user', content: userMessage });
    form.reset({ ...values, currentMessage: '' });
    
    // Add a placeholder for the bot's response
    const botMessageIndex = fields.length + 1;
    append({ role: 'model', content: '...' });


    const { data, error } = await getChatbotResponse({
      question: userMessage,
      history: currentHistory.map(h => ({ role: h.role, parts: [{ text: h.content }] }))
    });

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error,
      });
      update(botMessageIndex, { role: 'model', content: "Sorry, I couldn't get a response." });
    } else if (data) {
      update(botMessageIndex, { role: 'model', content: data.answer });
    }
    
    setIsLoading(false);
  }

  return (
    <div className="container mx-auto h-[calc(100vh-8rem)] flex flex-col">
       <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold mb-2">Element Expert</h1>
        <p className="text-lg text-muted-foreground">Ask me anything about the chemical elements!</p>
      </header>
      
      <Card className="flex-1 flex flex-col">
        <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
          {fields.map((field, index) => (
            <div key={field.id} className={`flex items-start gap-3 ${field.role === 'user' ? 'justify-end' : ''}`}>
              {field.role === 'model' && <Bot className="h-6 w-6 text-primary" />}
              <div className={`rounded-lg p-3 max-w-xl ${field.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                {field.content === '...' ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Thinking...</span>
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap">{field.content}</p>
                )}
              </div>
              {field.role === 'user' && <User className="h-6 w-6" />}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </CardContent>
        <div className="p-4 border-t">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-2">
              <FormField
                control={form.control}
                name="currentMessage"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Textarea 
                        placeholder="Ask about an element..." 
                        {...field}
                        rows={1}
                        className="resize-none"
                        onKeyDown={(e) => {
                           if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                form.handleSubmit(onSubmit)();
                            }
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} size="icon">
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <CornerDownLeft className="h-4 w-4"/>}
              </Button>
            </form>
          </Form>
        </div>
      </Card>
    </div>
  );
}
