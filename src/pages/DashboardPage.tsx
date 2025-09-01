import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Button } from '../components/ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  MapPin, 
  Filter,
  Download,
  Eye
} from 'lucide-react';

const DashboardPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  // Mock data for dashboard
  const overviewStats = [
    { title: 'Total Reports', value: '24,847', change: '+12%', icon: <AlertTriangle className="h-6 w-6 text-blue-600" /> },
    { title: 'Active Issues', value: '5,415', change: '-8%', icon: <Clock className="h-6 w-6 text-yellow-600" /> },
    { title: 'Resolved', value: '19,432', change: '+15%', icon: <CheckCircle className="h-6 w-6 text-green-600" /> },
    { title: 'Response Time', value: '4.2 hrs', change: '-23%', icon: <TrendingUp className="h-6 w-6 text-purple-600" /> },
  ];

  const issuesData = [
    { id: '1001', title: 'Pothole on MG Road', category: 'Infrastructure', status: 'Under Review', priority: 'High', date: '2025-01-15', reporter: 'Anonymous' },
    { id: '1002', title: 'Street Light Not Working', category: 'Infrastructure', status: 'Resolved', priority: 'Medium', date: '2025-01-14', reporter: 'Priya Sharma' },
    { id: '1003', title: 'Garbage Collection Delay', category: 'Environment', status: 'In Progress', priority: 'Medium', date: '2025-01-13', reporter: 'Raj Kumar' },
    { id: '1004', title: 'Water Logging Issue', category: 'Environment', status: 'Pending', priority: 'High', date: '2025-01-12', reporter: 'Anonymous' },
  ];

  const chartData = [
    { name: 'Jan', issues: 400, resolved: 320 },
    { name: 'Feb', issues: 520, resolved: 415 },
    { name: 'Mar', issues: 380, resolved: 340 },
    { name: 'Apr', issues: 590, resolved: 520 },
    { name: 'May', issues: 445, resolved: 400 },
    { name: 'Jun', issues: 380, resolved: 350 },
  ];

  const predictionData = [
    { area: 'North Delhi', floodRisk: 85, roadRisk: 45 },
    { area: 'South Mumbai', floodRisk: 30, roadRisk: 70 },
    { area: 'Central Kolkata', floodRisk: 60, roadRisk: 55 },
    { area: 'East Bangalore', floodRisk: 20, roadRisk: 80 },
  ];

  const categoryData = [
    { name: 'Infrastructure', value: 45, color: '#3B82F6' },
    { name: 'Environment', value: 30, color: '#10B981' },
    { name: 'Law & Order', value: 15, color: '#F59E0B' },
    { name: 'Governance', value: 10, color: '#8B5CF6' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Resolved': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Under Review': return 'bg-yellow-100 text-yellow-800';
      case 'Pending': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-10 text-center">
            <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-4">
              📊 Government Dashboard
            </h1>
            <p className="text-xl text-muted-foreground font-light">
              Real-time insights and analytics for effective governance
            </p>
          </div>

          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4 bg-card/50 backdrop-blur-md p-2 rounded-xl shadow-xl border border-primary/20">
              <TabsTrigger value="overview" className="text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg font-semibold">Overview</TabsTrigger>
              <TabsTrigger value="issues" className="text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg font-semibold">Issues</TabsTrigger>
              <TabsTrigger value="predictions" className="text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg font-semibold">Predictions</TabsTrigger>
              <TabsTrigger value="reports" className="text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg font-semibold">Reports</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {overviewStats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                            <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                              {stat.change} from last month
                            </p>
                          </div>
                          {stat.icon}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Issues vs Resolutions</CardTitle>
                    <CardDescription>Monthly comparison of reported and resolved issues</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="issues" fill="#3B82F6" name="Issues" />
                        <Bar dataKey="resolved" fill="#10B981" name="Resolved" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Category Distribution</CardTitle>
                    <CardDescription>Breakdown of issues by category</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                        >
                          {categoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Map View */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5" />
                    <span>Issue Hotspots Map</span>
                  </CardTitle>
                  <CardDescription>Interactive visualization of issues across India</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative h-96 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-gray-800 mb-2">Interactive India Map</h3>
                      <p className="text-gray-600">Click on regions to view detailed issue reports</p>
                    </div>
                    
                    {/* Simulated hotspots */}
                    <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-red-500 rounded-full animate-pulse cursor-pointer"></div>
                    <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-yellow-500 rounded-full animate-pulse cursor-pointer"></div>
                    <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-green-500 rounded-full animate-pulse cursor-pointer"></div>
                    <div className="absolute top-3/4 right-1/3 w-4 h-4 bg-orange-500 rounded-full animate-pulse cursor-pointer"></div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Issues Tab */}
            <TabsContent value="issues">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Recent Issues</CardTitle>
                    <CardDescription>Latest citizen reports requiring attention</CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Reporter</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {issuesData.map((issue) => (
                        <TableRow key={issue.id}>
                          <TableCell className="font-medium">#{issue.id}</TableCell>
                          <TableCell>{issue.title}</TableCell>
                          <TableCell>{issue.category}</TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(issue.status)}>
                              {issue.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={getPriorityColor(issue.priority)}>
                              {issue.priority}
                            </Badge>
                          </TableCell>
                          <TableCell>{issue.date}</TableCell>
                          <TableCell>{issue.reporter}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Predictions Tab */}
            <TabsContent value="predictions" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Flood Risk Zones (72 hrs)</CardTitle>
                    <CardDescription>AI-predicted flood risk levels across major cities</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={predictionData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="area" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="floodRisk" fill="#3B82F6" name="Flood Risk %" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Road Collapse Probability</CardTitle>
                    <CardDescription>Infrastructure risk assessment based on historical data</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={predictionData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="area" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="roadRisk" fill="#10B981" name="Road Risk %" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Trend Analysis</CardTitle>
                  <CardDescription>Historical trends and future predictions</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="issues" stroke="#3B82F6" strokeWidth={3} name="Issues" />
                      <Line type="monotone" dataKey="resolved" stroke="#10B981" strokeWidth={3} name="Resolved" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Reports Tab */}
            <TabsContent value="reports">
              <Card>
                <CardHeader>
                  <CardTitle>Citizen Reports Analysis</CardTitle>
                  <CardDescription>Comprehensive view of all citizen submissions and their status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Filter buttons */}
                    <div className="flex flex-wrap gap-2">
                      {['all', 'pending', 'verified', 'resolved'].map((filter) => (
                        <Button
                          key={filter}
                          variant={activeFilter === filter ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setActiveFilter(filter)}
                          className="capitalize"
                        >
                          {filter}
                        </Button>
                      ))}
                    </div>

                    {/* Reports table */}
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Report ID</TableHead>
                          <TableHead>Issue</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Verification</TableHead>
                          <TableHead>Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {issuesData.map((issue) => (
                          <TableRow key={issue.id}>
                            <TableCell className="font-medium">#{issue.id}</TableCell>
                            <TableCell>{issue.title}</TableCell>
                            <TableCell>{issue.category}</TableCell>
                            <TableCell>Delhi, India</TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(issue.status)}>
                                {issue.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge className="bg-green-100 text-green-800">
                                Verified
                              </Badge>
                            </TableCell>
                            <TableCell>{issue.date}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;