
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, FileText, Camera, Send, Download, Phone, Mail } from 'lucide-react';
import { GeneratedClaim } from './types';

interface ClaimResultsProps {
  generatedClaim: GeneratedClaim;
}

const ClaimResults: React.FC<ClaimResultsProps> = ({ generatedClaim }) => {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <div className="p-2 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-xl border border-green-400/30">
          <CheckCircle className="h-6 w-6 text-green-400" />
        </div>
        Claim Successfully Generated
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-400" />
            Claim Details
          </h3>
          <div className="bg-gray-800/30 rounded-xl p-4 border border-gray-700/50">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Claim Number:</span>
                <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 font-mono">
                  {generatedClaim.claimNumber}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Filed At:</span>
                <span className="text-white font-medium">
                  {new Date(generatedClaim.timestamp).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Estimated Value:</span>
                <span className="text-green-400 font-bold text-lg">{generatedClaim.estimatedValue}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Priority Level:</span>
                <Badge className="bg-red-500/20 text-red-400 border-red-500/30 font-semibold">
                  {generatedClaim.priority}
                </Badge>
              </div>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-400" />
            Automated Actions Completed
          </h3>
          <div className="bg-gray-800/30 rounded-xl p-4 border border-gray-700/50">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Documents Generated:</span>
                <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                  {generatedClaim.documentsGenerated} files
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Vendors Notified:</span>
                <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                  {generatedClaim.vendorsNotified} contacts
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Adjusters Contacted:</span>
                <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                  {generatedClaim.adjustersContacted} assigned
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Total Response Time:</span>
                <span className="text-green-400 font-bold">2.3 minutes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-4">
        <Button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white border border-green-500/30 shadow-lg">
          <FileText className="h-4 w-4 mr-2" />
          View Complete Claim
        </Button>
        <Button className="bg-blue-600/80 hover:bg-blue-600 border-blue-500/30 text-white hover:border-blue-400/50 border shadow-md">
          <Download className="h-4 w-4 mr-2" />
          Download Documents
        </Button>
        <Button className="bg-purple-600/80 hover:bg-purple-600 border-purple-500/30 text-white hover:border-purple-400/50 border shadow-md">
          <Camera className="h-4 w-4 mr-2" />
          Add Photos
        </Button>
        <Button className="bg-orange-600/80 hover:bg-orange-600 border-orange-500/30 text-white hover:border-orange-400/50 border shadow-md">
          <Phone className="h-4 w-4 mr-2" />
          Contact Adjuster
        </Button>
        <Button className="bg-cyan-600/80 hover:bg-cyan-600 border-cyan-500/30 text-white hover:border-cyan-400/50 border shadow-md">
          <Mail className="h-4 w-4 mr-2" />
          Email Report
        </Button>
      </div>
      
      <div className="mt-6 p-4 bg-gradient-to-r from-green-950/50 to-blue-950/50 rounded-xl border border-green-500/30">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-5 w-5 text-green-400 mt-1" />
          <div>
            <h4 className="font-semibold text-green-300 mb-1">Success! Next Steps:</h4>
            <p className="text-green-200 text-sm leading-relaxed">
              Your claim has been automatically filed with your insurance carrier. An adjuster will contact you within 24 hours. All necessary documentation has been prepared and stakeholders have been notified.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClaimResults;
