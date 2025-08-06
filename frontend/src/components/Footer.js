import React from 'react';
import { Github, Mail, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">AeroML</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Advanced machine learning platform for predicting truck aerodynamic drag based on vehicle configuration. 
              Optimize your fleet's fuel efficiency with data-driven insights.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#api" className="text-gray-600 hover:text-primary-600 transition-colors flex items-center space-x-1">
                  <ExternalLink className="h-3 w-3" />
                  <span>API Documentation</span>
                </a>
              </li>
              <li>
                <a href="#model" className="text-gray-600 hover:text-primary-600 transition-colors flex items-center space-x-1">
                  <ExternalLink className="h-3 w-3" />
                  <span>Model Information</span>
                </a>
              </li>
              <li>
                <a href="#features" className="text-gray-600 hover:text-primary-600 transition-colors flex items-center space-x-1">
                  <ExternalLink className="h-3 w-3" />
                  <span>Feature Guide</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2 text-gray-600">
                <Mail className="h-4 w-4" />
                <span>support@aeroml.com</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Github className="h-4 w-4" />
                <span>github.com/aeroml</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-600">
              © 2024 AeroML. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#privacy" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 