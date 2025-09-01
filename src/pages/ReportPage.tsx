import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Upload, MapPin, CheckCircle, Clock, Send, Star, ArrowRight } from 'lucide-react';
import SpaceBackground from '../components/SpaceBackground';

const ReportPage: React.FC = () => {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    location: '',
    anonymous: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [reportId, setReportId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `NROCRS-${Date.now().toString().slice(-6)}`;
    setReportId(generatedId);
    setSubmitted(true);
    
    // Simulate status progression
    const steps = ['Submitted', 'Under Verification', 'Forwarded to Department'];
    let stepIndex = 0;
    
    const interval = setInterval(() => {
      stepIndex++;
      setCurrentStep(stepIndex);
      if (stepIndex >= steps.length - 1) {
        clearInterval(interval);
      }
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background relative overflow-hidden">
        <SpaceBackground />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-card/80 backdrop-blur-sm border-primary/20 shadow-2xl">
              <CardHeader className="text-center bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-sm rounded-t-lg border-b border-border/50">
                <CheckCircle className="h-16 w-16 mx-auto mb-4 text-primary" />
                <CardTitle className="text-2xl text-foreground">Report Submitted Successfully!</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Thank you for contributing to your community. Your report is now being processed.
                </CardDescription>
                <div className="mt-4 p-3 bg-card/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">Report ID:</p>
                  <p className="font-mono text-primary font-semibold">{reportId}</p>
                </div>
              </CardHeader>
              
              <CardContent className="p-8">
                {/* Status Tracking */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-6 text-foreground">Progress Tracker</h3>
                  <div className="space-y-6">
                    {['Submitted', 'Under Verification', 'Forwarded to Department'].map((status, index) => (
                      <div key={index} className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                          index <= currentStep 
                            ? 'bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/25' 
                            : 'bg-muted border-border text-muted-foreground'
                        }`}>
                          {index <= currentStep ? <CheckCircle className="h-5 w-5" /> : <Clock className="h-5 w-5" />}
                        </div>
                        <div className="flex-1">
                          <span className={`font-medium transition-colors duration-500 ${
                            index <= currentStep ? 'text-primary' : 'text-muted-foreground'
                          }`}>
                            {status}
                          </span>
                          {index <= currentStep && (
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: '100%' }}
                              transition={{ duration: 0.5, delay: index * 0.5 }}
                              className="h-1 bg-primary rounded-full mt-2"
                            />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Gamification */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-lg p-6 mb-6"
                >
                  <div className="flex items-center space-x-3">
                    <Star className="h-8 w-8 text-yellow-400" />
                    <div>
                      <h4 className="font-semibold text-foreground">+10 Citizen Points Earned!</h4>
                      <p className="text-muted-foreground">Your report will be verified and points confirmed within 24 hours.</p>
                    </div>
                  </div>
                </motion.div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    onClick={() => setSubmitted(false)} 
                    variant="outline" 
                    className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
                  >
                    Submit Another Report
                  </Button>
                  <Button 
                    onClick={() => window.location.href = '/community'} 
                    className="bg-primary hover:bg-primary/90"
                  >
                    <ArrowRight className="mr-2 h-4 w-4" />
                    View Community
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden py-12">
      <SpaceBackground />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-10">
            <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-6">
              📝 Report an Issue
            </h1>
            <p className="text-xl text-muted-foreground font-light">
              Help us improve your community by reporting issues you observe
            </p>
          </div>

          <Card className="bg-card/80 backdrop-blur-md border-primary/20 shadow-2xl purple-glow">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 backdrop-blur-sm rounded-t-lg border-b border-border/30">
              <CardTitle className="text-2xl text-foreground font-bold">✨ Issue Details</CardTitle>
              <CardDescription className="text-muted-foreground text-lg">
                Please provide detailed information about the issue you're reporting
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Issue Title */}
                <div className="space-y-2">
                  <Label htmlFor="title">Issue Title *</Label>
                  <Input
                    id="title"
                    placeholder="Brief description of the issue"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    required
                  />
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select onValueChange={(value) => setFormData({...formData, category: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select issue category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="environment">Environment</SelectItem>
                      <SelectItem value="infrastructure">Infrastructure</SelectItem>
                      <SelectItem value="law-order">Law & Order</SelectItem>
                      <SelectItem value="governance">Governance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Provide detailed information about the issue"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="min-h-[120px]"
                    required
                  />
                </div>

                {/* File Upload */}
                <div className="space-y-2">
                  <Label htmlFor="media">Upload Photo/Video</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                    <p className="text-sm text-gray-500">PNG, JPG, MP4 up to 10MB</p>
                    <input type="file" className="hidden" accept="image/*,video/*" />
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <div className="flex space-x-2">
                    <Input
                      id="location"
                      placeholder="Enter location or address"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      required
                    />
                    <Button type="button" variant="outline" className="px-3">
                      <MapPin className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-gray-500">Click the pin icon to auto-detect your location</p>
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full gradient-bg text-white py-4 text-xl font-bold rounded-xl glow-button hover:scale-105 transform transition-all duration-300"
                  disabled={!formData.title || !formData.category || !formData.description || !formData.location}
                >
                  <Send className="mr-3 h-6 w-6" />
                  🚀 Submit Report
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default ReportPage;