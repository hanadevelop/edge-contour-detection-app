"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, Zap, Download, Settings, Moon, Sun } from "lucide-react";

export default function HomePage() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">EC</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">Edge Contour</h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">Advanced Image Processing</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                className="text-slate-600 dark:text-slate-400"
              >
                {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                v1.0 Beta
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              Professional
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent"> Edge Detection</span>
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Transform your images with advanced edge detection algorithms. Upload, process, and download 
              high-quality contour analysis results with real-time preview and customizable parameters.
            </p>
          </div>

          {/* Upload Area */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Card className="border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 hover:border-blue-400 dark:hover:border-blue-600 transition-colors duration-300">
                <CardContent className="p-12 text-center">
                  <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Upload className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
                    Upload Your Image
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-8">
                    Drag and drop your image here, or click to browse. Supports JPG, PNG, and WebP formats up to 10MB.
                  </p>
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3">
                    Choose File
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <img 
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/40e7a86b-e0c2-42e5-a53a-cebe0034cc4e.png" 
                alt="Original image preview showing professional photography composition with clear details for edge detection analysis"
                className="w-full rounded-lg shadow-lg border border-slate-200 dark:border-slate-700"
              />
              <div className="text-center">
                <p className="text-sm text-slate-500 dark:text-slate-400">Preview: Original Image</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/30 dark:bg-slate-800/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Advanced Processing Features
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Professional-grade algorithms for precise edge detection and contour analysis
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white/80 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <h4 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                  Real-time Processing
                </h4>
                <p className="text-slate-600 dark:text-slate-400">
                  Instant edge detection with live parameter adjustment and immediate visual feedback.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Settings className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h4 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                  Multiple Algorithms
                </h4>
                <p className="text-slate-600 dark:text-slate-400">
                  Choose from Canny, Sobel, Laplacian, and other advanced edge detection methods.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Download className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h4 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                  Export Options
                </h4>
                <p className="text-slate-600 dark:text-slate-400">
                  Download results in multiple formats including PNG, JPG, and vector SVG.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Results Gallery */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Processing Results
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              See the power of advanced edge detection in action
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <img 
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/d1024ef0-3621-4468-a9ab-ab3a76e76e8b.png" 
                alt="Before processing - original high resolution portrait photography showing clear facial features and details"
                className="w-full rounded-lg shadow-lg border border-slate-200 dark:border-slate-700"
              />
              <div className="text-center">
                <Badge variant="outline" className="bg-slate-100 dark:bg-slate-800">Original</Badge>
              </div>
            </div>

            <div className="space-y-4">
              <img 
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/1b88a550-75ac-4a64-b11c-657aa78b5349.png" 
                alt="After edge detection processing - contour analysis result showing clean black and white edge lines and facial structure outlines"
                className="w-full rounded-lg shadow-lg border border-slate-200 dark:border-slate-700"
              />
              <div className="text-center">
                <Badge variant="outline" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  Edge Detected
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">EC</span>
              </div>
              <span className="text-slate-600 dark:text-slate-400">
                © 2024 Edge Contour. Advanced Image Processing Technology.
              </span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-slate-600 dark:text-slate-400">
              <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Documentation
              </a>
              <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                API Reference
              </a>
              <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}