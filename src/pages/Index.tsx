
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);
  
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 bg-gradient-to-b from-white to-secondary/30">
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="bg-shield-red p-6 rounded-full shadow-lg">
              <Shield className="w-16 h-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">PropertyShield AI</h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Emergency Readiness & Response Platform for Property Managers
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-shield-red hover:bg-shield-red/90"
              onClick={() => navigate('/')}
            >
              Login
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate('/')}
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
      
      {/* Features Section */}
      <div className="bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-muted/50 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-shield-red" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Emergency Readiness</h3>
              <p className="text-muted-foreground">
                Prepare your properties with comprehensive emergency plans and response procedures.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-muted/50 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-shield-red" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Alert System</h3>
              <p className="text-muted-foreground">
                Quickly notify all relevant parties during emergencies with our alert system.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-muted/50 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-shield-red" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Vendor Management</h3>
              <p className="text-muted-foreground">
                Manage your emergency response vendors and prioritize contacts for quick action.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="bg-shield-dark text-white py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Protect Your Properties?</h2>
          <p className="text-xl mb-8">
            Join property managers nationwide who trust PropertyShield AI for emergency readiness.
          </p>
          <Button 
            size="lg" 
            className="bg-shield-red hover:bg-shield-red/90"
            onClick={() => navigate('/')}
          >
            Get Started
          </Button>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-muted/30 py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <Shield className="w-6 h-6 text-shield-red mr-2" />
            <span className="font-bold">PropertyShield AI</span>
          </div>
          
          <div className="text-sm text-muted-foreground">
            © 2025 PropertyShield AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
