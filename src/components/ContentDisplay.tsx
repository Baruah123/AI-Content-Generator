
import React, { useState, useEffect, useRef } from 'react';
import { Copy, Check, Download, Bookmark, BookmarkCheck } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

interface ContentDisplayProps {
  content: string;
  isNew?: boolean;
}

const ContentDisplay: React.FC<ContentDisplayProps> = ({ content, isNew = false }) => {
  const { toast } = useToast();
  const [isCopied, setIsCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  
  // For the typing animation effect
  const [displayedContent, setDisplayedContent] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  useEffect(() => {
    if (isNew && content) {
      setIsTyping(true);
      setDisplayedContent('');
      
      let i = 0;
      const typeInterval = setInterval(() => {
        if (i < content.length) {
          setDisplayedContent((prev) => prev + content.charAt(i));
          i++;
        } else {
          clearInterval(typeInterval);
          setIsTyping(false);
        }
      }, 15); // Adjust typing speed here
      
      return () => clearInterval(typeInterval);
    } else {
      setDisplayedContent(content);
    }
  }, [content, isNew]);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setIsCopied(true);
    
    toast({
      title: "Content copied",
      description: "The generated content has been copied to your clipboard.",
    });
    
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'generated-content.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    
    toast({
      title: "Content downloaded",
      description: "Your generated content has been downloaded as a text file.",
    });
  };

  const handleSave = () => {
    // In a real app, this would save to a database or localStorage
    setIsSaved(!isSaved);
    
    toast({
      title: isSaved ? "Removed from saved content" : "Added to saved content",
      description: isSaved 
        ? "The content has been removed from your saved items." 
        : "The content has been saved for later use.",
    });
  };

  if (!content) {
    return null;
  }

  return (
    <div className="w-full space-y-4 animate-fade-in">
      <div className="bg-card/90 border border-border/50 rounded-lg overflow-hidden shadow-sm backdrop-blur-sm">
        <div className="flex items-center justify-between px-4 py-3 bg-muted/30 border-b border-border/30">
          <h3 className="text-sm font-medium text-foreground/90">Generated Content</h3>
          <div className="flex space-x-2">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleSave}
              title={isSaved ? "Remove from saved" : "Save for later"}
              className="hover:bg-background/60"
            >
              {isSaved ? (
                <BookmarkCheck className="h-4 w-4 text-primary" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleCopy}
              title="Copy to clipboard"
              disabled={isTyping}
              className="hover:bg-background/60"
            >
              {isCopied ? (
                <Check className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleDownload}
              title="Download as text file"
              disabled={isTyping}
              className="hover:bg-background/60"
            >
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <div 
          ref={contentRef}
          className="p-6 max-h-[500px] overflow-y-auto prose prose-sm prose-slate dark:prose-invert"
        >
          {displayedContent.split('\n').map((paragraph, index) => (
            <p key={index} className={paragraph.trim() === '' ? 'h-4' : ''}>
              {paragraph}
            </p>
          ))}
          {isTyping && (
            <span className="inline-block w-1.5 h-4 ml-0.5 bg-primary animate-pulse-slow"></span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContentDisplay;
