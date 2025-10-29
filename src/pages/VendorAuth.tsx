import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Wrench, Eye, EyeOff, Building2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { User, UserRole } from "@/types";

interface VendorCompany {
  id: string;
  company_name: string;
  is_active: boolean;
}

const VendorAuth: React.FC = () => {
  const { user, login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [vendorCompanies, setVendorCompanies] = useState<VendorCompany[]>([]);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    phone: "",
    role: "vendor_tech" as UserRole,
    companyId: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Only redirect if already authenticated with vendor role
  if (user && ["vendor_tech", "vendor_admin", "vendor_manager"].includes(user.role)) {
    return <Navigate to="/vendor-tech" replace />;
  }

  // Fetch vendor companies on component mount
  useEffect(() => {
    const fetchVendorCompanies = async () => {
      try {
        const { data, error } = await supabase
          .from("vendor_companies")
          .select("id, company_name, is_active")
          .eq("is_active", true)
          .order("company_name");

        if (error) throw error;
        setVendorCompanies(data || []);
      } catch (error) {
        console.error("Error fetching vendor companies:", error);
      }
    };

    fetchVendorCompanies();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        // Mock login - replace with real Supabase auth
        const mockUser: User = {
          id: "vendor-" + Date.now(),
          name: formData.email.split("@")[0],
          email: formData.email,
          phone: "+1-555-0123",
          role: "vendor_tech",
          assignedProperties: [],
          companyId: vendorCompanies[0]?.id || undefined,
          preferences: {
            email: true,
            sms: true,
            push: true,
            emergencyOnly: false,
            maintenanceUpdates: true,
            vendorCommunications: true,
          },
          isActive: true,
          createdAt: new Date().toISOString(),
        };

        login(mockUser);
      } else {
        // Mock signup - replace with real Supabase auth
        if (!formData.companyId) {
          setError("Please select a company");
          return;
        }

        const mockUser: User = {
          id: "vendor-" + Date.now(),
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          role: formData.role,
          assignedProperties: [],
          companyId: formData.companyId,
          preferences: {
            email: true,
            sms: true,
            push: true,
            emergencyOnly: false,
            maintenanceUpdates: true,
            vendorCommunications: true,
          },
          isActive: true,
          createdAt: new Date().toISOString(),
        };

        login(mockUser);
      }
    } catch (error) {
      setError("Authentication failed. Please try again.");
      console.error("Auth error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRoleChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      role: value as UserRole,
    }));
  };

  const handleCompanyChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      companyId: value,
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 via-black to-red-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_50%)]"></div>

      <Card className="w-full max-w-md bg-white/10 backdrop-blur-md border-white/20 relative z-10">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-white/20 rounded-full">
              <Building2 className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-white">{isLogin ? "Sign In" : "Sign Up"}</CardTitle>
          <p className="text-white/80">
            {isLogin ? "Access your Vendor Technician account" : "Create your Vendor Technician account"}
          </p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-white">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required={!isLogin}
                    className="bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white/40"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-white">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white/40"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role" className="text-white">
                    Role
                  </Label>
                  <Select value={formData.role} onValueChange={handleRoleChange}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white focus:border-white/40">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-600">
                      <SelectItem value="vendor_tech" className="text-white hover:bg-slate-700">
                        Field Technician
                      </SelectItem>
                      <SelectItem value="vendor_manager" className="text-white hover:bg-slate-700">
                        Field Manager
                      </SelectItem>
                      <SelectItem value="vendor_admin" className="text-white hover:bg-slate-700">
                        Company Admin
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company" className="text-white">
                    Company
                  </Label>
                  <Select value={formData.companyId} onValueChange={handleCompanyChange}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white focus:border-white/40">
                      <SelectValue placeholder="Select your company" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-600">
                      {vendorCompanies.map((company) => (
                        <SelectItem key={company.id} value={company.id} className="text-white hover:bg-slate-700">
                          {company.company_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white/40"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-white">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  className="bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white/40 pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-0 h-full px-3 text-white/60 hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {error && (
              <Alert className="bg-red-900/50 border-red-500/50">
                <AlertDescription className="text-white">{error}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 text-white">
              {loading ? "Please wait..." : isLogin ? "Sign In" : "Sign Up"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-white/80 hover:text-white underline"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorAuth;
