import { Search, Shield, TrendingUp, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1E3A5F] to-[#0F1F3A]">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1657974361095-4d5f3fb381fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMG1pc2luZm9ybWF0aW9ufGVufDF8fHx8MTc2MDc3Mjc5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-[#3498DB]/20 text-[#3498DB] px-4 py-2 rounded-full mb-6">
              <Shield className="w-4 h-4" />
              <span className="text-sm">AI-Powered Detection</span>
            </div>

            <h1 className="text-white mb-6 max-w-4xl mx-auto tracking-tight">
              Detecting Fake Reviews and Misinformation in Social Media Posts
            </h1>

            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Analyze. Detect. Trust the truth in online content.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-[#3498DB] hover:bg-[#2980B9] text-white"
                onClick={() => onNavigate("try-it")}
              >
                <Search className="w-5 h-5 mr-2" />
                Try the Detector
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
                onClick={() => onNavigate("how-it-works")}
              >
                Learn How It Works
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="bg-white/5 border-white/10 p-8 text-white hover:bg-white/10 transition-colors">
            <div className="w-12 h-12 bg-[#3498DB]/20 rounded-lg flex items-center justify-center mb-4">
              <Search className="w-6 h-6 text-[#3498DB]" />
            </div>
            <h3 className="mb-3">Advanced NLP Analysis</h3>
            <p className="text-white/70">
              Leveraging VADER, TextBlob, and TF-IDF to analyze sentiment, extract keywords, and identify suspicious patterns in text.
            </p>
          </Card>

          <Card className="bg-white/5 border-white/10 p-8 text-white hover:bg-white/10 transition-colors">
            <div className="w-12 h-12 bg-[#E74C3C]/20 rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-[#E74C3C]" />
            </div>
            <h3 className="mb-3">Real-Time Detection</h3>
            <p className="text-white/70">
              Instantly analyze reviews and social media posts to determine authenticity with confidence scores and detailed explanations.
            </p>
          </Card>

          <Card className="bg-white/5 border-white/10 p-8 text-white hover:bg-white/10 transition-colors">
            <div className="w-12 h-12 bg-[#2ECC71]/20 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-[#2ECC71]" />
            </div>
            <h3 className="mb-3">Visual Insights</h3>
            <p className="text-white/70">
              Interactive dashboards with word clouds, sentiment charts, and entity extraction to understand patterns in misinformation.
            </p>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white/5 rounded-2xl p-12 border border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl text-[#3498DB] mb-2">98%</div>
              <div className="text-white/70">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-4xl text-[#3498DB] mb-2">50K+</div>
              <div className="text-white/70">Reviews Analyzed</div>
            </div>
            <div>
              <div className="text-4xl text-[#3498DB] mb-2">15K+</div>
              <div className="text-white/70">Fake Posts Detected</div>
            </div>
            <div>
              <div className="text-4xl text-[#3498DB] mb-2">24/7</div>
              <div className="text-white/70">Monitoring</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-[#3498DB] to-[#2980B9] rounded-2xl p-12 text-center">
          <h2 className="text-white mb-4">Ready to Detect Misinformation?</h2>
          <p className="text-white/90 mb-8 text-lg max-w-2xl mx-auto">
            Start analyzing reviews and social media posts with our AI-powered detection system.
          </p>
          <Button
            size="lg"
            className="bg-white text-[#1E3A5F] hover:bg-white/90"
            onClick={() => onNavigate("try-it")}
          >
            Get Started Now
          </Button>
        </div>
      </section>
    </div>
  );
}
