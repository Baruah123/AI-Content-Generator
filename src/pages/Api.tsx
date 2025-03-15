
import React from 'react';
import { Code, Copy, Terminal, ArrowRight, CheckCircle, Package, Server, ExternalLink, Database } from 'lucide-react';
import Header from '@/components/Header';
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ApiPage: React.FC = () => {
  const codeSnippets = {
    curl: `curl -X POST \\
  https://api.aicontentgenerator.com/v1/generate \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "prompt": "Write a blog post about sustainable living",
    "max_tokens": 500,
    "temperature": 0.7
  }'`,
    javascript: `const response = await fetch('https://api.aicontentgenerator.com/v1/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  body: JSON.stringify({
    prompt: 'Write a blog post about sustainable living',
    max_tokens: 500,
    temperature: 0.7
  })
});

const data = await response.json();
console.log(data.content);`,
    python: `import requests

response = requests.post(
    'https://api.aicontentgenerator.com/v1/generate',
    headers={
        'Content-Type': 'application/json',
        'Authorization': 'Bearer YOUR_API_KEY'
    },
    json={
        'prompt': 'Write a blog post about sustainable living',
        'max_tokens': 500,
        'temperature': 0.7
    }
)

data = response.json()
print(data['content'])`
  };

  const endpoints = [
    {
      name: "/v1/generate",
      description: "Generate content based on a prompt",
      method: "POST",
      parameters: [
        { name: "prompt", type: "string", required: true, description: "The prompt to generate content from" },
        { name: "max_tokens", type: "integer", required: false, description: "Maximum number of tokens to generate" },
        { name: "temperature", type: "float", required: false, description: "Controls randomness (0-1)" }
      ]
    },
    {
      name: "/v1/templates",
      description: "Get available content templates",
      method: "GET",
      parameters: [
        { name: "category", type: "string", required: false, description: "Filter templates by category" }
      ]
    },
    {
      name: "/v1/analyze",
      description: "Analyze existing content",
      method: "POST",
      parameters: [
        { name: "content", type: "string", required: true, description: "The content to analyze" },
        { name: "analysis_type", type: "string", required: false, description: "Type of analysis to perform" }
      ]
    }
  ];

  const apiPlans = [
    {
      name: "Developer",
      price: "$49",
      period: "/month",
      description: "For individual developers and small projects",
      features: [
        "10,000 API calls per month",
        "Standard generation speed",
        "Basic templates access",
        "Email support"
      ]
    },
    {
      name: "Business",
      price: "$199",
      period: "/month",
      description: "For growing businesses with moderate API needs",
      features: [
        "50,000 API calls per month",
        "Priority generation speed",
        "All templates access",
        "Dedicated support channel",
        "Custom template creation"
      ]
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large-scale applications with high volume needs",
      features: [
        "Custom API call volume",
        "Highest priority generation",
        "Custom model fine-tuning",
        "Dedicated account manager",
        "Service Level Agreement",
        "Custom integration support"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background dark:bg-gradient-to-b dark:from-background dark:to-background/70">
      <Header />
      
      <main className="container py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold mb-4">Developer API</h1>
          <p className="text-xl text-foreground/70">
            Integrate powerful AI content generation directly into your applications.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" className="rounded-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-md shadow-primary/20 px-8 font-medium">
              Get API Key <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <a href="#docs">
              <Button size="lg" variant="outline" className="rounded-full border-primary/20 hover:bg-primary/5 px-6 font-medium">
                View Documentation
              </Button>
            </a>
          </div>
        </div>

        {/* API Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          <div className="feature-card p-6 rounded-xl glass-light dark:bg-card/20 border border-border/30 shadow-soft">
            <div className="p-3 bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
              <Server className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">RESTful API</h3>
            <p className="text-foreground/70 text-sm">Simple and intuitive REST API with JSON responses for easy integration into any application.</p>
          </div>
          
          <div className="feature-card p-6 rounded-xl glass-light dark:bg-card/20 border border-border/30 shadow-soft">
            <div className="p-3 bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
              <Package className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">SDKs Available</h3>
            <p className="text-foreground/70 text-sm">Official client libraries for JavaScript, Python, Ruby, and PHP to speed up your development.</p>
          </div>
          
          <div className="feature-card p-6 rounded-xl glass-light dark:bg-card/20 border border-border/30 shadow-soft">
            <div className="p-3 bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
              <Database className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">High Availability</h3>
            <p className="text-foreground/70 text-sm">99.9% uptime with global CDN distribution for low-latency responses wherever your users are.</p>
          </div>
        </div>

        {/* Code examples */}
        <div id="docs" className="bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10 rounded-2xl p-8 border border-border/30 mb-16">
          <h2 className="text-2xl font-bold mb-6">Quick Start Guide</h2>
          
          <Tabs defaultValue="curl" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="curl">cURL</TabsTrigger>
              <TabsTrigger value="javascript">JavaScript</TabsTrigger>
              <TabsTrigger value="python">Python</TabsTrigger>
            </TabsList>
            {Object.entries(codeSnippets).map(([language, code]) => (
              <TabsContent key={language} value={language} className="relative">
                <div className="bg-card/80 dark:bg-background/80 rounded-lg p-4 overflow-auto">
                  <pre className="text-sm font-mono">
                    <code>{code}</code>
                  </pre>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="absolute top-2 right-2 h-8 w-8 p-0"
                  onClick={() => navigator.clipboard.writeText(code)}
                >
                  <Copy className="h-4 w-4" />
                  <span className="sr-only">Copy code</span>
                </Button>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* API Endpoints */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6">API Endpoints</h2>
          
          <div className="space-y-6">
            {endpoints.map((endpoint) => (
              <div key={endpoint.name} className="rounded-xl p-6 glass-light dark:bg-card/20 border border-border/30 shadow-soft">
                <div className="flex items-center mb-4">
                  <span className={`text-xs font-bold px-2 py-1 rounded ${endpoint.method === 'GET' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                    {endpoint.method}
                  </span>
                  <code className="text-lg font-mono ml-3">{endpoint.name}</code>
                </div>
                
                <p className="text-foreground/70 mb-4">{endpoint.description}</p>
                
                <h4 className="font-semibold text-sm mb-2">Parameters:</h4>
                <ul className="space-y-2">
                  {endpoint.parameters.map((param) => (
                    <li key={param.name} className="text-sm">
                      <code className="bg-primary/10 px-1 py-0.5 rounded text-primary">{param.name}</code>
                      <span className="text-foreground/60 ml-2">({param.type})</span>
                      {param.required && <span className="text-red-500 ml-1">*</span>}
                      <span className="ml-2">{param.description}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* API Pricing */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-center">API Pricing Plans</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {apiPlans.map((plan) => (
              <div 
                key={plan.name}
                className="rounded-2xl p-6 border border-border/30 shadow-soft bg-card/40 dark:bg-card/20"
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
                
                <Button 
                  className="w-full rounded-full bg-primary/10 text-primary hover:bg-primary/20 dark:bg-primary/20"
                  variant="outline"
                >
                  {plan.name === "Enterprise" ? "Contact Sales" : "Subscribe"}
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Developer Resources */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Developer Resources</h2>
          <p className="text-lg text-foreground/70 mb-8">
            Explore our comprehensive documentation and resources to get the most out of our API.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mb-8">
            <a href="#" className="flex items-center p-4 rounded-lg border border-border/30 hover:border-primary/30 transition-all">
              <Terminal className="h-5 w-5 text-primary mr-3" />
              <span>Full API Documentation</span>
              <ExternalLink className="h-4 w-4 ml-auto" />
            </a>
            <a href="#" className="flex items-center p-4 rounded-lg border border-border/30 hover:border-primary/30 transition-all">
              <Code className="h-5 w-5 text-primary mr-3" />
              <span>Code Examples & Tutorials</span>
              <ExternalLink className="h-4 w-4 ml-auto" />
            </a>
            <a href="#" className="flex items-center p-4 rounded-lg border border-border/30 hover:border-primary/30 transition-all">
              <Package className="h-5 w-5 text-primary mr-3" />
              <span>SDK Downloads</span>
              <ExternalLink className="h-4 w-4 ml-auto" />
            </a>
            <a href="#" className="flex items-center p-4 rounded-lg border border-border/30 hover:border-primary/30 transition-all">
              <Database className="h-5 w-5 text-primary mr-3" />
              <span>API Status & Metrics</span>
              <ExternalLink className="h-4 w-4 ml-auto" />
            </a>
          </div>
          <Button className="rounded-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-md shadow-primary/20 px-8 font-medium">
            Get Started with the API <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </main>
    </div>
  );
};

export default ApiPage;
