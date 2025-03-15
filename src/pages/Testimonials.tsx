
import React from 'react';
import { Star, ArrowRight, Quote } from 'lucide-react';
import Header from '@/components/Header';
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Testimonials: React.FC = () => {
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
    {
      name: "Michael Rodriguez",
      role: "Blog Editor",
      company: "Digital Insights",
      image: "https://randomuser.me/api/portraits/men/22.jpg",
      quote: "I was skeptical about AI-generated content, but the quality is exceptional. It's become an essential part of our editorial workflow.",
      rating: 5
    },
    {
      name: "Emma Wilson",
      role: "E-commerce Manager",
      company: "StyleHub",
      image: "https://randomuser.me/api/portraits/women/17.jpg",
      quote: "We use this tool for all our product descriptions now. It's increased our conversion rates by 25% and saved our team countless hours.",
      rating: 5
    },
    {
      name: "Rajiv Mehta",
      role: "Content Strategist",
      company: "Global Solutions",
      image: "https://randomuser.me/api/portraits/men/67.jpg",
      quote: "The versatility of this AI is impressive. From technical documents to creative marketing campaigns, it delivers high-quality content every time.",
      rating: 4
    },
  ];

  const featuredTestimonials = [
    {
      name: "Jessica Adams",
      role: "Chief Marketing Officer",
      company: "Enterprise Solutions Inc.",
      image: "https://randomuser.me/api/portraits/women/28.jpg",
      quote: "After implementing this AI content generator across our organization, we've seen a 40% increase in content output and a 35% reduction in production costs. The ROI has been extraordinary.",
    },
    {
      name: "Thomas Wright",
      role: "Head of Content",
      company: "Media Innovations",
      image: "https://randomuser.me/api/portraits/men/34.jpg",
      quote: "What sets this platform apart is not just the quality of the AI, but the intuitive interface and excellent customer support. It's a complete package that has revolutionized our workflow.",
    }
  ];

  return (
    <div className="min-h-screen bg-background dark:bg-gradient-to-b dark:from-background dark:to-background/70">
      <Header />
      
      <main className="container py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold mb-4">What Our Users Say</h1>
          <p className="text-xl text-foreground/70">
            Join thousands of satisfied users who create amazing content with our AI tool.
          </p>
        </div>

        {/* Featured testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          {featuredTestimonials.map((testimonial, index) => (
            <div 
              key={testimonial.name}
              className="rounded-xl p-8 bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10 border border-border/30 shadow-soft"
            >
              <div className="flex justify-center mb-6">
                <Quote className="h-10 w-10 text-primary/30" />
              </div>
              <p className="text-foreground/80 text-lg italic mb-6 text-center">"{testimonial.quote}"</p>
              
              <div className="flex items-center justify-center">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full object-cover mr-4 border-2 border-primary/20"
                />
                <div>
                  <h4 className="font-medium">{testimonial.name}</h4>
                  <p className="text-sm text-foreground/60">{testimonial.role}, {testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* All testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.name}
              className="rounded-xl p-6 glass-light dark:bg-card/20 border border-border/30 shadow-soft"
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
            </div>
          ))}
        </div>

        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Join Our Satisfied Customers</h2>
          <p className="text-lg text-foreground/70 mb-8">
            Experience the power of AI content generation and see why thousands of businesses trust our platform.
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

export default Testimonials;
