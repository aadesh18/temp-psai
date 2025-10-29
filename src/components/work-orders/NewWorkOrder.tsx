
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { WorkOrderFormData, workOrderFormSchema, MAINTENANCE_TYPES, MAINTENANCE_CATEGORIES, MAINTENANCE_PRIORITIES } from '@/types/workOrderForm';
import { createWorkOrder } from '@/services/workOrderService';
import { ArrowLeft, Upload, Calendar, DollarSign } from 'lucide-react';

const NewWorkOrder = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<WorkOrderFormData>({
    resolver: zodResolver(workOrderFormSchema),
    defaultValues: {
      title: '',
      description: '',
      propertyId: '',
      unitNumber: '',
      type: 'corrective',
      category: 'general_maintenance',
      priority: 'medium',
      scheduledDate: '',
      estimatedCost: undefined,
      assignedTo: '',
      assignedVendor: '',
      photos: []
    }
  });

  const onSubmit = async (data: WorkOrderFormData) => {
    setIsSubmitting(true);
    
    try {
      const workOrderData = {
        title: data.title,
        description: data.description,
        propertyId: data.propertyId,
        unitNumber: data.unitNumber,
        type: data.type,
        category: data.category,
        priority: data.priority,
        status: 'pending' as const,
        requestedBy: 'current-user', // In a real app, this would come from auth context
        assignedTo: data.assignedTo || undefined,
        assignedVendor: data.assignedVendor || undefined,
        scheduledDate: data.scheduledDate || undefined,
        estimatedCost: data.estimatedCost || undefined,
        photos: data.photos || []
      };

      const result = await createWorkOrder(workOrderData);
      
      if (result.success) {
        toast({
          title: "Success",
          description: "Work order created successfully",
        });
        navigate('/work-orders');
      } else {
        throw new Error(result.error || 'Failed to create work order');
      }
    } catch (error) {
      console.error('Error creating work order:', error);
      toast({
        title: "Error",
        description: "Failed to create work order. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/work-orders')}
            className="flex items-center gap-2 text-foreground hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Work Orders
          </Button>
        </div>

        <Card className="shadow-3d-red border-red-500/30 bg-background/95 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-red-600 to-black text-foreground rounded-t-lg border-b border-red-500/30">
            <CardTitle className="text-2xl text-foreground">Create New Work Order</CardTitle>
          </CardHeader>
          
          <CardContent className="p-6 bg-background/95">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Basic Information Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground border-b border-red-500/30 pb-2">Basic Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel className="text-gray-200">Title *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Brief title for the work order" 
                              className="bg-card/50 border-gray-600 text-foreground placeholder:text-muted-foreground focus:border-red-500 focus:ring-red-500/20"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="propertyId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-200">Property *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-card/50 border-gray-600 text-foreground focus:border-red-500">
                                <SelectValue placeholder="Select property" className="text-gray-300" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-card border-gray-600">
                              <SelectItem value="prop-001" className="text-foreground hover:bg-muted">Sunset Apartments</SelectItem>
                              <SelectItem value="prop-002" className="text-foreground hover:bg-muted">Downtown Plaza</SelectItem>
                              <SelectItem value="prop-003" className="text-foreground hover:bg-muted">Garden View Complex</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="unitNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-200">Unit Number</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., 4B, 201" 
                              className="bg-card/50 border-gray-600 text-foreground placeholder:text-muted-foreground focus:border-red-500 focus:ring-red-500/20"
                              {...field} 
                            />
                          </FormControl>
                          <FormDescription className="text-muted-foreground">
                            Leave blank for common areas
                          </FormDescription>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-200">Description *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Detailed description of the work needed..."
                            className="min-h-[100px] resize-none bg-card/50 border-gray-600 text-foreground placeholder:text-muted-foreground focus:border-red-500 focus:ring-red-500/20"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription className="text-muted-foreground">
                          Provide specific details about the issue or work required
                        </FormDescription>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Classification Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground border-b border-red-500/30 pb-2">Classification</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField
                      control={form.control}
                      name="type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-200">Type *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-card/50 border-gray-600 text-foreground focus:border-red-500">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-card border-gray-600">
                              {MAINTENANCE_TYPES.map((type) => (
                                <SelectItem key={type.value} value={type.value} className="text-foreground hover:bg-muted">
                                  {type.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-200">Category *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-card/50 border-gray-600 text-foreground focus:border-red-500">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-card border-gray-600">
                              {MAINTENANCE_CATEGORIES.map((category) => (
                                <SelectItem key={category.value} value={category.value} className="text-foreground hover:bg-muted">
                                  {category.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="priority"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-200">Priority *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-card/50 border-gray-600 text-foreground focus:border-red-500">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-card border-gray-600">
                              {MAINTENANCE_PRIORITIES.map((priority) => (
                                <SelectItem key={priority.value} value={priority.value} className="text-foreground hover:bg-muted">
                                  <span className={priority.color}>{priority.label}</span>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Scheduling & Cost Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground border-b border-red-500/30 pb-2">Scheduling & Cost</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="scheduledDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-200">Preferred Date</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                              <Input 
                                type="datetime-local" 
                                className="pl-10 bg-card/50 border-gray-600 text-foreground focus:border-red-500 focus:ring-red-500/20 [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                                {...field}
                              />
                            </div>
                          </FormControl>
                          <FormDescription className="text-muted-foreground">
                            When should this work be completed?
                          </FormDescription>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="estimatedCost"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-200">Estimated Cost</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                              <Input 
                                type="number" 
                                placeholder="0.00"
                                className="pl-10 bg-card/50 border-gray-600 text-foreground placeholder:text-muted-foreground focus:border-red-500 focus:ring-red-500/20"
                                {...field}
                                onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                              />
                            </div>
                          </FormControl>
                          <FormDescription className="text-muted-foreground">
                            Estimated cost for this work
                          </FormDescription>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Assignment Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground border-b border-red-500/30 pb-2">Assignment (Optional)</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="assignedTo"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-200">Assign to Technician</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-card/50 border-gray-600 text-foreground focus:border-red-500">
                                <SelectValue placeholder="Select technician" className="text-gray-300" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-card border-gray-600">
                              <SelectItem value="tech-001" className="text-foreground hover:bg-muted">John Smith</SelectItem>
                              <SelectItem value="tech-002" className="text-foreground hover:bg-muted">Sarah Johnson</SelectItem>
                              <SelectItem value="tech-003" className="text-foreground hover:bg-muted">Mike Wilson</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="assignedVendor"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-200">Assign to Vendor</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-card/50 border-gray-600 text-foreground focus:border-red-500">
                                <SelectValue placeholder="Select vendor" className="text-gray-300" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-card border-gray-600">
                              <SelectItem value="vendor-001" className="text-foreground hover:bg-muted">ABC Plumbing</SelectItem>
                              <SelectItem value="vendor-002" className="text-foreground hover:bg-muted">XYZ Electric</SelectItem>
                              <SelectItem value="vendor-003" className="text-foreground hover:bg-muted">Quick Fix HVAC</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Photo Upload Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground border-b border-red-500/30 pb-2">Photos</h3>
                  
                  <div className="border-2 border-dashed border-red-500/30 rounded-lg p-6 text-center bg-card/30">
                    <Upload className="mx-auto h-12 w-12 text-red-400 mb-4" />
                    <p className="text-gray-300">Photo upload feature coming soon</p>
                    <p className="text-sm text-muted-foreground">Drag and drop photos or click to browse</p>
                  </div>
                </div>

                {/* Submit Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-red-500/30">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate('/work-orders')}
                    className="flex-1 sm:flex-none border-gray-600 text-foreground hover:bg-card hover:border-red-500"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 sm:flex-none bg-gradient-to-r from-red-600 to-black hover:from-red-700 hover:to-gray-900 text-foreground shadow-3d-red hover:shadow-3d-red-hover"
                  >
                    {isSubmitting ? 'Creating...' : 'Create Work Order'}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NewWorkOrder;
