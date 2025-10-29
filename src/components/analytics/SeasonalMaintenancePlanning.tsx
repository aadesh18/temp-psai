import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  Snowflake,
  Sun,
  Leaf,
  CloudRain,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';

const SeasonalMaintenancePlanning: React.FC = () => {
  const [seasonalData, setSeasonalData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeason, setSelectedSeason] = useState('current');

  useEffect(() => {
    // Mock data for seasonal maintenance planning
    const mockSeasonalData = {
      currentSeason: 'winter',
      patterns: {
        spring: {
          icon: Leaf,
          color: 'text-green-400',
          bgColor: 'bg-green-600/10',
          borderColor: 'border-green-400/30',
          demandIncrease: 25,
          commonIssues: ['HVAC startup', 'Plumbing leaks', 'Roof repairs'],
          optimalTiming: {
            'HVAC': 'Early March',
            'Plumbing': 'Mid March',
            'Electrical': 'Late March',
            'General': 'Throughout'
          },
          weatherCorrelations: {
            temperature: 'Rising temps increase AC prep needs',
            precipitation: 'Spring rains reveal roof issues',
            humidity: 'Moderate impact on systems'
          },
          costPatterns: {
            increase: 15,
            peakMonth: 'April',
            savings: 'Early season prep saves 20%'
          },
          schedule: [
            { task: 'HVAC System Inspection', timing: 'Early March', priority: 'High', cost: '$150/unit' },
            { task: 'Roof Leak Assessment', timing: 'Mid March', priority: 'High', cost: '$200/property' },
            { task: 'Plumbing System Check', timing: 'Late March', priority: 'Medium', cost: '$100/unit' },
            { task: 'Exterior Maintenance', timing: 'April', priority: 'Medium', cost: '$300/property' }
          ]
        },
        summer: {
          icon: Sun,
          color: 'text-yellow-400',
          bgColor: 'bg-yellow-600/10',
          borderColor: 'border-yellow-400/30',
          demandIncrease: 40,
          commonIssues: ['AC failures', 'Electrical overload', 'Cooling system strain'],
          optimalTiming: {
            'HVAC': 'Late May',
            'Electrical': 'Early June',
            'Plumbing': 'Mid June',
            'General': 'Throughout'
          },
          weatherCorrelations: {
            temperature: 'High temps stress AC systems',
            precipitation: 'Storms cause electrical issues',
            humidity: 'High humidity affects AC efficiency'
          },
          costPatterns: {
            increase: 40,
            peakMonth: 'July',
            savings: 'Pre-summer maintenance saves 35%'
          },
          schedule: [
            { task: 'AC System Tune-up', timing: 'Late May', priority: 'Critical', cost: '$200/unit' },
            { task: 'Electrical Load Testing', timing: 'Early June', priority: 'High', cost: '$150/property' },
            { task: 'Cooling System Optimization', timing: 'Mid June', priority: 'High', cost: '$250/unit' },
            { task: 'Emergency Preparedness', timing: 'July', priority: 'Medium', cost: '$100/property' }
          ]
        },
        fall: {
          icon: Leaf,
          color: 'text-orange-400',
          bgColor: 'bg-orange-600/10',
          borderColor: 'border-orange-400/30',
          demandIncrease: 15,
          commonIssues: ['Heating prep', 'Winterization', 'Gutter cleaning'],
          optimalTiming: {
            'HVAC': 'September',
            'Plumbing': 'October',
            'General': 'November',
            'Electrical': 'Throughout'
          },
          weatherCorrelations: {
            temperature: 'Cooling temps require heating prep',
            precipitation: 'Fall rains test gutters/drainage',
            humidity: 'Lower humidity affects systems'
          },
          costPatterns: {
            increase: 15,
            peakMonth: 'October',
            savings: 'Fall prep saves 25% on winter costs'
          },
          schedule: [
            { task: 'Heating System Inspection', timing: 'September', priority: 'High', cost: '$180/unit' },
            { task: 'Winterization Process', timing: 'October', priority: 'High', cost: '$120/property' },
            { task: 'Gutter Cleaning/Repair', timing: 'November', priority: 'Medium', cost: '$80/property' },
            { task: 'Insulation Check', timing: 'Late October', priority: 'Medium', cost: '$100/unit' }
          ]
        },
        winter: {
          icon: Snowflake,
          color: 'text-blue-400',
          bgColor: 'bg-blue-600/10',
          borderColor: 'border-blue-400/30',
          demandIncrease: 30,
          commonIssues: ['Heating failures', 'Pipe freezing', 'Snow/ice damage'],
          optimalTiming: {
            'HVAC': 'Ongoing',
            'Plumbing': 'Preventive',
            'Electrical': 'As needed',
            'Emergency': '24/7'
          },
          weatherCorrelations: {
            temperature: 'Freezing temps stress heating/plumbing',
            precipitation: 'Snow/ice causes structural stress',
            humidity: 'Low humidity affects comfort'
          },
          costPatterns: {
            increase: 30,
            peakMonth: 'January',
            savings: 'Emergency prep saves 40%'
          },
          schedule: [
            { task: 'Heating System Monitoring', timing: 'Ongoing', priority: 'Critical', cost: '$50/month/unit' },
            { task: 'Pipe Freeze Prevention', timing: 'Preventive', priority: 'Critical', cost: '$75/property' },
            { task: 'Emergency Response', timing: '24/7', priority: 'Critical', cost: '$300/incident' },
            { task: 'Snow/Ice Management', timing: 'As needed', priority: 'High', cost: '$200/property' }
          ]
        }
      },
      analytics: {
        costSavings: 45600,
        failurePrevention: 78,
        tenantSatisfaction: 4.7,
        emergencyReduction: 65
      },
      upcomingTasks: [
        { task: 'Winter HVAC Check', dueDate: '2024-01-15', properties: 8, priority: 'High' },
        { task: 'Pipe Insulation Audit', dueDate: '2024-01-20', properties: 12, priority: 'Critical' },
        { task: 'Emergency Kit Update', dueDate: '2024-01-25', properties: 15, priority: 'Medium' }
      ]
    };

    setSeasonalData(mockSeasonalData);
    setLoading(false);
  }, []);

  const getSeasonIcon = (season: string) => {
    const seasonData = seasonalData?.patterns[season];
    if (!seasonData) return Calendar;
    return seasonData.icon;
  };

  const getCurrentSeasonData = () => {
    if (!seasonalData) return null;
    return selectedSeason === 'current' 
      ? seasonalData.patterns[seasonalData.currentSeason]
      : seasonalData.patterns[selectedSeason];
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-white/20 rounded w-1/4 mb-2"></div>
                <div className="h-6 bg-white/20 rounded w-1/2 mb-4"></div>
                <div className="h-4 bg-white/20 rounded w-3/4"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const currentData = getCurrentSeasonData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Seasonal Maintenance Planning
          </CardTitle>
          <p className="text-white/60">
            AI-powered seasonal maintenance optimization with weather correlation and cost analysis
          </p>
        </CardHeader>
      </Card>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Annual Savings</p>
                <p className="text-2xl font-bold text-white">${seasonalData.analytics.costSavings.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Failure Prevention</p>
                <p className="text-2xl font-bold text-white">{seasonalData.analytics.failurePrevention}%</p>
              </div>
              <CheckCircle className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Tenant Satisfaction</p>
                <p className="text-2xl font-bold text-white">{seasonalData.analytics.tenantSatisfaction}/5</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Emergency Reduction</p>
                <p className="text-2xl font-bold text-white">{seasonalData.analytics.emergencyReduction}%</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Season Selector */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-3 mb-6">
            <Button
              variant={selectedSeason === 'current' ? 'default' : 'outline'}
              onClick={() => setSelectedSeason('current')}
              className={selectedSeason === 'current' ? '' : 'border-white/20 text-white hover:bg-white/10'}
            >
              Current Season
            </Button>
            {Object.keys(seasonalData.patterns).map((season) => {
              const Icon = getSeasonIcon(season);
              return (
                <Button
                  key={season}
                  variant={selectedSeason === season ? 'default' : 'outline'}
                  onClick={() => setSelectedSeason(season)}
                  className={selectedSeason === season ? '' : 'border-white/20 text-white hover:bg-white/10'}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {season.charAt(0).toUpperCase() + season.slice(1)}
                </Button>
              );
            })}
          </div>

          {currentData && (
            <div className={`p-6 ${currentData.bgColor} border ${currentData.borderColor} rounded-lg`}>
              <div className="flex items-center gap-3 mb-4">
                <currentData.icon className={`h-6 w-6 ${currentData.color}`} />
                <h3 className="text-white font-semibold text-xl">
                  {selectedSeason === 'current' ? `Current Season (${seasonalData.currentSeason})` : selectedSeason.charAt(0).toUpperCase() + selectedSeason.slice(1)} Maintenance Plan
                </h3>
                <Badge variant="outline" className={`border-white/20 text-white`}>
                  +{currentData.demandIncrease}% demand
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Common Issues */}
                <div>
                  <h4 className="text-white font-medium mb-3">Common Issues</h4>
                  <div className="space-y-2">
                    {currentData.commonIssues.map((issue: string, index: number) => (
                      <div key={index} className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-yellow-400" />
                        <span className="text-white/80 text-sm">{issue}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Optimal Timing */}
                <div>
                  <h4 className="text-white font-medium mb-3">Optimal Timing</h4>
                  <div className="space-y-2">
                    {Object.entries(currentData.optimalTiming).map(([system, timing]: [string, any]) => (
                      <div key={system} className="flex justify-between">
                        <span className="text-white/70 text-sm">{system}:</span>
                        <span className="text-white text-sm">{timing}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cost Patterns */}
                <div>
                  <h4 className="text-white font-medium mb-3">Cost Patterns</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-white/70 text-sm">Increase:</span>
                      <span className="text-red-400 text-sm">+{currentData.costPatterns.increase}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70 text-sm">Peak Month:</span>
                      <span className="text-white text-sm">{currentData.costPatterns.peakMonth}</span>
                    </div>
                    <div className="text-green-400 text-sm">{currentData.costPatterns.savings}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Maintenance Schedule */}
      {currentData && (
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recommended Maintenance Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {currentData.schedule.map((item: any, index: number) => (
                <div key={index} className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-white font-medium">{item.task}</h4>
                      <p className="text-white/70 text-sm">Timing: {item.timing}</p>
                    </div>
                    <div className="text-right">
                      <Badge 
                        variant="outline" 
                        className={
                          item.priority === 'Critical' 
                            ? 'border-red-400 text-red-400'
                            : item.priority === 'High'
                            ? 'border-yellow-400 text-yellow-400'
                            : 'border-blue-400 text-blue-400'
                        }
                      >
                        {item.priority}
                      </Badge>
                      <p className="text-white/60 text-sm mt-1">{item.cost}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      Schedule Task
                    </Button>
                    <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Upcoming Tasks */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Upcoming Seasonal Tasks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {seasonalData.upcomingTasks.map((task: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div>
                  <h4 className="text-white font-medium">{task.task}</h4>
                  <p className="text-white/60 text-sm">{task.properties} properties • Due: {task.dueDate}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge 
                    variant="outline" 
                    className={
                      task.priority === 'Critical' 
                        ? 'border-red-400 text-red-400'
                        : task.priority === 'High'
                        ? 'border-yellow-400 text-yellow-400'
                        : 'border-blue-400 text-blue-400'
                    }
                  >
                    {task.priority}
                  </Badge>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Start Task
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SeasonalMaintenancePlanning;