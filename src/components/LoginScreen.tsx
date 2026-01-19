import { Anchor, Ship, Lock, Mail, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  return (
    <div className="h-screen w-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Ocean Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1736532642597-f87caab7cb4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHdhdmVzJTIwbWFyaXRpbWV8ZW58MXx8fHwxNzYyMDk2NDAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-primary/20" />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 184, 212, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 184, 212, 0.2) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Floating Ships */}
      <div className="absolute top-20 left-20 opacity-20 animate-[float_6s_ease-in-out_infinite]">
        <Ship className="w-16 h-16 text-primary" />
      </div>
      <div className="absolute bottom-20 right-20 opacity-20 animate-[float_8s_ease-in-out_infinite]">
        <Ship className="w-20 h-20 text-primary" />
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md p-8">
        <div className="glassmorphism rounded-2xl p-8 border-2 border-primary/30 glow-effect">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-[#0097b2] mb-4 glow-effect">
              <Anchor className="w-10 h-10 text-background" />
            </div>
            <h1 className="text-primary mb-2 tracking-wider">Samudranatra</h1>
            <p className="text-foreground">AI-Powered Vessel Vision</p>
            <p className="text-sm text-muted-foreground mt-1">Maritime Fleet Safety & Compliance</p>
          </div>

          {/* Login Form */}
          <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="space-y-4">
            <div>
              <label className="block text-sm text-foreground mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="captain@maritime.com"
                  className="pl-10 bg-input-background border-border focus:border-primary"
                  defaultValue="demo@samudranatra.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-foreground mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="••••••••"
                  className="pl-10 bg-input-background border-border focus:border-primary"
                  defaultValue="password"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted-foreground cursor-pointer">
                <input type="checkbox" className="rounded border-border" />
                <span>Remember me</span>
              </label>
              <a href="#" className="text-primary hover:underline">
                Forgot password?
              </a>
            </div>

            <Button 
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-background"
            >
              Sign In
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-2 bg-card text-muted-foreground">OR</span>
            </div>
          </div>

          {/* SSO Options */}
          <div className="space-y-2">
            <Button variant="outline" className="w-full">
              Continue with Azure AD
            </Button>
            <Button variant="outline" className="w-full">
              Continue with Google Workspace
            </Button>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center text-xs text-muted-foreground">
            <p>By signing in, you agree to our Terms of Service</p>
            <p className="mt-2">Need help? Contact support@samudranatra.com</p>
          </div>
        </div>

        {/* Version Info */}
        <div className="text-center mt-4 text-xs text-muted-foreground">
          Samudranatra Dashboard v2.4.1 • Secure Connection
        </div>
      </div>

      {/* Decorative Wave Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-20">
        <svg viewBox="0 0 1440 320" className="w-full h-full">
          <path
            fill="url(#wave-gradient)"
            fillOpacity="0.4"
            d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,149.3C960,160,1056,160,1152,138.7C1248,117,1344,75,1392,53.3L1440,32L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00b8d4" />
              <stop offset="100%" stopColor="#0097b2" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
