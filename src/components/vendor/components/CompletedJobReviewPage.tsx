import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, BadgeCheck, MapPin, Clock, FileText } from 'lucide-react';

interface CompletedJobReviewPageProps {
  job: any;
  onBack: () => void;
}

const CompletedJobReviewPage: React.FC<CompletedJobReviewPageProps> = ({ job, onBack }) => {
  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-green-600 via-black to-green-900">
      <div className="absolute inset-0 bg-black/30"></div>
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-black/30 backdrop-blur-sm border-b border-white/10">
          <Button variant="ghost" size="sm" onClick={onBack} className="text-white hover:bg-white/10">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="text-center">
            <h1 className="text-white font-semibold">Completed Job Review</h1>
            <p className="text-white/70 text-sm">{job?.propertyName}</p>
          </div>
          <div className="w-10" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <BadgeCheck className="h-5 w-5 text-green-300" />
                {job?.title || 'Completed Work Order'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-white/85">
              <div className="text-sm opacity-80">#{job?.workOrderNumber || job?.id}</div>
              <div className="flex items-center gap-2 text-sm opacity-80">
                <MapPin className="h-4 w-4" />
                <span>{job?.propertyAddress || 'Property Address'}</span>
                {job?.unitNumber && <span>• Unit {job.unitNumber}</span>}
              </div>
              <div className="flex items-center gap-2 text-sm opacity-80">
                <Clock className="h-4 w-4" />
                <span>Completed: {new Date(job?.completedAt || new Date()).toLocaleString()}</span>
              </div>
              {job?.description && (
                <div className="pt-2">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <FileText className="h-4 w-4" />
                    Description
                  </div>
                  <p className="text-sm opacity-90 mt-1">{job.description}</p>
                </div>
              )}
              {job?.notes && (
                <div className="pt-2">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <FileText className="h-4 w-4" />
                    Technician Notes
                  </div>
                  <p className="text-sm opacity-90 mt-1 whitespace-pre-wrap">{job.notes}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CompletedJobReviewPage;
