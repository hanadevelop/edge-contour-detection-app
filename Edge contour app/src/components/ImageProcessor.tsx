"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Download, Loader2, RefreshCw, AlertCircle } from "lucide-react";

interface ImageProcessorProps {
  originalImage: string;
  fileName: string;
  algorithm: string;
  parameters: {
    threshold1: number;
    threshold2: number;
    kernelSize: number;
    sigma: number;
  };
}

export default function ImageProcessor({ 
  originalImage, 
  fileName, 
  algorithm, 
  parameters 
}: ImageProcessorProps) {
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const originalCanvasRef = useRef<HTMLCanvasElement>(null);

  const processImage = useCallback(async () => {
    if (!originalImage || !canvasRef.current || !originalCanvasRef.current) return;

    setIsProcessing(true);
    setError(null);
    const startTime = Date.now();

    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = originalImage;
      });

      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const originalCanvas = originalCanvasRef.current;
      const originalCtx = originalCanvas.getContext('2d');

      if (!ctx || !originalCtx) {
        throw new Error('Could not get canvas context');
      }

      // Set canvas dimensions
      canvas.width = img.width;
      canvas.height = img.height;
      originalCanvas.width = img.width;
      originalCanvas.height = img.height;

      // Draw original image
      originalCtx.drawImage(img, 0, 0);
      ctx.drawImage(img, 0, 0);

      // Get image data
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      // Apply edge detection algorithm
      const processedData = applyEdgeDetection(data, canvas.width, canvas.height, algorithm, parameters);
      
      // Create new image data
      const newImageData = ctx.createImageData(canvas.width, canvas.height);
      newImageData.data.set(processedData);
      
      // Draw processed image
      ctx.putImageData(newImageData, 0, 0);
      
      // Convert to data URL
      const processedDataUrl = canvas.toDataURL('image/png');
      setProcessedImage(processedDataUrl);
      
      const endTime = Date.now();
      setProcessingTime(endTime - startTime);
      
    } catch (err) {
      console.error('Processing error:', err);
      setError('Failed to process image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  }, [originalImage, algorithm, parameters]);

  const applyEdgeDetection = (
    data: Uint8ClampedArray, 
    width: number, 
    height: number, 
    algorithm: string, 
    params: typeof parameters
  ): Uint8ClampedArray => {
    const result = new Uint8ClampedArray(data.length);
    
    // Convert to grayscale first
    for (let i = 0; i < data.length; i += 4) {
      const gray = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
      result[i] = gray;     // R
      result[i + 1] = gray; // G
      result[i + 2] = gray; // B
      result[i + 3] = 255;  // A
    }

    switch (algorithm) {
      case 'canny':
        return applyCanny(result, width, height, params.threshold1, params.threshold2);
      case 'sobel':
        return applySobel(result, width, height);
      case 'laplacian':
        return applyLaplacian(result, width, height);
      case 'roberts':
        return applyRoberts(result, width, height);
      default:
        return applySobel(result, width, height);
    }
  };

  const applySobel = (data: Uint8ClampedArray, width: number, height: number): Uint8ClampedArray => {
    const result = new Uint8ClampedArray(data.length);
    
    const sobelX = [-1, 0, 1, -2, 0, 2, -1, 0, 1];
    const sobelY = [-1, -2, -1, 0, 0, 0, 1, 2, 1];
    
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        let gx = 0, gy = 0;
        
        for (let ky = -1; ky <= 1; ky++) {
          for (let kx = -1; kx <= 1; kx++) {
            const idx = ((y + ky) * width + (x + kx)) * 4;
            const pixel = data[idx];
            const kernelIdx = (ky + 1) * 3 + (kx + 1);
            
            gx += pixel * sobelX[kernelIdx];
            gy += pixel * sobelY[kernelIdx];
          }
        }
        
        const magnitude = Math.sqrt(gx * gx + gy * gy);
        const idx = (y * width + x) * 4;
        
        result[idx] = magnitude > 50 ? 255 : 0;     // R
        result[idx + 1] = magnitude > 50 ? 255 : 0; // G
        result[idx + 2] = magnitude > 50 ? 255 : 0; // B
        result[idx + 3] = 255;                      // A
      }
    }
    
    return result;
  };

  const applyLaplacian = (data: Uint8ClampedArray, width: number, height: number): Uint8ClampedArray => {
    const result = new Uint8ClampedArray(data.length);
    const kernel = [0, -1, 0, -1, 4, -1, 0, -1, 0];
    
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        let sum = 0;
        
        for (let ky = -1; ky <= 1; ky++) {
          for (let kx = -1; kx <= 1; kx++) {
            const idx = ((y + ky) * width + (x + kx)) * 4;
            const pixel = data[idx];
            const kernelIdx = (ky + 1) * 3 + (kx + 1);
            sum += pixel * kernel[kernelIdx];
          }
        }
        
        const idx = (y * width + x) * 4;
        const value = Math.abs(sum) > 30 ? 255 : 0;
        
        result[idx] = value;     // R
        result[idx + 1] = value; // G
        result[idx + 2] = value; // B
        result[idx + 3] = 255;   // A
      }
    }
    
    return result;
  };

  const applyRoberts = (data: Uint8ClampedArray, width: number, height: number): Uint8ClampedArray => {
    const result = new Uint8ClampedArray(data.length);
    
    for (let y = 0; y < height - 1; y++) {
      for (let x = 0; x < width - 1; x++) {
        const idx1 = (y * width + x) * 4;
        const idx2 = (y * width + (x + 1)) * 4;
        const idx3 = ((y + 1) * width + x) * 4;
        const idx4 = ((y + 1) * width + (x + 1)) * 4;
        
        const gx = data[idx1] - data[idx4];
        const gy = data[idx2] - data[idx3];
        
        const magnitude = Math.sqrt(gx * gx + gy * gy);
        const value = magnitude > 40 ? 255 : 0;
        
        result[idx1] = value;     // R
        result[idx1 + 1] = value; // G
        result[idx1 + 2] = value; // B
        result[idx1 + 3] = 255;   // A
      }
    }
    
    return result;
  };

  const applyCanny = (data: Uint8ClampedArray, width: number, height: number, low: number, high: number): Uint8ClampedArray => {
    // Simplified Canny implementation
    const result = applySobel(data, width, height);
    
    // Apply double thresholding
    for (let i = 0; i < result.length; i += 4) {
      const intensity = result[i];
      if (intensity > high) {
        result[i] = result[i + 1] = result[i + 2] = 255;
      } else if (intensity > low) {
        result[i] = result[i + 1] = result[i + 2] = 128;
      } else {
        result[i] = result[i + 1] = result[i + 2] = 0;
      }
    }
    
    return result;
  };

  const downloadImage = () => {
    if (!processedImage) return;
    
    const link = document.createElement('a');
    link.download = `${fileName.split('.')[0]}_${algorithm}_edges.png`;
    link.href = processedImage;
    link.click();
  };

  useEffect(() => {
    if (originalImage) {
      processImage();
    }
  }, [processImage]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Processing Results</span>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                {algorithm.toUpperCase()}
              </Badge>
              {processingTime && (
                <Badge variant="secondary">
                  {processingTime}ms
                </Badge>
              )}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="grid md:grid-cols-2 gap-6">
            {/* Original Image */}
            <div className="space-y-3">
              <h4 className="font-medium text-slate-900 dark:text-white">Original</h4>
              <div className="relative bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                <img 
                  src={originalImage} 
                  alt="Original image"
                  className="w-full h-auto max-h-96 object-contain"
                />
                <canvas 
                  ref={originalCanvasRef} 
                  className="hidden"
                />
              </div>
            </div>

            {/* Processed Image */}
            <div className="space-y-3">
              <h4 className="font-medium text-slate-900 dark:text-white">Edge Detection Result</h4>
              <div className="relative bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                {isProcessing ? (
                  <div className="flex items-center justify-center h-96">
                    <div className="text-center space-y-4">
                      <Loader2 className="h-8 w-8 animate-spin mx-auto text-blue-600" />
                      <p className="text-slate-600 dark:text-slate-400">Processing image...</p>
                    </div>
                  </div>
                ) : processedImage ? (
                  <img 
                    src={processedImage} 
                    alt="Processed image with edge detection"
                    className="w-full h-auto max-h-96 object-contain"
                  />
                ) : (
                  <div className="flex items-center justify-center h-96">
                    <p className="text-slate-500 dark:text-slate-400">No processed image available</p>
                  </div>
                )}
                <canvas 
                  ref={canvasRef} 
                  className="hidden"
                />
              </div>
            </div>
          </div>

          <Separator />

          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                File: {fileName}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Algorithm: {algorithm.charAt(0).toUpperCase() + algorithm.slice(1)} Edge Detection
              </p>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={processImage}
                disabled={isProcessing}
                className="flex items-center gap-2"
              >
                <RefreshCw className={`h-4 w-4 ${isProcessing ? 'animate-spin' : ''}`} />
                Reprocess
              </Button>
              
              <Button
                onClick={downloadImage}
                disabled={!processedImage || isProcessing}
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}