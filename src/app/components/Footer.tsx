import { Link } from 'react-router';
import { Activity, ExternalLink, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--healthcare-teal)] to-[var(--healthcare-lavender-dark)] flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-lg">CervicalCare</span>
            </div>
            <p className="text-sm text-gray-600">
              Empowering women through education, awareness, and AI-powered risk assessment for cervical cancer prevention.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-600 hover:text-[var(--healthcare-teal)] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/risk-test" className="text-gray-600 hover:text-[var(--healthcare-teal)] transition-colors">
                  Risk Assessment
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-gray-600 hover:text-[var(--healthcare-teal)] transition-colors">
                  Educational Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Partner Organizations */}
          <div>
            <h4 className="mb-4">Partners</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://www.who.int/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-[var(--healthcare-teal)] transition-colors inline-flex items-center gap-1"
                >
                  World Health Organization
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://main.mohfw.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-[var(--healthcare-teal)] transition-colors inline-flex items-center gap-1"
                >
                  Ministry of Health, India
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.icmr.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-[var(--healthcare-teal)] transition-colors inline-flex items-center gap-1"
                >
                  ICMR
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Emergency Resources */}
          <div>
            <h4 className="mb-4">Emergency Resources</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2 text-gray-600">
                <Phone className="w-4 h-4" />
                <span>National Helpline: 104</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <Phone className="w-4 h-4" />
                <span>Cancer Helpline: 1800-11-4477</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <Mail className="w-4 h-4" />
                <span>support@cervicalcare.org</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="mt-12 pt-8 border-t">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <h5 className="font-semibold text-sm mb-2 text-yellow-900">Medical Disclaimer</h5>
            <p className="text-xs text-yellow-800 leading-relaxed">
              This platform provides educational information and AI-powered risk assessment tools for cervical cancer awareness. 
              <strong> This is NOT a medical diagnosis tool.</strong> The risk assessment provided is for educational purposes only 
              and should not replace professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare 
              providers for medical concerns. In case of emergency, call your local emergency services immediately.
            </p>
          </div>

          {/* Privacy & Legal */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-600">
            <p>© 2026 CervicalCare Platform. All rights reserved.</p>
            <div className="flex gap-4">
              <button className="hover:text-[var(--healthcare-teal)] transition-colors">Privacy Policy</button>
              <button className="hover:text-[var(--healthcare-teal)] transition-colors">Terms of Service</button>
              <button className="hover:text-[var(--healthcare-teal)] transition-colors">Data Protection</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
