
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  Users, 
  AlertTriangle,
  FolderOpen,
  Cloud
} from 'lucide-react';
import { PropertyTabsProps } from './tabs/types';
import DocumentVaultTab from './tabs/DocumentVaultTab';
import EmergencyPlansTab from './tabs/EmergencyPlansTab';
import DocumentsTab from './tabs/DocumentsTab';
import VendorsTab from './tabs/VendorsTab';
import AlertsTab from './tabs/AlertsTab';
import WeatherTab from './tabs/WeatherTab';

const PropertyTabs: React.FC<PropertyTabsProps> = ({ property }) => {
  const handleDocumentUpload = (files: File[], metadata: any) => {
    console.log('Uploading documents:', files, metadata);
    // In real app, this would upload to server/cloud storage
  };

  const handleSubmitToAdjuster = (documentIds: string[], adjusterId: string) => {
    console.log('Submitting documents to adjuster:', documentIds, adjusterId);
    // In real app, this would submit to adjuster portal
  };

  return (
    <div className="xl:col-span-3">
      <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl overflow-hidden">
        <Tabs defaultValue="document-vault" className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-white/5 border-b border-white/20 rounded-none h-auto p-0">
            <TabsTrigger 
              value="document-vault" 
              className="flex items-center gap-2 py-4 px-6 rounded-none data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
            >
              <FolderOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Document Vault</span>
              <span className="inline sm:hidden">Vault</span>
            </TabsTrigger>
            <TabsTrigger 
              value="emergency-plans" 
              className="flex items-center gap-2 py-4 px-6 rounded-none data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
            >
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Emergency Plans</span>
              <span className="inline sm:hidden">Plans</span>
            </TabsTrigger>
            <TabsTrigger 
              value="documents" 
              className="flex items-center gap-2 py-4 px-6 rounded-none data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
            >
              <FileText className="h-4 w-4" />
              <span>Documents</span>
            </TabsTrigger>
            <TabsTrigger 
              value="vendors" 
              className="flex items-center gap-2 py-4 px-6 rounded-none data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
            >
              <Users className="h-4 w-4" />
              <span>Vendors</span>
            </TabsTrigger>
            <TabsTrigger 
              value="alerts" 
              className="flex items-center gap-2 py-4 px-6 rounded-none data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
            >
              <AlertTriangle className="h-4 w-4" />
              <span>Alerts</span>
            </TabsTrigger>
            <TabsTrigger 
              value="weather" 
              className="flex items-center gap-2 py-4 px-6 rounded-none data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
            >
              <Cloud className="h-4 w-4" />
              <span>Weather</span>
            </TabsTrigger>
          </TabsList>
          
          <div className="p-6">
            <TabsContent value="document-vault" className="mt-0">
              <DocumentVaultTab
                property={property}
                onDocumentUpload={handleDocumentUpload}
                onSubmitToAdjuster={handleSubmitToAdjuster}
              />
            </TabsContent>
            
            <TabsContent value="emergency-plans" className="mt-0">
              <EmergencyPlansTab property={property} />
            </TabsContent>
            
            <TabsContent value="documents" className="mt-0">
              <DocumentsTab property={property} />
            </TabsContent>
            
            <TabsContent value="vendors" className="mt-0">
              <VendorsTab property={property} />
            </TabsContent>
            
            <TabsContent value="alerts" className="mt-0">
              <AlertsTab property={property} />
            </TabsContent>
            
            <TabsContent value="weather" className="mt-0">
              <WeatherTab property={property} />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default PropertyTabs;
