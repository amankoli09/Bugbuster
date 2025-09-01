import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { AlertTriangle, Users, ArrowRight, Satellite } from 'lucide-react';
import SpaceBackground from '../components/SpaceBackground';

const HomePage: React.FC = () => {
  // Recent community issues for ticker
  const recentIssues = [
    { id: 1, title: "🚧 Pothole near MG Road", status: "Under Verification", location: "Delhi" },
    { id: 2, title: "💡 Street Light Not Working", status: "In Progress", location: "Mumbai" },
    { id: 3, title: "🗑️ Garbage Collection Delay", status: "Resolved", location: "Bangalore" },
    { id: 4, title: "🚰 Water Supply Issue", status: "Under Review", location: "Chennai" },
    { id: 5, title: "🛣️ Road Construction Noise", status: "Forwarded", location: "Kolkata" },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Space Background */}
      <SpaceBackground />
      
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative py-20 lg:py-32 overflow-hidden"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex items-center justify-center mb-8"
            >
              <div className="purple-glow p-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm mr-6">
                <Satellite className="h-14 w-14 text-primary" />
              </div>
              <div className="text-left">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-3 leading-tight">
                  NROCRS
                </h1>
                <p className="text-xl text-muted-foreground font-medium">National Real-Time Observation & Citizen Reporting System</p>
              </div>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-2xl text-muted-foreground mb-10 max-w-4xl mx-auto leading-relaxed font-light"
            >
              🚀 AI-powered Real-Time Observation & Citizen Response Grid
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            >
              <Link to="/report">
                <Button size="lg" className="glow-button gradient-bg text-white px-10 py-5 text-xl font-bold rounded-2xl shadow-2xl hover:shadow-primary/50 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 border border-primary/30">
                  <AlertTriangle className="mr-3 h-6 w-6" />
                  Report an Issue
                  <ArrowRight className="ml-3 h-6 w-6" />
                </Button>
              </Link>
            </motion.div>

            {/* Live Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl mx-auto"
            >
              <Card className="bg-gradient-to-br from-card/60 to-primary/10 backdrop-blur-md border-primary/30 hover:border-primary/60 transition-all duration-500 h-36 flex items-center justify-center purple-glow hover:scale-105 transform">
                <CardContent className="p-6 text-center w-full">
                  <div className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-3">24,847</div>
                  <div className="text-sm text-muted-foreground font-semibold tracking-wide">Total Issues Reported</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-card/60 to-secondary/10 backdrop-blur-md border-secondary/30 hover:border-secondary/60 transition-all duration-500 h-36 flex items-center justify-center purple-glow hover:scale-105 transform">
                <CardContent className="p-6 text-center w-full">
                  <div className="text-5xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent mb-3">19,432</div>
                  <div className="text-sm text-muted-foreground font-semibold tracking-wide">Issues Resolved</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-card/60 to-accent/10 backdrop-blur-md border-accent/30 hover:border-accent/60 transition-all duration-500 h-36 flex items-center justify-center purple-glow hover:scale-105 transform">
                <CardContent className="p-6 text-center w-full">
                  <div className="text-5xl font-bold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent mb-3">89%</div>
                  <div className="text-sm text-muted-foreground font-semibold tracking-wide">Resolution Rate</div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Community Issues Ticker */}
      <section className="py-12 bg-card/30 backdrop-blur-sm border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Recent Community Reports
            </h2>
            <p className="text-muted-foreground">
              Live updates from citizens across the nation
            </p>
          </motion.div>

          <div className="overflow-hidden">
            <motion.div
              animate={{ x: [0, -100 * recentIssues.length] }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex space-x-6"
            >
              {[...recentIssues, ...recentIssues].map((issue, index) => (
                <Card key={`${issue.id}-${index}`} className="min-w-80 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/40 transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-foreground">{issue.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        issue.status === 'Resolved' ? 'bg-secondary/20 text-secondary' :
                        issue.status === 'In Progress' ? 'bg-primary/20 text-primary' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {issue.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{issue.location}</p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of citizens already making their communities better
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/report">
                <Button size="lg" className="glow-button bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold rounded-xl">
                  Start Reporting Issues
                </Button>
              </Link>
              <Link to="/community">
                <Button size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground px-8 py-4 text-lg font-semibold rounded-xl">
                  <Users className="mr-2 h-5 w-5" />
                  View Community
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;