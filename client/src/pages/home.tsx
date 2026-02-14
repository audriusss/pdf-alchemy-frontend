import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Sparkles, FileText, PenTool, Scissors, Zap, Shield, Upload } from "lucide-react";
import heroImage from "@/assets/hero-mockup.png";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/20 blur-[120px] rounded-full -z-10 opacity-50 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-blue-500/10 blur-[100px] rounded-full -z-10 opacity-30 pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Sparkles className="size-3.5" />
              <span>New: AI-Powered Text Editing</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100">
              Edit, Merge, Sign and <br />
              <span className="text-gradient-primary">Transform PDFs</span> in Seconds
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mb-10 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
              Stop struggling with clunky PDF software. Upload your document, apply AI-powered changes, and download instantly. No installation required.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 animate-in fade-in slide-in-from-bottom-7 duration-700 delay-300">
              <Button size="lg" className="rounded-full px-8 text-lg h-12 shadow-lg shadow-primary/25" asChild>
                <Link href="/dashboard">
                  Start for Free
                  <ArrowRight className="ml-2 size-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-8 text-lg h-12 bg-background/50 backdrop-blur-sm">
                See How It Works
              </Button>
            </div>
          </div>

          <div className="relative max-w-5xl mx-auto animate-in fade-in zoom-in-95 duration-1000 delay-500">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-card/30 backdrop-blur-sm relative group">
              <img 
                src={heroImage} 
                alt="Dashboard Preview" 
                className="w-full h-full object-cover opacity-90 transition-opacity group-hover:opacity-100" 
              />
              
              {/* Floating UI Elements Mockup (CSS only overlays) */}
              <div className="absolute top-1/4 left-10 p-4 rounded-xl bg-card/80 backdrop-blur-md border border-white/10 shadow-xl transform -rotate-6 animate-float">
                <div className="flex items-center gap-3 mb-2">
                  <div className="size-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                    <Check className="size-4" />
                  </div>
                  <div>
                    <div className="h-2 w-20 bg-foreground/20 rounded-full mb-1" />
                    <div className="h-2 w-12 bg-foreground/10 rounded-full" />
                  </div>
                </div>
              </div>

              <div className="absolute bottom-1/4 right-10 p-4 rounded-xl bg-card/80 backdrop-blur-md border border-white/10 shadow-xl transform rotate-3 animate-float delay-1000">
                <div className="flex items-center gap-3">
                   <div className="size-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-500">
                    <PenTool className="size-5" />
                   </div>
                   <div className="text-sm font-medium">Signature Added</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need for PDFs</h2>
            <p className="text-muted-foreground text-lg">Powerful tools to manage your documents without the headache.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                icon: Sparkles, 
                title: "AI Text Replace", 
                desc: "Edit text directly in your PDF matching the original font.",
                color: "text-purple-500",
                bg: "bg-purple-500/10"
              },
              { 
                icon: PenTool, 
                title: "Add Signature", 
                desc: "Create and apply legally binding e-signatures in seconds.",
                color: "text-blue-500",
                bg: "bg-blue-500/10"
              },
              { 
                icon: FileText, 
                title: "Merge PDFs", 
                desc: "Combine up to 50 documents into a single organized file.",
                color: "text-green-500",
                bg: "bg-green-500/10"
              },
              { 
                icon: Scissors, 
                title: "Split Pages", 
                desc: "Extract specific pages or split documents instantly.",
                color: "text-orange-500",
                bg: "bg-orange-500/10"
              },
            ].map((feature, i) => (
              <div key={i} className="bg-card border border-border/50 p-6 rounded-2xl hover:border-primary/50 transition-colors group">
                <div className={`size-12 rounded-xl ${feature.bg} ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="size-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How it works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-border to-transparent" />

            {[
              { step: "01", title: "Upload", desc: "Drag & drop your file or import from cloud." },
              { step: "02", title: "Action", desc: "Choose your tool: edit, sign, merge or split." },
              { step: "03", title: "Download", desc: "Get your processed file instantly." },
            ].map((item, i) => (
              <div key={i} className="relative flex flex-col items-center text-center">
                <div className="size-24 rounded-2xl bg-card border border-border shadow-lg flex items-center justify-center text-2xl font-bold mb-6 z-10 relative group hover:-translate-y-2 transition-transform duration-300">
                  <span className="text-muted-foreground/20 group-hover:text-primary/20 transition-colors absolute text-6xl font-black -z-10 blur-[1px]">
                    {item.step}
                  </span>
                  {i === 0 && <Upload className="size-8 text-primary" />}
                  {i === 1 && <Zap className="size-8 text-primary" />}
                  {i === 2 && <ArrowRight className="size-8 text-primary" />}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground max-w-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, transparent pricing</h2>
            <p className="text-muted-foreground text-lg">Start for free, upgrade when you need more power.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Free Plan */}
            <div className="bg-card/50 border border-border rounded-2xl p-8 hover:border-primary/30 transition-all">
              <h3 className="text-2xl font-bold mb-2">Free</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <p className="text-muted-foreground mb-8">Perfect for quick, one-off tasks.</p>
              
              <ul className="space-y-4 mb-8">
                {["3 documents per day", "Basic editing tools", "Standard export quality", "7-day file history"].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="size-5 text-muted-foreground" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button variant="outline" className="w-full rounded-full h-12" asChild>
                <Link href="/dashboard">Get Started</Link>
              </Button>
            </div>

            {/* One-Time Plan */}
            <div className="bg-card/50 border border-border rounded-2xl p-8 hover:border-primary/30 transition-all relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <Zap className="size-12" />
              </div>
              <h3 className="text-2xl font-bold mb-2">One-Time 12 Hour Access</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold">9€</span>
                <span className="text-muted-foreground">/one-time payment</span>
              </div>
              <p className="text-muted-foreground mb-8">Full Pro access for 12 hours. No subscription required.</p>
              
              <ul className="space-y-4 mb-8">
                {["Unlimited documents", "AI Text Editing", "eSignatures", "No file size limits", "Instant activation"].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="size-5 text-muted-foreground" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button variant="outline" className="w-full rounded-full h-12" asChild>
                <Link href="/dashboard">Buy 12-Hour Access</Link>
              </Button>
            </div>

            {/* Pro Plan */}
            <div className="bg-card border border-primary/50 rounded-2xl p-8 relative shadow-2xl shadow-primary/10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                Best Value
              </div>
              
              <h3 className="text-2xl font-bold mb-2">Pro Subscription</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold">19€</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <p className="text-muted-foreground mb-8">For power users who need professional tools daily.</p>
              
              <ul className="space-y-4 mb-8">
                {["Everything in One-Time", "Unlimited documents", "AI Text Editing (Beta)", "eSignatures & Security", "Priority Support"].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="size-5 text-primary" />
                    <span className="text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button className="w-full rounded-full h-12" asChild>
                <Link href="/dashboard">Upgrade to Pro</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 font-bold text-lg">
              <div className="size-6 rounded bg-primary/20 flex items-center justify-center text-primary">
                <FileText className="size-3" />
              </div>
              <span>Fast Online Document Manager</span>
            </div>
            
            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
            </div>
            
            <p className="text-sm text-muted-foreground">
              © 2026 Fast Online Document Manager Inc.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
