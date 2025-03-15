
import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Pricing: React.FC = () => {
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

  return (
    <div className="min-h-screen bg-background dark:bg-gradient-to-b dark:from-background dark:to-background/70">
      <Header />
      
      <main className="container py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-xl text-foreground/70">
            Choose the plan that works best for you. All plans include core features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {pricingPlans.map((plan, index) => (
            <div 
              key={plan.name}
              className={`rounded-2xl p-6 border ${plan.popular ? 'border-primary/30 shadow-lg shadow-primary/10 pricing-popular' : 'border-border/30 shadow-soft'} 
                ${plan.popular ? 'glass-light dark:glass' : 'bg-card/40 dark:bg-card/20'}`}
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
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10 rounded-2xl p-8 border border-border/30 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold mb-4 text-center">Frequently Asked Questions</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="space-y-2">
              <h4 className="font-semibold">Can I change my plan later?</h4>
              <p className="text-sm text-foreground/70">Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of the next billing cycle.</p>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-semibold">What payment methods do you accept?</h4>
              <p className="text-sm text-foreground/70">We accept all major credit cards, PayPal, and for Enterprise customers, we also support invoicing.</p>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-semibold">Is there a contract or commitment?</h4>
              <p className="text-sm text-foreground/70">No. All plans are month-to-month with no long-term contracts. You can cancel anytime.</p>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-semibold">Do you offer refunds?</h4>
              <p className="text-sm text-foreground/70">Yes, we offer a 14-day money-back guarantee if you're not satisfied with our service.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Pricing;
