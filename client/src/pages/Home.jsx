import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ChefHat, TrendingUp, Heart, Sparkles, ArrowRight } from 'lucide-react';
import { Button, Card } from '../components/ui';

const Home = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: <ChefHat className="h-8 w-8" />,
      title: 'Diverse Recipes',
      description: 'Access a wide variety of healthy recipes for every diet type'
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: 'Smart Diet Plans',
      description: 'Get personalized diet plans based on your health goals'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Track Favorites',
      description: 'Save and organize your favorite recipes for quick access'
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: 'Health Metrics',
      description: 'Calculate BMI and daily calorie needs automatically'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="veggie-hero relative overflow-hidden py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/40 via-white to-green-50/30"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          <div className="animate-fadeIn">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-slate-900 via-brand-700 to-accent-600 bg-clip-text text-transparent mb-8 leading-tight">
              Your Smart Diet &<br />Recipe Generator
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Discover personalized meal plans and delicious recipes tailored to your health goals with AI-powered recommendations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {user ? (
                <>
                  <Button as={Link} to="/generate-plan" size="xl" variant="gradient" rightIcon={<ArrowRight className="h-5 w-5" />}>
                    Generate My Diet Plan
                  </Button>
                  <Button as={Link} to="/recipes" size="xl" variant="secondary">
                    Browse Recipes
                  </Button>
                </>
              ) : (
                <>
                  <Button as={Link} to="/register" size="xl" variant="gradient" rightIcon={<ArrowRight className="h-5 w-5" />}>
                    Get Started Free
                  </Button>
                  <Button as={Link} to="/recipes" size="xl" variant="secondary">
                    Explore Recipes
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="veggie-section py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-heading mb-4">
              Why Choose Smart Diet?
            </h2>
            <p className="subheading mx-auto">
              Experience the future of personalized nutrition with our AI-powered platform
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} variant="glass" className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-brand-100 to-accent-100 text-brand-600 rounded-3xl mb-6 group-hover:shadow-soft transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="py-24 px-4">
          <Card className="max-w-4xl mx-auto text-center bg-gradient-to-br from-brand-600 via-brand-500 to-accent-500 text-white border-0">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Start Your Health Journey?
            </h2>
            <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
              Join thousands of users achieving their health goals with personalized diet plans powered by AI
            </p>
            <Button as={Link} to="/register" size="xl" className="bg-white text-brand-600 hover:bg-slate-50" rightIcon={<ArrowRight className="h-5 w-5" />}>
              Create Your Free Account
            </Button>
          </Card>
        </section>
      )}
    </div>
  );
};

export default Home;
