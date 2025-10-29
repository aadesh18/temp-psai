import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { supabase } from '@/integrations/supabase/client';
import { 
  User, 
  Phone, 
  MessageCircle, 
  Star, 
  MapPin, 
  Clock,
  Briefcase,
  Award,
  CheckCircle,
  Building2,
  History
} from 'lucide-react';
import { toast } from 'sonner';

interface VendorInfo {
  id: string;
  company_name: string;
  business_phone: string;
  business_email: string;
  business_address: string;
  specializations: string[];
  certifications: string[];
  service_area_radius: number;
  years_in_business: number;
  logo_url?: string;
  description?: string;
}

interface TechnicianInfo {
  id: string;
  name: string;
  photo_url?: string;
  phone?: string;
  specializations: string[];
  years_experience: number;
  certifications: string[];
  rating: number;
  completed_jobs: number;
}

interface ServiceHistory {
  id: string;
  title: string;
  type: string;
  completed_date: string;
  rating?: number;
  notes?: string;
}

interface VendorInformationProps {
  maintenanceRequestId: string;
  tenantProfileId: string;
}

const VendorInformation: React.FC<VendorInformationProps> = ({ 
  maintenanceRequestId, 
  tenantProfileId 
}) => {
  const [vendorInfo, setVendorInfo] = useState<VendorInfo | null>(null);
  const [technicianInfo, setTechnicianInfo] = useState<TechnicianInfo | null>(null);
  const [serviceHistory, setServiceHistory] = useState<ServiceHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadVendorInformation();
  }, [maintenanceRequestId]);

  const loadVendorInformation = async () => {
    try {
      // Load maintenance request details
      const { data: request, error: requestError } = await supabase
        .from('maintenance_requests')
        .select(`
          *,
          assigned_vendor_company:vendorshield_companies(
            id,
            company_name,
            business_phone,
            business_email,
            business_address,
            specializations,
            certifications,
            service_area_radius,
            years_in_business,
            logo_url,
            description
          )
        `)
        .eq('id', maintenanceRequestId)
        .single();

      if (requestError) {
        console.error('Error fetching request:', requestError);
        // Use mock data for now
        setVendorInfo({
          id: 'vendor-1',
          company_name: 'Elite Maintenance Solutions',
          business_phone: '(555) 123-4567',
          business_email: 'contact@elitemaintenance.com',
          business_address: '123 Service Street, City, ST 12345',
          specializations: ['HVAC', 'Plumbing', 'Electrical'],
          certifications: ['EPA Certified', 'Licensed Electrician', 'Master Plumber'],
          service_area_radius: 25,
          years_in_business: 15,
          logo_url: undefined,
          description: 'Professional maintenance services with 15+ years of experience'
        });

        setTechnicianInfo({
          id: 'tech-1',
          name: 'John Smith',
          photo_url: undefined,
          phone: '(555) 987-6543',
          specializations: ['HVAC', 'Electrical'],
          years_experience: 8,
          certifications: ['EPA 608 Certified', 'NATE Certified'],
          rating: 4.8,
          completed_jobs: 342
        });

        setServiceHistory([
          {
            id: 'service-1',
            title: 'HVAC System Maintenance',
            type: 'hvac',
            completed_date: '2024-06-15',
            rating: 5,
            notes: 'Excellent service, very professional'
          },
          {
            id: 'service-2',
            title: 'Electrical Outlet Repair',
            type: 'electrical',
            completed_date: '2024-05-22',
            rating: 4,
            notes: 'Quick and efficient work'
          }
        ]);
      } else {
        // Handle real data when available
        if (request.assigned_vendor_company) {
          setVendorInfo(request.assigned_vendor_company as any);
        }

        // For technician info, we'll use mock data for now
        if (request.assigned_to) {
          setTechnicianInfo({
            id: request.assigned_to,
            name: 'John Smith',
            photo_url: undefined,
            phone: '(555) 987-6543',
            specializations: ['HVAC', 'Electrical'],
            years_experience: 8,
            certifications: ['EPA 608 Certified', 'NATE Certified'],
            rating: 4.8,
            completed_jobs: 342
          });
        }

        // Load service history (simplified for now)
        setServiceHistory([]);
      }

    } catch (error) {
      console.error('Error loading vendor information:', error);
      toast.error('Failed to load vendor information');
    } finally {
      setLoading(false);
    }
  };

  const handleCallTechnician = () => {
    if (technicianInfo?.phone) {
      window.location.href = `tel:${technicianInfo.phone}`;
    } else if (vendorInfo?.business_phone) {
      window.location.href = `tel:${vendorInfo.business_phone}`;
    }
  };

  const handleMessageTechnician = () => {
    toast.info('Opening chat with technician...');
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
      />
    ));
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-64 bg-gray-200 rounded-lg animate-pulse"></div>
        <div className="h-48 bg-gray-200 rounded-lg animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Vendor Company Information */}
      {vendorInfo && (
        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              {vendorInfo.logo_url ? (
                <Avatar className="h-16 w-16">
                  <AvatarImage src={vendorInfo.logo_url} alt={vendorInfo.company_name} />
                  <AvatarFallback>
                    <Building2 className="h-8 w-8" />
                  </AvatarFallback>
                </Avatar>
              ) : (
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
              )}
              <div className="flex-1">
                <CardTitle className="text-lg">{vendorInfo.company_name}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {vendorInfo.years_in_business} years in business
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    {vendorInfo.service_area_radius} mile service area
                  </span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {vendorInfo.description && (
              <p className="text-sm text-muted-foreground">{vendorInfo.description}</p>
            )}
            
            {/* Specializations */}
            {vendorInfo.specializations && vendorInfo.specializations.length > 0 && (
              <div>
                <h4 className="text-sm font-medium mb-2">Specializations</h4>
                <div className="flex flex-wrap gap-2">
                  {vendorInfo.specializations.map((spec, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      <Briefcase className="h-3 w-3 mr-1" />
                      {spec}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {vendorInfo.certifications && vendorInfo.certifications.length > 0 && (
              <div>
                <h4 className="text-sm font-medium mb-2">Certifications</h4>
                <div className="flex flex-wrap gap-2">
                  {vendorInfo.certifications.map((cert, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      <Award className="h-3 w-3 mr-1" />
                      {cert}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Contact Info */}
            <div className="bg-muted/50 rounded-lg p-3">
              <h4 className="text-sm font-medium mb-2">Contact Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{vendorInfo.business_phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{vendorInfo.business_address}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Assigned Technician */}
      {technicianInfo && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Your Technician
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={technicianInfo.photo_url} alt={technicianInfo.name} />
                <AvatarFallback>
                  <User className="h-8 w-8" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{technicianInfo.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {technicianInfo.years_experience} years experience
                </p>
                <div className="flex items-center gap-1 mt-2">
                  {renderStars(Math.floor(technicianInfo.rating))}
                  <span className="text-sm text-muted-foreground ml-2">
                    {technicianInfo.rating.toFixed(1)} ({technicianInfo.completed_jobs} jobs)
                  </span>
                </div>
              </div>
            </div>

            {/* Technician Specializations */}
            {technicianInfo.specializations && technicianInfo.specializations.length > 0 && (
              <div>
                <h4 className="text-sm font-medium mb-2">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {technicianInfo.specializations.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Communication Buttons */}
            <div className="flex gap-2">
              <Button 
                variant="default" 
                className="flex-1" 
                onClick={handleCallTechnician}
              >
                <Phone className="h-4 w-4 mr-2" />
                Call
              </Button>
              <Button 
                variant="outline" 
                className="flex-1" 
                onClick={handleMessageTechnician}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Message
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Service History */}
      {serviceHistory.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5" />
              Previous Services
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {serviceHistory.map((service, index) => (
                <div key={service.id}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{service.title}</h4>
                      <p className="text-xs text-muted-foreground capitalize">
                        {service.type} • {new Date(service.completed_date).toLocaleDateString()}
                      </p>
                      {service.notes && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {service.notes}
                        </p>
                      )}
                    </div>
                    {service.rating && (
                      <div className="flex items-center gap-1">
                        {renderStars(service.rating)}
                      </div>
                    )}
                  </div>
                  {index < serviceHistory.length - 1 && <Separator className="mt-3" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default VendorInformation;