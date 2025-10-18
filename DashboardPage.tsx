import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card } from "./ui/card";
import { TrendingUp, AlertTriangle, CheckCircle, Users } from "lucide-react";

export function DashboardPage() {
  // Mock data for visualizations
  const sentimentData = [
    { name: "Positive", value: 3450, fill: "#2ECC71" },
    { name: "Negative", value: 1250, fill: "#E74C3C" },
    { name: "Neutral", value: 2100, fill: "#95A5A6" }
  ];

  const fakeVsGenuineData = [
    { name: "Genuine", value: 4200, fill: "#2ECC71" },
    { name: "Fake", value: 2600, fill: "#E74C3C" }
  ];

  const weeklyTrends = [
    { day: "Mon", genuine: 680, fake: 320 },
    { day: "Tue", genuine: 720, fake: 380 },
    { day: "Wed", genuine: 650, fake: 410 },
    { day: "Thu", genuine: 780, fake: 290 },
    { day: "Fri", genuine: 820, fake: 350 },
    { day: "Sat", genuine: 590, fake: 480 },
    { day: "Sun", genuine: 560, fake: 370 }
  ];

  const topKeywords = [
    { keyword: "amazing", frequency: 234, risk: "high" },
    { keyword: "excellent", frequency: 198, risk: "medium" },
    { keyword: "terrible", frequency: 187, risk: "high" },
    { keyword: "perfect", frequency: 156, risk: "high" },
    { keyword: "satisfied", frequency: 143, risk: "low" },
    { keyword: "disappointed", frequency: 128, risk: "medium" },
    { keyword: "recommend", frequency: 112, risk: "low" },
    { keyword: "worst", frequency: 98, risk: "high" }
  ];

  const entityData = [
    { type: "Organizations", count: 543 },
    { type: "Persons", count: 389 },
    { type: "Locations", count: 267 },
    { type: "Products", count: 721 }
  ];

  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#1E3A5F] to-[#2C5282] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-8 h-8 text-[#3498DB]" />
            <h1 className="tracking-tight">Data Insights Dashboard</h1>
          </div>
          <p className="text-xl text-white/80 max-w-3xl">
            Comprehensive analytics and visualization of detected fake reviews and misinformation patterns.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Total Analyzed</span>
              <Users className="w-5 h-5 text-[#3498DB]" />
            </div>
            <div className="text-3xl text-[#1E3A5F] mb-1">6,800</div>
            <div className="text-xs text-[#2ECC71]">+12% from last week</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Fake Detected</span>
              <AlertTriangle className="w-5 h-5 text-[#E74C3C]" />
            </div>
            <div className="text-3xl text-[#1E3A5F] mb-1">2,600</div>
            <div className="text-xs text-[#E74C3C]">38% of total</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Genuine Reviews</span>
              <CheckCircle className="w-5 h-5 text-[#2ECC71]" />
            </div>
            <div className="text-3xl text-[#1E3A5F] mb-1">4,200</div>
            <div className="text-xs text-[#2ECC71]">62% of total</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Avg Confidence</span>
              <TrendingUp className="w-5 h-5 text-[#3498DB]" />
            </div>
            <div className="text-3xl text-[#1E3A5F] mb-1">87%</div>
            <div className="text-xs text-gray-600">High accuracy</div>
          </Card>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Sentiment Distribution */}
          <Card className="p-6">
            <h3 className="text-[#1E3A5F] mb-6">Sentiment Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  dataKey="value"
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Fake vs Genuine Ratio */}
          <Card className="p-6">
            <h3 className="text-[#1E3A5F] mb-6">Fake vs. Genuine Ratio</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={fakeVsGenuineData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  dataKey="value"
                >
                  {fakeVsGenuineData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Weekly Trends */}
        <Card className="p-6 mb-8">
          <h3 className="text-[#1E3A5F] mb-6">Weekly Detection Trends</h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={weeklyTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="genuine" fill="#2ECC71" name="Genuine" />
              <Bar dataKey="fake" fill="#E74C3C" name="Fake" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Keywords */}
          <Card className="p-6">
            <h3 className="text-[#1E3A5F] mb-6">Top Suspicious Keywords</h3>
            <div className="space-y-3">
              {topKeywords.map((item) => (
                <div key={item.keyword} className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-gray-700 min-w-[120px]">{item.keyword}</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          item.risk === 'high' ? 'bg-[#E74C3C]' : 
                          item.risk === 'medium' ? 'bg-[#F39C12]' : 'bg-[#2ECC71]'
                        }`}
                        style={{ width: `${(item.frequency / 250) * 100}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-sm text-gray-600 ml-4">{item.frequency}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Entity Extraction */}
          <Card className="p-6">
            <h3 className="text-[#1E3A5F] mb-6">Entity Extraction (spaCy)</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={entityData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="type" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="count" fill="#3498DB" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </div>
    </div>
  );
}
