import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card } from "./ui/card";
import { Activity, Download, TrendingUp, Clock } from "lucide-react";
import { Button } from "./ui/button";

export function AnalyticsPage() {
  const trafficData = [
    { time: "00:00", visitors: 45, analyses: 12 },
    { time: "04:00", visitors: 28, analyses: 8 },
    { time: "08:00", visitors: 156, analyses: 67 },
    { time: "12:00", visitors: 234, analyses: 98 },
    { time: "16:00", visitors: 198, analyses: 87 },
    { time: "20:00", visitors: 167, analyses: 72 },
    { time: "23:00", visitors: 89, analyses: 34 }
  ];

  const detectionAccuracy = [
    { month: "Jan", accuracy: 82 },
    { month: "Feb", accuracy: 84 },
    { month: "Mar", accuracy: 86 },
    { month: "Apr", accuracy: 85 },
    { month: "May", accuracy: 88 },
    { month: "Jun", accuracy: 87 },
    { month: "Jul", accuracy: 89 },
    { month: "Aug", accuracy: 90 },
    { month: "Sep", accuracy: 89 },
    { month: "Oct", accuracy: 91 }
  ];

  const platformStats = [
    { platform: "Product Reviews", total: 3245, fake: 1234, genuine: 2011 },
    { platform: "Twitter/X", total: 2156, fake: 876, genuine: 1280 },
    { platform: "Facebook", total: 1823, fake: 654, genuine: 1169 },
    { platform: "Instagram", total: 956, fake: 423, genuine: 533 },
    { platform: "Reddit", total: 620, fake: 187, genuine: 433 }
  ];

  const exportData = () => {
    // Mock CSV export
    const csvContent = "data:text/csv;charset=utf-8,Platform,Total,Fake,Genuine\n" +
      platformStats.map(stat => `${stat.platform},${stat.total},${stat.fake},${stat.genuine}`).join("\n");
    
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", "analytics_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#1E3A5F] to-[#2C5282] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Activity className="w-8 h-8 text-[#3498DB]" />
                <h1 className="tracking-tight">Analytics & Research</h1>
              </div>
              <p className="text-xl text-white/80 max-w-3xl">
                Real-time insights, trends analysis, and comprehensive research data for administrators and researchers.
              </p>
            </div>
            <Button
              onClick={exportData}
              className="bg-white text-[#1E3A5F] hover:bg-white/90"
            >
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Real-time Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-[#3498DB] to-[#2980B9] text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-white/80">Active Users</span>
              <Clock className="w-5 h-5 text-white/80" />
            </div>
            <div className="text-3xl mb-1">234</div>
            <div className="text-xs text-white/80">Current online users</div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-[#2ECC71] to-[#27AE60] text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-white/80">Analyses Today</span>
              <TrendingUp className="w-5 h-5 text-white/80" />
            </div>
            <div className="text-3xl mb-1">1,428</div>
            <div className="text-xs text-white/80">+18% vs yesterday</div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-[#E74C3C] to-[#C0392B] text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-white/80">Detection Rate</span>
              <Activity className="w-5 h-5 text-white/80" />
            </div>
            <div className="text-3xl mb-1">91%</div>
            <div className="text-xs text-white/80">Accuracy score</div>
          </Card>
        </div>

        {/* Traffic & Submission Trends */}
        <Card className="p-6 mb-8">
          <h3 className="text-[#1E3A5F] mb-6">Traffic & Submission Trends (24h)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={trafficData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Area 
                type="monotone" 
                dataKey="visitors" 
                stackId="1"
                stroke="#3498DB" 
                fill="#3498DB" 
                fillOpacity={0.6}
                name="Visitors"
              />
              <Area 
                type="monotone" 
                dataKey="analyses" 
                stackId="2"
                stroke="#2ECC71" 
                fill="#2ECC71" 
                fillOpacity={0.6}
                name="Analyses"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Detection Accuracy Over Time */}
        <Card className="p-6 mb-8">
          <h3 className="text-[#1E3A5F] mb-6">Detection Accuracy Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={detectionAccuracy}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[75, 95]} />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="accuracy" 
                stroke="#3498DB" 
                strokeWidth={3}
                dot={{ fill: '#3498DB', r: 5 }}
                name="Accuracy %"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Platform Statistics */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#1E3A5F]">Platform-wise Analysis</h3>
            <span className="text-sm text-gray-600">Last 30 days</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm text-gray-600">Platform</th>
                  <th className="text-right py-3 px-4 text-sm text-gray-600">Total</th>
                  <th className="text-right py-3 px-4 text-sm text-gray-600">Fake</th>
                  <th className="text-right py-3 px-4 text-sm text-gray-600">Genuine</th>
                  <th className="text-right py-3 px-4 text-sm text-gray-600">Fake Rate</th>
                </tr>
              </thead>
              <tbody>
                {platformStats.map((stat) => {
                  const fakeRate = ((stat.fake / stat.total) * 100).toFixed(1);
                  return (
                    <tr key={stat.platform} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-800">{stat.platform}</td>
                      <td className="text-right py-3 px-4 text-gray-800">{stat.total.toLocaleString()}</td>
                      <td className="text-right py-3 px-4 text-[#E74C3C]">{stat.fake.toLocaleString()}</td>
                      <td className="text-right py-3 px-4 text-[#2ECC71]">{stat.genuine.toLocaleString()}</td>
                      <td className="text-right py-3 px-4">
                        <span className={`px-2 py-1 rounded text-xs ${
                          parseFloat(fakeRate) > 40 ? 'bg-[#E74C3C]/10 text-[#E74C3C]' : 
                          parseFloat(fakeRate) > 30 ? 'bg-[#F39C12]/10 text-[#F39C12]' : 
                          'bg-[#2ECC71]/10 text-[#2ECC71]'
                        }`}>
                          {fakeRate}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Tools & Integration */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <h4 className="text-[#1E3A5F] mb-3">Data Processing</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Pandas for data analysis</li>
              <li>• NumPy for computations</li>
              <li>• scikit-learn for ML models</li>
            </ul>
          </Card>

          <Card className="p-6">
            <h4 className="text-[#1E3A5F] mb-3">Visualization</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Recharts for interactive charts</li>
              <li>• Plotly for 3D visualization</li>
              <li>• D3.js for custom graphs</li>
            </ul>
          </Card>

          <Card className="p-6">
            <h4 className="text-[#1E3A5F] mb-3">Backend Stack</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Flask/FastAPI prototype</li>
              <li>• PostgreSQL database</li>
              <li>• Redis caching</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
