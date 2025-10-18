import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { GraduationCap, Mail, Send, Github, Linkedin } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function AboutPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const teamMembers = [
    {
      name: "Research Team",
      role: "Web & Social Media Analytics",
      description: "Specialized in NLP, machine learning, and data visualization"
    },
    {
      name: "Development Team",
      role: "Full-Stack Development",
      description: "Building scalable AI-powered web applications"
    },
    {
      name: "Data Science Team",
      role: "Model Training & Optimization",
      description: "Developing and fine-tuning detection algorithms"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#1E3A5F] to-[#2C5282] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <GraduationCap className="w-8 h-8 text-[#3498DB]" />
            <h1 className="tracking-tight">About This Project</h1>
          </div>
          <p className="text-xl text-white/80 max-w-3xl">
            An academic research project focused on detecting fake reviews and misinformation using advanced AI and natural language processing.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Project Overview */}
        <Card className="p-8 mb-12">
          <h2 className="text-[#1E3A5F] mb-6">Project Overview</h2>
          <div className="space-y-4 text-gray-700">
            <p>
              This project was developed as part of the <strong>Web & Social Media Analytics</strong> course, 
              focusing on the critical challenge of identifying fake reviews and misinformation in online content.
            </p>
            <p>
              Using cutting-edge natural language processing techniques and machine learning algorithms, 
              we've created a comprehensive system that analyzes text for authenticity markers, sentiment patterns, 
              and linguistic anomalies commonly found in fabricated content.
            </p>
            <p>
              The system leverages multiple technologies including VADER sentiment analysis, TextBlob polarity detection, 
              TF-IDF keyword extraction, and spaCy for entity recognition. Through iterative testing and refinement, 
              we've achieved high accuracy rates in distinguishing genuine content from fake or manipulated reviews.
            </p>
          </div>
        </Card>

        {/* Key Features */}
        <Card className="p-8 mb-12">
          <h2 className="text-[#1E3A5F] mb-6">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-[#1E3A5F] mb-3">NLP Processing</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Tokenization and lemmatization with spaCy</li>
                <li>• Stopword removal using NLTK</li>
                <li>• Entity extraction and POS tagging</li>
                <li>• Semantic analysis and context understanding</li>
              </ul>
            </div>
            <div>
              <h3 className="text-[#1E3A5F] mb-3">Sentiment Analysis</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• VADER for social media text</li>
                <li>• TextBlob polarity scoring</li>
                <li>• Multi-dimensional sentiment evaluation</li>
                <li>• Emotion detection algorithms</li>
              </ul>
            </div>
            <div>
              <h3 className="text-[#1E3A5F] mb-3">Detection Models</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• TF-IDF feature extraction</li>
                <li>• Pattern recognition algorithms</li>
                <li>• Supervised learning classification</li>
                <li>• Ensemble model approach</li>
              </ul>
            </div>
            <div>
              <h3 className="text-[#1E3A5F] mb-3">Visualization</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Interactive dashboards with Recharts</li>
                <li>• Word cloud generation</li>
                <li>• Real-time analytics display</li>
                <li>• Comprehensive reporting tools</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Team Section */}
        <div className="mb-12">
          <h2 className="text-[#1E3A5F] mb-6">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <Card key={member.name} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-[#3498DB]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-8 h-8 text-[#3498DB]" />
                </div>
                <h3 className="text-[#1E3A5F] mb-2">{member.name}</h3>
                <p className="text-sm text-[#3498DB] mb-3">{member.role}</p>
                <p className="text-sm text-gray-600">{member.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Technologies Used */}
        <Card className="p-8 mb-12">
          <h2 className="text-[#1E3A5F] mb-6">Technologies & Tools</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "Python", "React", "TypeScript", "Tailwind CSS",
              "spaCy", "NLTK", "TextBlob", "scikit-learn",
              "Pandas", "NumPy", "Recharts", "Plotly",
              "Flask", "FastAPI", "PostgreSQL", "Redis"
            ].map((tech) => (
              <div 
                key={tech} 
                className="bg-gray-100 rounded-lg px-4 py-3 text-center text-sm text-gray-700 hover:bg-gray-200 transition-colors"
              >
                {tech}
              </div>
            ))}
          </div>
        </Card>

        {/* Contact Form */}
        <Card className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <Mail className="w-6 h-6 text-[#3498DB]" />
            <h2 className="text-[#1E3A5F]">Contact Us</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your name"
                required
              />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your.email@example.com"
                required
              />
            </div>

            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us about your inquiry..."
                className="min-h-[120px]"
                required
              />
            </div>

            <Button type="submit" className="bg-[#3498DB] hover:bg-[#2980B9] text-white">
              <Send className="w-4 h-4 mr-2" />
              Send Message
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-[#1E3A5F] mb-4">Connect With Us</h3>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="flex items-center gap-2 text-gray-700 hover:text-[#3498DB] transition-colors"
              >
                <Github className="w-5 h-5" />
                <span className="text-sm">GitHub</span>
              </a>
              <a 
                href="#" 
                className="flex items-center gap-2 text-gray-700 hover:text-[#3498DB] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
                <span className="text-sm">LinkedIn</span>
              </a>
              <a 
                href="#" 
                className="flex items-center gap-2 text-gray-700 hover:text-[#3498DB] transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span className="text-sm">Email</span>
              </a>
            </div>
          </div>
        </Card>

        {/* Disclaimer */}
        <Card className="p-6 mt-8 bg-yellow-50 border-yellow-200">
          <p className="text-sm text-gray-700">
            <strong>Academic Project Disclaimer:</strong> This is an educational project developed for 
            the Web & Social Media Analytics course. The detection results are based on prototype algorithms 
            and should not be used as the sole basis for critical decisions. For production use, 
            additional validation and testing would be required.
          </p>
        </Card>
      </div>
    </div>
  );
}
