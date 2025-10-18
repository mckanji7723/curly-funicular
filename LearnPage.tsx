import { Card } from "./ui/card";
import { AlertTriangle, CheckCircle, Bot, DollarSign, TrendingUp, MessageSquare, Shield } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

export function LearnPage() {
  const misinformationTypes = [
    {
      title: "Fake Testimonials",
      description: "Fabricated reviews written to promote or damage products/services",
      icon: MessageSquare,
      color: "#E74C3C",
      examples: [
        "Overly positive reviews with generic praise",
        "Extremely negative reviews without specific details",
        "Multiple reviews posted in short time periods"
      ],
      detection: [
        "Excessive use of superlatives",
        "Lack of specific product details",
        "Unnatural language patterns"
      ]
    },
    {
      title: "Bot-Generated Comments",
      description: "Automated content created by AI or scripts to manipulate opinions",
      icon: Bot,
      color: "#9B59B6",
      examples: [
        "Repetitive phrases across multiple posts",
        "Generic template-based responses",
        "Grammatically perfect but contextually odd"
      ],
      detection: [
        "Pattern matching algorithms",
        "Temporal analysis of posting frequency",
        "Language model comparison"
      ]
    },
    {
      title: "SEO Spamdexing",
      description: "Keyword-stuffed content designed to manipulate search rankings",
      icon: TrendingUp,
      color: "#F39C12",
      examples: [
        "Excessive keyword repetition",
        "Irrelevant links and content",
        "Hidden text with keyword stuffing"
      ],
      detection: [
        "TF-IDF anomaly detection",
        "Keyword density analysis",
        "Semantic coherence checking"
      ]
    },
    {
      title: "Manipulated Sentiment",
      description: "Artificially polarized content to sway public opinion",
      icon: DollarSign,
      color: "#3498DB",
      examples: [
        "Paid reviews with incentivized opinions",
        "Coordinated campaigns with similar messaging",
        "Astroturfing fake grassroots movements"
      ],
      detection: [
        "Sentiment polarity extremes",
        "Account coordination analysis",
        "Timing pattern recognition"
      ]
    }
  ];

  const realWorldExamples = [
    {
      category: "Fake Review",
      text: "This is the BEST product I've ever used! AMAZING quality! 100% recommend! Perfect in every way! You MUST buy this!",
      indicators: [
        "Excessive use of capital letters and exclamation marks",
        "Multiple superlatives without specific details",
        "Pressure to purchase without context",
        "Lack of personal experience details"
      ],
      verdict: "Likely Fake - 89% confidence"
    },
    {
      category: "Genuine Review",
      text: "I bought this for my home office setup. The build quality is good, though the instructions could be clearer. Installation took about 45 minutes. Works well for my needs, but I wish it had more color options.",
      indicators: [
        "Specific use case mentioned",
        "Balanced pros and cons",
        "Concrete time and detail references",
        "Personal context provided"
      ],
      verdict: "Likely Genuine - 92% confidence"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#1E3A5F] to-[#2C5282] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-[#3498DB]" />
            <h1 className="tracking-tight">Learn About Misinformation</h1>
          </div>
          <p className="text-xl text-white/80 max-w-3xl">
            Understanding fake reviews and misinformation: types, detection methods, and real-world examples.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introduction */}
        <Card className="p-8 mb-12 border-l-4 border-[#3498DB]">
          <h2 className="text-[#1E3A5F] mb-4">Why Detecting Misinformation Matters</h2>
          <p className="text-gray-700 mb-4">
            In today's digital landscape, fake reviews and misinformation can significantly impact consumer decisions, brand reputation, and public discourse. Studies show that:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li>• 90% of consumers read online reviews before making a purchase</li>
            <li>• Fake reviews can increase conversion rates by up to 270%</li>
            <li>• Social media misinformation spreads 6x faster than factual content</li>
            <li>• An estimated 30-40% of online reviews may be fake or manipulated</li>
          </ul>
        </Card>

        {/* Types of Misinformation */}
        <div className="mb-12">
          <h2 className="text-[#1E3A5F] mb-6">Common Types of Misinformation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {misinformationTypes.map((type) => (
              <Card key={type.title} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${type.color}20` }}
                  >
                    <type.icon className="w-6 h-6" style={{ color: type.color }} />
                  </div>
                  <div>
                    <h3 className="text-[#1E3A5F] mb-2">{type.title}</h3>
                    <p className="text-sm text-gray-600">{type.description}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm text-gray-700 mb-2">Examples:</h4>
                    <ul className="space-y-1">
                      {type.examples.map((example, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className="text-[#E74C3C] mt-1">•</span>
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm text-gray-700 mb-2">How AI Detects It:</h4>
                    <ul className="space-y-1">
                      {type.detection.map((method, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className="text-[#2ECC71] mt-1">✓</span>
                          <span>{method}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Real-World Examples */}
        <div className="mb-12">
          <h2 className="text-[#1E3A5F] mb-6">Real-World Examples</h2>
          <div className="space-y-6">
            {realWorldExamples.map((example, index) => (
              <Card key={index} className={`p-8 border-l-4 ${
                example.category === "Fake Review" ? 'border-[#E74C3C]' : 'border-[#2ECC71]'
              }`}>
                <div className="flex items-center gap-3 mb-4">
                  {example.category === "Fake Review" ? (
                    <AlertTriangle className="w-6 h-6 text-[#E74C3C]" />
                  ) : (
                    <CheckCircle className="w-6 h-6 text-[#2ECC71]" />
                  )}
                  <h3 className={
                    example.category === "Fake Review" ? 'text-[#E74C3C]' : 'text-[#2ECC71]'
                  }>
                    {example.category}
                  </h3>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <p className="text-gray-800 italic">"{example.text}"</p>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm text-gray-700 mb-3">Key Indicators:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {example.indicators.map((indicator, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full mt-2 ${
                          example.category === "Fake Review" ? 'bg-[#E74C3C]' : 'bg-[#2ECC71]'
                        }`} />
                        <span className="text-sm text-gray-700">{indicator}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`inline-block px-4 py-2 rounded-lg text-sm ${
                  example.category === "Fake Review" 
                    ? 'bg-[#E74C3C]/10 text-[#E74C3C]' 
                    : 'bg-[#2ECC71]/10 text-[#2ECC71]'
                }`}>
                  {example.verdict}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div>
          <h2 className="text-[#1E3A5F] mb-6">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>How accurate is AI at detecting fake reviews?</AccordionTrigger>
              <AccordionContent>
                Modern AI systems can achieve 85-95% accuracy in detecting fake reviews, depending on the sophistication of the model and the quality of training data. Our system uses multiple algorithms including VADER sentiment analysis, TextBlob polarity detection, and TF-IDF keyword extraction to achieve high accuracy rates.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>What makes a review appear fake?</AccordionTrigger>
              <AccordionContent>
                Several factors contribute to a review appearing fake: excessive use of superlatives, lack of specific details, unnatural language patterns, extreme sentiment polarity, suspicious timing, and presence of common spam keywords. Our AI analyzes all these factors simultaneously to make a determination.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>Can the system detect all types of misinformation?</AccordionTrigger>
              <AccordionContent>
                While our system is highly effective at detecting common patterns of fake reviews and misinformation, sophisticated fake content that closely mimics genuine reviews can sometimes evade detection. We continuously improve our models by incorporating new data and detection techniques.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger>How does NLP preprocessing work?</AccordionTrigger>
              <AccordionContent>
                NLP preprocessing involves several steps: tokenization (breaking text into words), stopword removal (filtering common words like "the", "is"), lemmatization (reducing words to base form), and feature extraction. This prepares the text for analysis by our machine learning models.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger>What should I do if I encounter fake reviews?</AccordionTrigger>
              <AccordionContent>
                If you encounter suspected fake reviews, report them to the platform hosting them. Many platforms have policies against fake reviews. As a consumer, look for detailed, balanced reviews with specific information. Use tools like ours to verify authenticity before making decisions based on reviews.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}
