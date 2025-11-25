import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">

          {/* Brand */}
          <div>
            <h3 className="text-xl font-semibold mb-3">ImpactFlow</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Making environmental impact visible and accessible.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Product</h4>
            <Link to="/projects" className="block text-gray-400 hover:text-white mb-2">
              Projects
            </Link>
            <Link to="/pricing" className="block text-gray-400 hover:text-white">
              Pricing
            </Link>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Company</h4>
            <Link to="/about" className="block text-gray-400 hover:text-white mb-2">
              About Us
            </Link>
            <Link to="/support" className="block text-gray-400 hover:text-white">
              Support
            </Link>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Legal</h4>
            <Link to="#" className="block text-gray-400 hover:text-white mb-2">
              Privacy Policy
            </Link>
            <Link to="#" className="block text-gray-400 hover:text-white">
              Terms & Conditions
            </Link>
          </div>

        </div>

        {/* Bottom Text */}
        <div className="border-t border-gray-700 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            &copy; 2024 ImpactFlow. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
