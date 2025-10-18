import { Github, Mail, Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0F1F3A] text-white/80 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-[#3498DB]" />
              <span className="tracking-tight">FakeDetector</span>
            </div>
            <p className="text-sm text-white/60">
              Analyze. Detect. Trust the truth in online content.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[#3498DB] transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-[#3498DB] transition-colors">How It Works</a></li>
              <li><a href="#" className="hover:text-[#3498DB] transition-colors">Try Demo</a></li>
              <li><a href="#" className="hover:text-[#3498DB] transition-colors">Learn More</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-white">Connect</h3>
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#3498DB] transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#3498DB] transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-sm text-white/60">
          <p>© 2025 Web & Social Media Analytics Project. All rights reserved.</p>
          <p className="mt-2">Privacy Notice | Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}
