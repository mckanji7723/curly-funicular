import { useState } from "react";
import { Search, AlertTriangle, CheckCircle, TrendingUp, MessageSquare } from "lucide-react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";

interface AnalysisResult {
  isFake: boolean;
  confidence: number;
  sentiment: {
    positive: number;
    negative: number;
    neutral: number;
  };
  suspiciousKeywords: string[];
  reasoning: string;
  category: string;
}

export function TryItPage() {
  const [inputText, setInputText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const analyzeText = () => {
    if (!inputText.trim()) return;

    setAnalyzing(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const analysis = performMockAnalysis(inputText);
      setResult(analysis);
      setAnalyzing(false);
    }, 1500);
  };

  const performMockAnalysis = (text: string): AnalysisResult => {
    const lowerText = text.toLowerCase();
    
    // Fake review indicators
    const fakeIndicators = [
      "amazing", "best ever", "worst ever", "perfect", "terrible",
      "100%", "definitely", "absolutely", "guarantee", "life-changing"
    ];
    
    const suspiciousKeywords: string[] = [];
    fakeIndicators.forEach(word => {
      if (lowerText.includes(word)) {
        suspiciousKeywords.push(word);
      }
    });

    // Calculate sentiment based on positive/negative words
    const positiveWords = ["good", "great", "amazing", "excellent", "wonderful", "best", "love", "fantastic"];
    const negativeWords = ["bad", "terrible", "worst", "awful", "horrible", "hate", "poor", "disappointing"];
    
    let positiveCount = 0;
    let negativeCount = 0;
    
    positiveWords.forEach(word => {
      const matches = lowerText.match(new RegExp(word, 'g'));
      positiveCount += matches ? matches.length : 0;
    });
    
    negativeWords.forEach(word => {
      const matches = lowerText.match(new RegExp(word, 'g'));
      negativeCount += matches ? matches.length : 0;
    });

    const totalSentiment = positiveCount + negativeCount;
    const neutralCount = Math.max(0, text.split(/\s+/).length - totalSentiment * 3);
    
    const positive = totalSentiment > 0 ? (positiveCount / (positiveCount + negativeCount + neutralCount * 0.3)) * 100 : 30;
    const negative = totalSentiment > 0 ? (negativeCount / (positiveCount + negativeCount + neutralCount * 0.3)) * 100 : 20;
    const neutral = 100 - positive - negative;

    // Determine if fake based on indicators
    const excessiveSentiment = positive > 70 || negative > 70;
    const tooManyIndicators = suspiciousKeywords.length > 3;
    const tooShort = text.split(/\s+/).length < 10;
    const hasExclamations = (text.match(/!/g) || []).length > 2;
    
    const isFake = excessiveSentiment || tooManyIndicators || (tooShort && hasExclamations);
    const confidence = isFake ? 65 + Math.random() * 25 : 40 + Math.random() * 30;

    let reasoning = "";
    let category = "";

    if (isFake) {
      category = "Likely Fake";
      reasoning = "This content shows characteristics of fake reviews: ";
      const reasons = [];
      if (excessiveSentiment) reasons.push("excessive sentiment expression");
      if (tooManyIndicators) reasons.push("multiple suspicious keywords");
      if (tooShort) reasons.push("unusually brief content");
      if (hasExclamations) reasons.push("excessive use of exclamation marks");
      reasoning += reasons.join(", ") + ". ";
      reasoning += "The language appears unnatural and potentially generated or incentivized.";
    } else {
      category = "Likely Genuine";
      reasoning = "This content appears authentic based on: balanced sentiment expression, natural language patterns, and specific contextual details. The writing style suggests a genuine user experience rather than automated or incentivized content.";
    }

    return {
      isFake,
      confidence: Math.round(confidence),
      sentiment: {
        positive: Math.round(positive),
        negative: Math.round(negative),
        neutral: Math.round(neutral)
      },
      suspiciousKeywords: suspiciousKeywords.slice(0, 5),
      reasoning,
      category
    };
  };

  const exampleTexts = [
    "This product is absolutely amazing! Best purchase ever! 100% satisfied! You should definitely buy this! Life-changing experience!",
    "I've been using this service for about three months now. It has its pros and cons. The customer support is responsive, but the pricing could be more competitive. Overall, it meets my needs for now.",
    "TERRIBLE! WORST EXPERIENCE EVER! DO NOT BUY! Complete waste of money! Absolutely horrible!"
  ];

  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#1E3A5F] to-[#2C5282] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Search className="w-8 h-8 text-[#3498DB]" />
            <h1 className="tracking-tight">Try It Yourself</h1>
          </div>
          <p className="text-xl text-white/80 max-w-3xl">
            Test our AI-powered detection system by analyzing any review or social media post. Get instant results with detailed explanations.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Input Section */}
        <Card className="p-8 mb-8">
          <div className="mb-4">
            <label className="block text-[#1E3A5F] mb-2">
              Enter a review or social media post to analyze
            </label>
            <Textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste a review, tweet, or any social media content here..."
              className="min-h-[150px] text-base"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-4">
            <Button
              onClick={analyzeText}
              disabled={!inputText.trim() || analyzing}
              className="bg-[#3498DB] hover:bg-[#2980B9] text-white"
            >
              <Search className="w-4 h-4 mr-2" />
              {analyzing ? "Analyzing..." : "Analyze Text"}
            </Button>

            <div className="text-sm text-gray-600">
              {inputText.length} characters
            </div>
          </div>

          {/* Example Texts */}
          <div className="border-t pt-4">
            <p className="text-sm text-gray-600 mb-3">Try these examples:</p>
            <div className="flex flex-wrap gap-2">
              {exampleTexts.map((example, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => setInputText(example)}
                  className="text-xs"
                >
                  Example {index + 1}
                </Button>
              ))}
            </div>
          </div>
        </Card>

        {/* Results Section */}
        {result && (
          <div className="space-y-6">
            {/* Main Result Card */}
            <Card className={`p-8 border-l-4 ${result.isFake ? 'border-[#E74C3C]' : 'border-[#2ECC71]'}`}>
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  {result.isFake ? (
                    <AlertTriangle className="w-8 h-8 text-[#E74C3C]" />
                  ) : (
                    <CheckCircle className="w-8 h-8 text-[#2ECC71]" />
                  )}
                  <div>
                    <h2 className={result.isFake ? 'text-[#E74C3C]' : 'text-[#2ECC71]'}>
                      {result.category}
                    </h2>
                    <p className="text-gray-600">Confidence: {result.confidence}%</p>
                  </div>
                </div>
                <Badge 
                  variant="outline"
                  className={result.isFake ? 'border-[#E74C3C] text-[#E74C3C]' : 'border-[#2ECC71] text-[#2ECC71]'}
                >
                  {result.confidence}% Confident
                </Badge>
              </div>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm">Confidence Score</span>
                </div>
                <Progress 
                  value={result.confidence} 
                  className="h-3"
                />
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="text-sm text-[#1E3A5F] mb-3">Analysis Reasoning:</h4>
                <p className="text-gray-700 leading-relaxed">{result.reasoning}</p>
              </div>
            </Card>

            {/* Sentiment Analysis */}
            <Card className="p-8">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5 text-[#3498DB]" />
                <h3 className="text-[#1E3A5F]">Sentiment Breakdown</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Positive</span>
                    <span className="text-sm text-[#2ECC71]">{result.sentiment.positive}%</span>
                  </div>
                  <Progress value={result.sentiment.positive} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Negative</span>
                    <span className="text-sm text-[#E74C3C]">{result.sentiment.negative}%</span>
                  </div>
                  <Progress value={result.sentiment.negative} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Neutral</span>
                    <span className="text-sm text-gray-600">{result.sentiment.neutral}%</span>
                  </div>
                  <Progress value={result.sentiment.neutral} className="h-2" />
                </div>
              </div>
            </Card>

            {/* Suspicious Keywords */}
            {result.suspiciousKeywords.length > 0 && (
              <Card className="p-8">
                <div className="flex items-center gap-2 mb-4">
                  <MessageSquare className="w-5 h-5 text-[#E74C3C]" />
                  <h3 className="text-[#1E3A5F]">Suspicious Keywords Detected</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {result.suspiciousKeywords.map((keyword, index) => (
                    <Badge 
                      key={index} 
                      variant="outline"
                      className="border-[#E74C3C] text-[#E74C3C]"
                    >
                      {keyword}
                    </Badge>
                  ))}
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  These keywords are commonly found in fake or manipulated content based on our trained models.
                </p>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
