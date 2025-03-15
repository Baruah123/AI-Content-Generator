import React, { useState, useEffect } from 'react';
import { useToast } from "@/components/ui/use-toast";
import Header from '@/components/Header';
import ContentForm, { ContentFormData } from '@/components/ContentForm';
import ContentDisplay from '@/components/ContentDisplay';
import HistoryPanel, { HistoryItem } from '@/components/HistoryPanel';
import { LightbulbIcon, ChevronRightIcon, X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { generateContentWithGemini } from '@/services/geminiService';
import { useIsMobile } from '@/hooks/use-mobile';

const Index: React.FC = () => {
  const { toast } = useToast();
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [showWelcome, setShowWelcome] = useState<boolean>(true);
  const [isNewContent, setIsNewContent] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const isMobile = useIsMobile();
  
  useEffect(() => {
    const savedHistory = localStorage.getItem('contentHistory');
    if (savedHistory) {
      try {
        const parsedHistory = JSON.parse(savedHistory).map((item: any) => ({
          ...item,
          date: new Date(item.date)
        }));
        setHistory(parsedHistory);
      } catch (e) {
        console.error('Failed to parse history from localStorage', e);
      }
    }
  }, []);
  
  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem('contentHistory', JSON.stringify(history));
    }
  }, [history]);

  const handleContentSubmit = async (data: ContentFormData) => {
    setIsGenerating(true);
    setShowWelcome(false);
    
    try {
      const content = await generateContentWithGemini(data);
      setGeneratedContent(content);
      setIsNewContent(true);
      
      const historyItem: HistoryItem = {
        id: Date.now().toString(),
        date: new Date(),
        contentType: data.contentType,
        prompt: data.prompt,
        preview: content.slice(0, 100) + (content.length > 100 ? '...' : ''),
      };
      
      setHistory(prev => [historyItem, ...prev].slice(0, 10));
      
      if (isMobile) {
        setShowHistory(false);
      }
    } catch (error) {
      console.error('Error generating content:', error);
      toast({
        title: "Generation failed",
        description: "There was an error generating your content. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleHistoryItemSelect = (item: HistoryItem) => {
    setShowWelcome(false);
    if (item.preview.endsWith('...')) {
      setIsGenerating(true);
      generateContentWithGemini({ 
        contentType: item.contentType, 
        prompt: item.prompt,
        settings: {
          tone: 'professional',
          length: 50,
          creativity: 50,
          includeImages: false
        }
      }).then(content => {
        setGeneratedContent(content);
        setIsGenerating(false);
        if (isMobile) {
          setShowHistory(false);
        }
      }).catch(error => {
        console.error('Error regenerating content from history:', error);
        toast({
          title: "Generation failed",
          description: "Failed to regenerate this content. Please try again.",
          variant: "destructive",
        });
        setIsGenerating(false);
      });
    } else {
      setGeneratedContent(item.preview);
      if (isMobile) {
        setShowHistory(false);
      }
    }
    setIsNewContent(false);
    
    toast({
      title: "Content loaded",
      description: "Previous content has been loaded from your history.",
    });
  };

  const handleHistoryItemDelete = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
    
    toast({
      title: "Content removed",
      description: "The content has been removed from your history.",
    });
  };
  
  const toggleHistory = () => {
    setShowHistory(!showHistory);
  };
  
  const ExamplePrompt: React.FC<{ text: string }> = ({ text }) => {
    const handleClick = () => {
      const formData: ContentFormData = {
        contentType: 'blog-post',
        prompt: text,
        settings: {
          tone: 'professional',
          length: 50,
          creativity: 50,
          includeImages: false,
        },
      };
      handleContentSubmit(formData);
    };
    
    return (
      <div 
        className="bg-card/70 backdrop-blur-sm border border-border/50 rounded-lg p-4 cursor-pointer hover:bg-card/90 transition-all duration-300 group animate-scale-in hover:shadow-md"
        onClick={handleClick}
      >
        <div className="flex items-start">
          <LightbulbIcon className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
          <p className="text-sm">{text}</p>
          <ChevronRightIcon className="h-5 w-5 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1 duration-300" />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background/95 to-background/90">
      <Header />
      
      <main className="flex-grow container px-4 py-6 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8">
          <div className="md:col-span-3 space-y-6">
            <ContentForm 
              onSubmit={handleContentSubmit} 
              isGenerating={isGenerating} 
            />
            
            {showWelcome ? (
              <div className="space-y-6 pt-4 animate-fade-in">
                <h2 className="text-xl font-semibold mb-4 text-foreground/90">Try these examples</h2>
                <div className="grid grid-cols-1 gap-4">
                  <ExamplePrompt text="Write a blog post about sustainable living practices that are easy to implement in urban environments" />
                  <ExamplePrompt text="Create an engaging social media post introducing a new fitness app that helps track nutrition and workout routines" />
                  <ExamplePrompt text="Write a product description for a premium noise-cancelling headphones with 30-hour battery life" />
                </div>
              </div>
            ) : (
              <ContentDisplay 
                content={generatedContent} 
                isNew={isNewContent} 
              />
            )}
          </div>
          
          {isMobile && (
            <div className="fixed bottom-6 right-6 z-10">
              <Button 
                onClick={toggleHistory}
                className="rounded-full bg-gradient-to-r from-primary to-accent shadow-lg h-14 w-14 p-0"
                aria-label="Toggle history panel"
              >
                {showHistory ? (
                  <X className="h-6 w-6 text-white" />
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                    <path d="M12 8v4l3 3"></path>
                    <circle cx="12" cy="12" r="10"></circle>
                  </svg>
                )}
              </Button>
            </div>
          )}
          
          <div className={`${isMobile ? (showHistory ? 'fixed inset-0 z-40 pt-16 pb-24 bg-background/95 animate-fade-in overflow-y-auto' : 'hidden') : 'md:col-span-1 h-[calc(100vh-12rem)] overflow-hidden'}`}>
            <div className={`glass bg-card/30 backdrop-blur-md border border-border/50 rounded-lg h-full p-4 shadow-sm ${isMobile ? 'mx-4' : ''}`}>
              <HistoryPanel 
                items={history}
                onItemSelect={handleHistoryItemSelect}
                onItemDelete={handleHistoryItemDelete}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
