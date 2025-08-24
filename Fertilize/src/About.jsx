import React from "react";
import { Link } from 'react-router-dom';
import Field from "./assets/field.png";

function About() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-emerald-900">
      {/* Decorative elements */}
      <div className="absolute -top-24 left-0 w-full h-24 bg-gradient-to-t from-green-800 to-transparent"></div>
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-green-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Section */}
          <div className="md:col-span-4">
            <div className="flex items-center mb-6">
              <div className="relative">
                <img src={Field} alt="logo" className="h-12 w-12 object-contain" />
                <div className="absolute -inset-1 bg-green-400 rounded-full blur opacity-30"></div>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-amber-400 bg-clip-text text-transparent ml-3">AgroFertile</h1>
            </div>
            <p className="text-green-100/80 mb-6 max-w-md">
              Empowering farmers with AI-driven fertilizer recommendations for optimal crop health and sustainable agriculture practices.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-green-700/30 hover:bg-green-600/40 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group">
                <i className="fab fa-twitter text-green-200 group-hover:text-white"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-green-700/30 hover:bg-green-600/40 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group">
                <i className="fab fa-facebook-f text-green-200 group-hover:text-white"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-green-700/30 hover:bg-green-600/40 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group">
                <i className="fab fa-linkedin-in text-green-200 group-hover:text-white"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-green-700/30 hover:bg-green-600/40 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group">
                <i className="fab fa-instagram text-green-200 group-hover:text-white"></i>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="md:col-span-2 md:col-start-6">
            <h3 className="text-lg font-semibold text-white mb-6 relative inline-block">
              Navigation
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-gradient-to-r from-green-400 to-amber-400"></span>
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#homeSec" className="text-green-100/80 hover:text-white transition-colors duration-300 flex items-center group">
                  <i className="fas fa-chevron-right text-xs text-green-400 mr-2 group-hover:translate-x-1 transition-transform"></i>
                  Home
                </a>
              </li>
              <li>
                <Link to="/faq" className="text-green-100/80 hover:text-white transition-colors duration-300 flex items-center group">
                  <i className="fas fa-chevron-right text-xs text-green-400 mr-2 group-hover:translate-x-1 transition-transform"></i>
                  FAQ
                </Link>
              </li>
              <li>
                <a href="#" className="text-green-100/80 hover:text-white transition-colors duration-300 flex items-center group">
                  <i className="fas fa-chevron-right text-xs text-green-400 mr-2 group-hover:translate-x-1 transition-transform"></i>
                  Contact
                </a>
              </li>
            </ul>
          </div>
          
          {/* Resources */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-white mb-6 relative inline-block">
              Resources
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-gradient-to-r from-green-400 to-amber-400"></span>
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-green-100/80 hover:text-white transition-colors duration-300 flex items-center group">
                  <i className="fas fa-chevron-right text-xs text-green-400 mr-2 group-hover:translate-x-1 transition-transform"></i>
                  Project Info
                </a>
              </li>
              <li>
                <a href="#" className="text-green-100/80 hover:text-white transition-colors duration-300 flex items-center group">
                  <i className="fas fa-chevron-right text-xs text-green-400 mr-2 group-hover:translate-x-1 transition-transform"></i>
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-green-100/80 hover:text-white transition-colors duration-300 flex items-center group">
                  <i className="fas fa-chevron-right text-xs text-green-400 mr-2 group-hover:translate-x-1 transition-transform"></i>
                  Research Papers
                </a>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div className="md:col-span-3">
            <h3 className="text-lg font-semibold text-white mb-6 relative inline-block">
              Get In Touch
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-gradient-to-r from-green-400 to-amber-400"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <i className="fas fa-envelope text-green-400 mt-1 mr-3"></i>
                <span className="text-green-100/80">support@agrofertile.com</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-phone-alt text-green-400 mt-1 mr-3"></i>
                <span className="text-green-100/80">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-map-marker-alt text-green-400 mt-1 mr-3"></i>
                <span className="text-green-100/80">123 Agriculture Ave, Farmville</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Divider */}
        <div className="border-t border-green-700/50 my-10"></div>
        
        {/* Copyright and bottom links */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-green-200/60 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} AgroFertile. All rights reserved.
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="text-green-200/60 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-green-200/60 hover:text-white text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-green-200/60 hover:text-white text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>

      {/* Floating leaves decoration */}
      <div className="absolute bottom-10 left-5 opacity-10">
        <i className="fas fa-leaf text-6xl text-green-300"></i>
      </div>
      <div className="absolute top-20 right-10 opacity-10">
        <i className="fas fa-seedling text-5xl text-amber-200"></i>
      </div>
    </footer>
  );
}

export default About;