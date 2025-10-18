import { FileText, Brain, BarChart3, CheckCircle, AlertTriangle } from "lucide-react";
import { Card } from "./ui/card";

export function HowItWorksPage() {
  const steps = [
    {
      step: 1,
      title: "Text Input",
      description: "User enters any review, tweet, or social media post into the system for analysis.",
      icon: FileText,
      color: "#3498DB",
      details: [
        "Accept text from various sources",
        "Support multiple languages",
        "Handle different content formats"
      ]
    },
    {
      step: 2,
      title: "NLP Preprocessing",
      description: "Advanced natural language processing techniques prepare the text for analysis.",
      icon: Brain,
      color: "#9B59B6",
      details: [
        "Tokenization - Breaking text into individual words",
        "Stopword Removal - Filtering common words",
        "Lemmatization - Converting words to base form",
        "Using spaCy and NLTK libraries"
      ]
    },
    {
      step: 3,
      title: "Sentiment & Truth Detection",
      description: "Multiple AI models analyze the text to determine authenticity and sentiment.",
      icon: BarChart3,
      color: "#E74C3C",
      details: [
        "VADER Sentiment Analyzer (NLTK) - Emotion detection",
        "TextBlob Polarity - Positive/Negative scoring",
        "TF-IDF Keyword Extraction - Important terms",
        "Fake review classification using trained models",
        "Pattern recognition for bot-generated content"
      ]
    },
    {
      step: 4,
      title: "Visualization & Results",
      description: "Comprehensive visual representation of analysis results with explanations.",
      icon: CheckCircle,
      color: "#2ECC71",
      details: [
        "Sentiment breakdown bar chart",
        "Word cloud of key terms",
        "Fake/Genuine probability gauge",
        "Confidence score (0-100%)",
        "Highlighted suspicious keywords",
        "Detailed reasoning explanation"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#1E3A5F] to-[#2C5282] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Brain className="w-8 h-8 text-[#3498DB]" />
            <h1 className="tracking-tight">How It Works</h1>
          </div>
          <p className="text-xl text-white/80 max-w-3xl">
            Our AI-powered system uses advanced natural language processing and machine learning to detect fake reviews and misinformation in four comprehensive steps.
          </p>
        </div>
      </div>

      {/* Steps Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              {/* Connecting Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute left-[60px] top-[120px] w-0.5 h-[calc(100%+3rem)] bg-gradient-to-b from-gray-300 to-transparent" />
              )}

              <div className="grid md:grid-cols-12 gap-8 items-start">
                {/* Step Number & Icon */}
                <div className="md:col-span-2 flex md:flex-col items-center md:items-start gap-4">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl relative z-10"
                    style={{ backgroundColor: step.color }}
                  >
                    {step.step}
                  </div>
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${step.color}20` }}
                  >
                    <step.icon className="w-6 h-6" style={{ color: step.color }} />
                  </div>
                </div>

                {/* Content */}
                <div className="md:col-span-10">
                  <Card className="p-8 hover:shadow-lg transition-shadow">
                    <h2 className="text-[#1E3A5F] mb-3">{step.title}</h2>
                    <p className="text-gray-600 mb-6 text-lg">
                      {step.description}
                    </p>
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h4 className="text-sm text-[#1E3A5F] mb-3">Key Components:</h4>
                      <ul className="space-y-2">
                        {step.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-2 text-gray-700">
                            <CheckCircle className="w-5 h-5 text-[#2ECC71] flex-shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technology Stack */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-[#1E3A5F] mb-12">Technology Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "spaCy", desc: "NLP Processing" },
              { name: "NLTK", desc: "VADER Sentiment" },
              { name: "TextBlob", desc: "Polarity Analysis" },
              { name: "TF-IDF", desc: "Keyword Extraction" },
              { name: "scikit-learn", desc: "Classification" },
              { name: "Pandas", desc: "Data Analysis" },
              { name: "Plotly", desc: "Visualization" },
              { name: "React", desc: "User Interface" }
            ].map((tech) => (
              <Card key={tech.name} className="p-6 text-center hover:shadow-md transition-shadow">
                <div className="text-[#1E3A5F] mb-2">{tech.name}</div>
                <div className="text-sm text-gray-600">{tech.desc}</div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Detection Criteria */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-center text-[#1E3A5F] mb-12">What We Detect</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 border-l-4 border-[#E74C3C]">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-[#E74C3C]" />
              <h3 className="text-[#E74C3C]">Fake Indicators</h3>
            </div>
            <ul className="space-y-2 text-gray-700">
              <li>• Excessive positive/negative sentiment</li>
              <li>• Generic or template-like language</li>
              <li>• Unnatural keyword stuffing</li>
              <li>• Bot-generated patterns</li>
              <li>• Suspicious timing patterns</li>
              <li>• Repetitive phrases</li>
            </ul>
          </Card>

          <Card className="p-8 border-l-4 border-[#2ECC71]">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-6 h-6 text-[#2ECC71]" />
              <h3 className="text-[#2ECC71]">Genuine Indicators</h3>
            </div>
            <ul className="space-y-2 text-gray-700">
              <li>• Balanced sentiment expression</li>
              <li>• Specific details and examples</li>
              <li>• Natural language flow</li>
              <li>• Personal experiences</li>
              <li>• Contextual relevance</li>
              <li>• Unique writing style</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
