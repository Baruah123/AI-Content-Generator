
import React from 'react';
import { PenTool, MessageSquare, Image, Code, Zap, Database, ShieldCheck, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Features: React.FC = () => {
  const features = [
    {
      title: "Blog Content",
      description: "Generate comprehensive blog posts with structured headings, compelling intros, and SEO optimized content.",
      icon: <PenTool className="h-6 w-6 text-primary" />
    },
    {
      title: "Social Media",
      description: "Create engaging posts for any platform with trending hashtags and audience-specific language.",
      icon: <MessageSquare className="h-6 w-6 text-primary" />
    },
    {
      title: "Visual Suggestions",
      description: "Get AI-powered suggestions for images, graphics, and visual elements that complement your content.",
      icon: <Image className="h-6 w-6 text-primary" />
    },
    {
      title: "Developer API",
      description: "Seamlessly integrate our AI content generation capabilities into your own applications and platforms.",
      icon: <Code className="h-6 w-6 text-primary" />
    },
  ];

  const additionalFeatures = [
    {
      title: "Lightning Fast",
      description: "Generate high-quality content in seconds, not hours.",
      icon: <Zap className="h-5 w-5 text-primary mt-0.5" />
    },
    {
      title: "Extensive Knowledge",
      description: "Trained on diverse content across multiple domains.",
      icon: <Database className="h-5 w-5 text-primary mt-0.5" />
    },
    {
      title: "Reliable & Accurate",
      description: "Content is fact-checked and optimized for quality.",
      icon: <ShieldCheck className="h-5 w-5 text-primary mt-0.5" />
    },
    {
      title: "Developer Friendly",
      description: "Robust API for seamless integration.",
      icon: <Code className="h-5 w-5 text-primary mt-0.5" />
    },
  ];

  return (
    <div className="min-h-screen bg-background dark:bg-gradient-to-b dark:from-background dark:to-background/70">
      <Header />
      
      <main className="container py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold mb-4">Powerful AI Content Generation</h1>
          <p className="text-xl text-foreground/70">
            Our platform provides powerful tools to generate any type of content you need, from blog posts to social media updates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="feature-card p-6 rounded-xl glass-light dark:bg-card/20 border border-border/30 shadow-soft hover:shadow-md hover:border-primary/30 transition-all"
            >
              <div className="p-3 bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-foreground/70 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10 rounded-2xl p-8 border border-border/30 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4">Why Choose Our AI Content Generator?</h3>
              <p className="text-foreground/70 mb-6">We combine cutting-edge AI with user-friendly design to deliver the best content creation experience.</p>
              <Link to="/app">
                <Button className="rounded-full bg-gradient-to-r from-primary to-accent w-fit">
                  Get Started <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
            
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {additionalFeatures.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  {feature.icon}
                  <div>
                    <h4 className="font-medium mb-1">{feature.title}</h4>
                    <p className="text-sm text-foreground/70">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Content Creation?</h2>
          <p className="text-xl text-foreground/70 mb-8">
            Join thousands of marketers, bloggers, and businesses creating amazing content in seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" className="rounded-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-md shadow-primary/20 px-8 font-medium">
                Sign Up Free <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
            <Link to="/app">
              <Button size="lg" variant="outline" className="rounded-full border-primary/20 hover:bg-primary/5 px-6 font-medium">
                Try Demo
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Features;
