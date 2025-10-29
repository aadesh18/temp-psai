
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, FileText, Award, Zap, Users } from 'lucide-react';

const LossManagementIndex = () => {
  const navigate = useNavigate();
  
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white mb-3 flex items-center gap-3">
            <Shield className="h-10 w-10 text-red-400" />
            Loss Management
          </h1>
          <p className="text-gray-300 text-lg">Comprehensive loss tracking and recovery solutions</p>
        </div>
        <Button 
          onClick={() => navigate('/loss-control')}
          className="bg-red-600 hover:bg-red-700 text-white shadow-3d-red hover:shadow-3d-red-hover"
        >
          <Award className="h-4 w-4 mr-2" />
          Access Shield Certified™ Platform
        </Button>
      </div>
      
      {/* Revolutionary Platform Highlight */}
      <Card className="shadow-3d hover:shadow-3d-hover bg-gradient-to-r from-red-600/10 to-blue-600/10 border-red-500/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-white">
            <Award className="h-6 w-6 text-red-400" />
            Introducing Shield Certified™ - Revolutionary Loss Control Platform
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-300 mb-6 leading-relaxed">
            Transform your loss management with our industry-leading compliance certification platform designed to reduce insurance premiums through verified FEMA and NFPA compliance.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="font-semibold text-red-400 mb-3">Key Features:</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-red-400" />
                  FEMA Business Ready Certification
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-red-400" />
                  NFPA Compliance Matrix
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-red-400" />
                  Insurance Premium Calculator
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-red-400" />
                  AI-Powered Risk Assessment
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-green-400 mb-3">Benefits:</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-green-400" />
                  Up to 25% insurance premium reduction
                </li>
                <li className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-green-400" />
                  Federal certification recognition
                </li>
                <li className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-green-400" />
                  Enhanced property reputation
                </li>
                <li className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-green-400" />
                  Competitive advantage
                </li>
              </ul>
            </div>
          </div>
          <Button 
            onClick={() => navigate('/loss-control')}
            className="bg-red-600 hover:bg-red-700 text-white shadow-3d-red hover:shadow-3d-red-hover"
          >
            <Award className="h-4 w-4 mr-2" />
            Launch Shield Certified™ Platform
          </Button>
        </CardContent>
      </Card>
      
      <Card className="shadow-3d hover:shadow-3d-hover">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-white">
            <FileText className="h-6 w-6 text-blue-400" />
            Traditional Loss Management System
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-300 mb-4 leading-relaxed">
            Advanced loss management functionality coming soon. This will include:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0"></div>
                <span>Incident reporting and documentation</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0"></div>
                <span>Automatic vendor escalation based on loss severity</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0"></div>
                <span>Photo documentation and damage assessment</span>
              </li>
            </ul>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0"></div>
                <span>Timeline tracking and milestone management</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0"></div>
                <span>Integration with insurance claim processing</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0"></div>
                <span>Business continuity planning and execution</span>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const LossManagement = () => (
  <Routes>
    <Route index element={<LossManagementIndex />} />
  </Routes>
);

export default LossManagement;
