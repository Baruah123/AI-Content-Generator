
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ChevronDown, 
  ChevronRight, 
  Zap, 
  MessageSquare, 
  Image, 
  PenTool, 
  Code, 
  CheckCircle, 
  Star,
  ArrowRight,
  Database,
  ShieldCheck
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import Header from '@/components/Header';

const Landing: React.FC = () => {
  const [demoPrompt, setDemoPrompt] = useState<string>('');
  const [generatedSample, setGeneratedSample] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  
  // Mock function to simulate AI content generation
  const generateSampleContent = async (prompt: string) => {
    setIsGenerating(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    setGeneratedSample(`Here's a sample based on your prompt: "${prompt}"\n\nAI-generated content would appear here. This content would be tailored to your specific request and showcase the capabilities of our advanced AI model. The actual output would be much more detailed and relevant to your provided topic.`);
    setIsGenerating(false);
  };
  
  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (demoPrompt.trim()) {
      generateSampleContent(demoPrompt);
    }
  };
  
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
  
  const pricingPlans = [
    {
      name: "Free",
      price: "$0",
      description: "Basic features for personal use",
      features: [
        "5 content generations per day",
        "Basic templates",
        "Standard response time",
        "Community support"
      ],
      buttonText: "Start Free",
      popular: false
    },
    {
      name: "Pro",
      price: "$29",
      period: "/month",
      description: "Everything you need for professional content",
      features: [
        "Unlimited content generations",
        "100+ premium templates",
        "Priority response time",
        "Advanced customization",
        "Email support"
      ],
      buttonText: "Get Pro",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Custom solutions for large teams",
      features: [
        "Unlimited content generations",
        "Custom templates & branding",
        "API access",
        "Dedicated account manager",
        "24/7 priority support",
        "Advanced analytics"
      ],
      buttonText: "Contact Sales",
      popular: false
    },
  ];
  
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director",
      company: "TechCorp",
      image: "https://randomuser.me/api/portraits/women/32.jpg",
      quote: "This AI content generator has completely transformed our content strategy. We're creating twice the content in half the time, and the quality is consistently excellent.",
      rating: 5
    },
    {
      name: "David Chen",
      role: "Content Creator",
      company: "MediaHub",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      quote: "As a full-time content creator, this tool has become indispensable. It helps me overcome writer's block and generates creative ideas I hadn't considered.",
      rating: 5
    },
    {
      name: "Priya Patel",
      role: "Social Media Manager",
      company: "Brand Collective",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      quote: "The social media content this AI creates is engaging and drives much higher interaction rates. It understands each platform's unique requirements.",
      rating: 4
    },
  ];
  
  return (
    <div className="min-h-screen bg-background dark:bg-gradient-to-b dark:from-background dark:to-background/70">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50"></div>
        <div className="container relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <motion.div 
              className="lg:w-1/2 space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <Sparkles className="h-4 w-4 mr-2" />
                <span>Powered by Advanced AI</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Create Amazing Content with <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">AI</span> in Seconds
              </h1>
              
              <p className="text-lg text-foreground/80 max-w-xl">
                Generate blog posts, social media content, product descriptions, emails, and more with our cutting-edge AI content generator.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/app">
                  <Button size="lg" className="rounded-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-md shadow-primary/20 px-8 font-medium">
                    Start Creating Now <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
                <a href="#features">
                  <Button size="lg" variant="outline" className="rounded-full border-primary/20 hover:bg-primary/5 px-6 font-medium">
                    Explore Features <ChevronDown className="h-4 w-4 ml-2" />
                  </Button>
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="relative z-10 p-6 glass-light dark:glass rounded-xl shadow-soft border border-border/50 max-w-lg mx-auto">
                <div className="flex items-center mb-4">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="mx-auto text-xs font-medium text-foreground/60">AI Content Generator</div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-background/60 dark:bg-background/30 rounded-lg p-3 border border-border/20">
                    <p className="text-sm text-foreground/70 typing-cursor">Generate a blog post about sustainable living in urban environments...</p>
                  </div>
                  
                  <div className="bg-card/50 dark:bg-card/20 rounded-lg p-3 border border-border/20">
                    <h3 className="font-medium mb-2 text-primary">10 Sustainable Living Tips for Urban Dwellers</h3>
                    <p className="text-sm text-foreground/70">Living sustainably in a city might seem challenging, but with these practical tips, you can reduce your environmental footprint while enjoying urban life...</p>
                  </div>
                </div>
                
                <div className="mt-4 flex justify-end">
                  <div className="rounded-full bg-primary/10 text-primary text-xs font-medium px-3 py-1 flex items-center">
                    <Zap className="h-3 w-3 mr-1" />
                    Generated in 2.4 seconds
                  </div>
                </div>
              </div>
              
              <div className="blob absolute -z-10 w-64 h-64 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-30 blur-2xl"></div>
            </motion.div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent"></div>
      </section>
      
      {/* Live Demo Section */}
      <section className="py-20 bg-background dark:bg-background/50 relative z-10">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">Try It Yourself</h2>
            <p className="text-foreground/70">Enter a topic below and see how our AI instantly generates high-quality content.</p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleDemoSubmit} className="space-y-6">
              <div className="relative">
                <Textarea 
                  placeholder="Enter a topic or idea (e.g., 'Tips for remote work productivity')" 
                  value={demoPrompt}
                  onChange={(e) => setDemoPrompt(e.target.value)}
                  className="w-full h-24 glass-light dark:bg-card/20 border-input/50 focus:border-primary/30 focus:ring-primary/20 shadow-inner-glow rounded-xl"
                />
              </div>
              
              <div className="flex justify-center">
                <Button 
                  type="submit" 
                  disabled={!demoPrompt.trim() || isGenerating}
                  className="rounded-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-md shadow-primary/20 px-6 font-medium"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-t-transparent border-white animate-spin mr-2"></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate Sample
                    </>
                  )}
                </Button>
              </div>
            </form>
            
            {generatedSample && (
              <motion.div 
                className="mt-8 p-6 glass-light dark:glass rounded-xl border border-border/30 shadow-soft"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="font-medium text-lg mb-3 text-primary">Generated Content</h3>
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  {generatedSample.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="mb-3 text-foreground/80">{paragraph}</p>
                  ))}
                </div>
                
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-xs text-foreground/60">This is just a sample. The full version provides more detailed and customizable output.</span>
                  <Link to="/app">
                    <Button variant="outline" size="sm" className="rounded-full border-primary/20 hover:bg-primary/5">
                      Try Full Version <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <div className="absolute inset-0 bg-grid opacity-50"></div>
        <div className="container relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Powerful Features</h2>
            <p className="text-foreground/70">Our AI content generator comes packed with features to help you create amazing content quickly and efficiently.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div 
                key={feature.title}
                className="feature-card p-6 rounded-xl glass-light dark:bg-card/20 border border-border/30 shadow-soft hover:shadow-md hover:border-primary/30 transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="p-3 bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-foreground/70 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-20 bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10 rounded-2xl p-8 border border-border/30">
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
                <div className="flex items-start space-x-3">
                  <Zap className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-medium mb-1">Lightning Fast</h4>
                    <p className="text-sm text-foreground/70">Generate high-quality content in seconds, not hours.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <ShieldCheck className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-medium mb-1">Reliable & Accurate</h4>
                    <p className="text-sm text-foreground/70">Content is fact-checked and optimized for quality.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Database className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-medium mb-1">Extensive Knowledge</h4>
                    <p className="text-sm text-foreground/70">Trained on diverse content across multiple domains.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Code className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-medium mb-1">Developer Friendly</h4>
                    <p className="text-sm text-foreground/70">Robust API for seamless integration.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-background dark:bg-background/50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-foreground/70">Choose the plan that works best for you. All plans include core features.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div 
                key={plan.name}
                className={`rounded-2xl p-6 border ${plan.popular ? 'border-primary/30 shadow-lg shadow-primary/10 pricing-popular' : 'border-border/30 shadow-soft'} 
                  ${plan.popular ? 'glass-light dark:glass' : 'bg-card/40 dark:bg-card/20'}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-end mb-4">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-foreground/60 ml-1">{plan.period}</span>}
                </div>
                <p className="text-foreground/70 text-sm mb-6">{plan.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary shrink-0 mr-2" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link to={plan.name.toLowerCase() === 'enterprise' ? '/contact' : '/signup'}>
                  <Button 
                    className={`w-full rounded-full ${plan.popular ? 'bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90' : 'bg-primary/10 text-primary hover:bg-primary/20 dark:bg-primary/20'}`}
                    variant={plan.popular ? 'default' : 'outline'}
                  >
                    {plan.buttonText}
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 relative">
        <div className="absolute inset-0 bg-grid opacity-50"></div>
        <div className="container relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">What Our Users Say</h2>
            <p className="text-foreground/70">Join thousands of satisfied users who create amazing content with our AI tool.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={testimonial.name}
                className="rounded-xl p-6 glass-light dark:bg-card/20 border border-border/30 shadow-soft"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="flex space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-4 w-4 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
                
                <p className="text-foreground/80 text-sm italic mb-6">"{testimonial.quote}"</p>
                
                <div className="flex items-center">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-10 h-10 rounded-full object-cover mr-3"
                  />
                  <div>
                    <h4 className="font-medium text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-foreground/60">{testimonial.role}, {testimonial.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Content Creation?</h2>
            <p className="text-white/80 mb-8">Join thousands of marketers, bloggers, and businesses creating amazing content in seconds.</p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button size="lg" className="rounded-full bg-white text-primary hover:bg-white/90 px-8 font-medium">
                  Sign Up Free <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
              <Link to="/app">
                <Button size="lg" variant="outline" className="rounded-full border-white/30 hover:bg-white/10 text-white px-6 font-medium">
                  Try Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-background dark:bg-background/70 py-12 border-t border-border/20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <div className="flex items-center space-x-3 mb-4">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-primary/20 blur-md"></div>
                  <div className="relative bg-gradient-to-br from-primary to-accent p-2 rounded-full overflow-hidden shadow-glow">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-300%">
                  AI Content Generator
                </h3>
              </div>
              <p className="text-sm text-foreground/70 mb-4">Powerful AI content generation for marketers, writers, and businesses.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="text-sm text-foreground/70 hover:text-primary">Features</a></li>
                <li><a href="#pricing" className="text-sm text-foreground/70 hover:text-primary">Pricing</a></li>
                <li><a href="#" className="text-sm text-foreground/70 hover:text-primary">API</a></li>
                <li><a href="#" className="text-sm text-foreground/70 hover:text-primary">Integrations</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-foreground/70 hover:text-primary">About</a></li>
                <li><a href="#" className="text-sm text-foreground/70 hover:text-primary">Blog</a></li>
                <li><a href="#" className="text-sm text-foreground/70 hover:text-primary">Careers</a></li>
                <li><a href="#testimonials" className="text-sm text-foreground/70 hover:text-primary">Testimonials</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-foreground/70 hover:text-primary">Privacy</a></li>
                <li><a href="#" className="text-sm text-foreground/70 hover:text-primary">Terms</a></li>
                <li><a href="#" className="text-sm text-foreground/70 hover:text-primary">Security</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border/20 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-foreground/60">&copy; {new Date().getFullYear()} AI Content Generator. All rights reserved to Avoy Baruah.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-foreground/60 hover:text-primary">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"></path>
                </svg>
              </a>
              <a href="#" className="text-foreground/60 hover:text-primary">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                </svg>
              </a>
              <a href="#" className="text-foreground/60 hover:text-primary">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd"></path>
                </svg>
              </a>
              <a href="#" className="text-foreground/60 hover:text-primary">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
