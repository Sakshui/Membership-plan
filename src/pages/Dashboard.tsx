import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Crown,
  Users,
  DollarSign,
  TrendingUp,
  Award,
  UserPlus,
  Gift,
  FileText,
  Settings,
  ExternalLink,
  ArrowUp,
  Sparkles,
  ArrowRight,
  Clock,
  Star,
  RefreshCw,
  Repeat,
  AlertTriangle,
  ShoppingBag,
  Activity,
  Calendar,
  BarChart3,
  Zap
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@src/components/ui/card";
import { Button } from "@src/components/ui/button";
import { Badge } from "@src/components/ui/badge";
import { Progress } from "@src/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@src/components/ui/tabs";
import { useToast } from "@src/context/ToastContext";
import HeadingSection from "@src/components/layouts/HeadingSection";

interface DashboardProps {
    children?: React.ReactElement | React.ReactElement[]; // typed as element(s)
}

export default function MembershipsDashboard({ children }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [programConfigured, setProgramConfigured] = useState(true);
  const { showToast } = useToast();

  const metrics = {
    totalMembers: 2847,
    monthlyRevenue: 34580,
    activeRate: 89.2,
    avgLifetimeValue: 487,
  };

  const monthlyGrowth = [
    { month: "Jan", members: 1820 },
    { month: "Feb", members: 2010 },
    { month: "Mar", members: 2190 },
    { month: "Apr", members: 2380 },
    { month: "May", members: 2610 },
    { month: "Jun", members: 2847 },
  ];

  const planDistribution = [
    { name: "Connoisseur", label: "Free", members: 1245, percentage: 43.7, color: "bg-gray-400", bgColor: "bg-gray-100", textColor: "text-gray-700" },
    { name: "Atelier", label: "$29/mo", members: 892, percentage: 31.3, color: "bg-blue-500", bgColor: "bg-blue-100", textColor: "text-blue-700" },
    { name: "Maison", label: "$199/yr", members: 534, percentage: 18.8, color: "bg-purple-500", bgColor: "bg-purple-100", textColor: "text-purple-700" },
    { name: "Haute", label: "Invite", members: 176, percentage: 6.2, color: "bg-amber-500", bgColor: "bg-amber-100", textColor: "text-amber-700" },
  ];

  const topBenefits = [
    { name: "Free Shipping", usage: 5892 },
    { name: "Free Decant Samples", usage: 4521 },
    { name: "Exclusive Discounts", usage: 3847 },
    { name: "Early Access", usage: 2156 },
    { name: "Birthday Rewards", usage: 1234 },
  ];

  const recentActivity = [
    { id: 1, member: "Sophia Laurent", action: "Signed up for Atelier plan", plan: "Atelier", time: "2 minutes ago", type: "signup" },
    { id: 2, member: "James Whitfield", action: "Switched from Atelier to Maison", plan: "Maison", time: "15 minutes ago", type: "switch" },
    { id: 3, member: "Isabella Chen", action: "Redeemed Free Decant Sample benefit", plan: "Haute", time: "32 minutes ago", type: "redemption" },
    { id: 4, member: "Marcus Rivera", action: "Renewed annual Maison membership", plan: "Maison", time: "1 hour ago", type: "renewal" },
    { id: 5, member: "Elena Volkov", action: "Signed up for Connoisseur plan", plan: "Connoisseur", time: "2 hours ago", type: "signup" },
    { id: 6, member: "Oliver Park", action: "Redeemed Birthday Reward benefit", plan: "Atelier", time: "3 hours ago", type: "redemption" },
    { id: 7, member: "Amara Okafor", action: "Switched from Connoisseur to Atelier", plan: "Atelier", time: "4 hours ago", type: "switch" },
    { id: 8, member: "Liam Fitzgerald", action: "Redeemed Exclusive Discount benefit", plan: "Maison", time: "5 hours ago", type: "redemption" },
  ];

  const newMembersMonthly = [
    { month: "Jan", newMembers: 320 },
    { month: "Feb", newMembers: 290 },
    { month: "Mar", newMembers: 380 },
    { month: "Apr", newMembers: 410 },
    { month: "May", newMembers: 450 },
    { month: "Jun", newMembers: 487 },
  ];

  const planChanges = [
    { member: "James Whitfield", from: "Atelier", to: "Maison", type: "switch", date: "Feb 16, 2026" },
    { member: "Amara Okafor", from: "Connoisseur", to: "Atelier", type: "switch", date: "Feb 16, 2026" },
    { member: "Carlos Mendez", from: "Maison", to: "Atelier", type: "switch", date: "Feb 15, 2026" },
    { member: "Nina Petrov", from: "Atelier", to: "Maison", type: "switch", date: "Feb 15, 2026" },
    { member: "David Kim", from: "Atelier", to: "Connoisseur", type: "switch", date: "Feb 14, 2026" },
  ];

  const churnAlerts = [
    { member: "Rachel Green", plan: "Maison", lastActivity: "45 days ago", risk: "high" },
    { member: "Thomas Blake", plan: "Atelier", lastActivity: "30 days ago", risk: "medium" },
    { member: "Sarah Mitchell", plan: "Atelier", lastActivity: "28 days ago", risk: "medium" },
  ];

  const benefitRedemptionByPlan = [
    { plan: "Connoisseur", rate: 34, benefits: 2 },
    { plan: "Atelier", rate: 62, benefits: 5 },
    { plan: "Maison", rate: 78, benefits: 8 },
    { plan: "Haute", rate: 91, benefits: 12 },
  ];

  const popularProducts = [
    { name: "Midnight Noir Eau de Parfum", purchases: 847, avgSpend: 189 },
    { name: "Silk Cashmere Blend Scarf", purchases: 623, avgSpend: 245 },
    { name: "Artisan Leather Tote", purchases: 512, avgSpend: 420 },
    { name: "Rose Gold Accent Watch", purchases: 389, avgSpend: 650 },
    { name: "Botanical Skincare Set", purchases: 756, avgSpend: 128 },
  ];

  const activityHeatmap = [
    [3, 5, 2, 7, 4, 6, 8],
    [2, 4, 6, 3, 5, 7, 9],
    [1, 3, 5, 8, 6, 4, 7],
    [4, 6, 8, 2, 7, 5, 3],
  ];

  const monthlyRevenueTrend = [
    { month: "Jan", revenue: 28400 },
    { month: "Feb", revenue: 29800 },
    { month: "Mar", revenue: 30500 },
    { month: "Apr", revenue: 31900 },
    { month: "May", revenue: 33200 },
    { month: "Jun", revenue: 34580 },
  ];

  const revenueByPlan = [
    { plan: "Connoisseur", revenue: 0, members: 1245, label: "Free" },
    { plan: "Atelier", revenue: 25868, members: 892, label: "$29/mo" },
    { plan: "Maison", revenue: 8871, members: 534, label: "$199/yr" },
    { plan: "Haute", revenue: 0, members: 176, label: "Invite Only" },
  ];

  const getPlanBadgeColor = (plan: string) => {
    switch (plan) {
      case "Connoisseur": return "bg-gray-100 text-gray-700";
      case "Atelier": return "bg-blue-100 text-blue-700";
      case "Maison": return "bg-purple-100 text-purple-700";
      case "Haute": return "bg-amber-100 text-amber-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "signup": return <UserPlus className="w-4 h-4" />;
      case "switch": return <Repeat className="w-4 h-4" />;
      case "redemption": return <Gift className="w-4 h-4" />;
      case "renewal": return <RefreshCw className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "signup": return "bg-green-100 text-green-600";
      case "switch": return "bg-purple-100 text-purple-600";
      case "redemption": return "bg-blue-100 text-blue-600";
      case "renewal": return "bg-amber-100 text-amber-600";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  const maxGrowth = Math.max(...monthlyGrowth.map(d => d.members));
  const maxNewMembers = Math.max(...newMembersMonthly.map(d => d.newMembers));
  const maxRevenue = Math.max(...monthlyRevenueTrend.map(d => d.revenue));

  return (
    <div className="axentraos-page-container">
      <HeadingSection
      heading="Memberships"
      subheading="Manage your membership program and track member engagement."
      props={children}
      > 
        <><div className="flex items-center gap-3">
          <Link to="/customer-facing-membership">
            <Button variant="outline">
              <ExternalLink className="h-4 w-4 mr-2" />
              View Customer Page
            </Button>
          </Link>
          <Link to="/setup">
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Program Settings
            </Button>
          </Link>
        </div></>
      </HeadingSection>


      {/* <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Crown className="h-6 w-6 text-amber-500" />
            Memberships
          </h1>
          <p className="text-gray-600 mt-1">Manage your membership program and track member engagement</p>
        </div>
      </div> */}


      <main className="axentraos-main-container">
        {!programConfigured && (
          <Card className="bg-gradient-to-r from-indigo-500 to-purple-600 border-0 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
                    <Sparkles className="h-5 w-5" />
                    Set Up Your Membership Program
                  </h2>
                  <p className="text-indigo-100 mb-4 max-w-2xl">
                    Create exclusive plans, configure benefits, and launch your membership program to boost customer retention and lifetime value.
                  </p>
                  <div className="flex items-center gap-4">
                    <Link to="/memberships/setup">
                      <Button className="bg-white text-indigo-600 hover:bg-indigo-50">
                        Start Setup
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                    <span className="text-indigo-200 text-sm">
                      <Star className="h-4 w-4 inline mr-1" />
                      Brands with membership programs see 3x higher retention rates
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Members</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{metrics.totalMembers.toLocaleString()}</p>
                  <div className="flex items-center mt-1 text-sm text-green-600">
                    <ArrowUp className="h-3 w-3 mr-1" />
                    +12.3% from last month
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Monthly Revenue</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">${metrics.monthlyRevenue.toLocaleString()}</p>
                  <div className="flex items-center mt-1 text-sm text-green-600">
                    <ArrowUp className="h-3 w-3 mr-1" />
                    +8.7% from last month
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Active Rate</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{metrics.activeRate}%</p>
                  <div className="flex items-center mt-1 text-sm text-green-600">
                    <ArrowUp className="h-3 w-3 mr-1" />
                    +2.1% from last month
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Avg. Lifetime Value</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">${metrics.avgLifetimeValue}</p>
                  <div className="flex items-center mt-1 text-sm text-green-600">
                    <ArrowUp className="h-3 w-3 mr-1" />
                    +15.4% from last month
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                  <Award className="h-6 w-6 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => showToast("Add New Member", "Member creation form coming soon", "info")}>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <UserPlus className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Add New Member</p>
                <p className="text-sm text-gray-500">Manually add a member</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => showToast("Create Promotion", "Promotion builder coming soon", "info")}>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <Gift className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Create Promotion</p>
                <p className="text-sm text-gray-500">Launch a new offer</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => showToast("Export Report", "Report generation coming soon", "info")}>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Export Report</p>
                <p className="text-sm text-gray-500">Download analytics data</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="growth">Growth</TabsTrigger>
            <TabsTrigger value="engagement">Engagement</TabsTrigger>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-blue-600" />
                      Member Growth
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-end gap-3 h-48">
                      {monthlyGrowth.map((item) => (
                        <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
                          <span className="text-xs font-medium text-gray-700">{item.members.toLocaleString()}</span>
                          <div className="w-full relative" style={{ height: `${(item.members / maxGrowth) * 140}px` }}>
                            <div className="absolute inset-0 bg-gradient-to-t from-blue-500 to-blue-300 rounded-t-md" />
                          </div>
                          <span className="text-xs text-gray-500">{item.month}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-green-600" />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {recentActivity.map((item) => (
                        <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getActivityColor(item.type)}`}>
                            {getActivityIcon(item.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-gray-900 text-sm">{item.member}</span>
                              <Badge className={`${getPlanBadgeColor(item.plan)} text-xs`}>{item.plan}</Badge>
                            </div>
                            <p className="text-sm text-gray-500 truncate">{item.action}</p>
                          </div>
                          <span className="text-xs text-gray-400 whitespace-nowrap flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {item.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Crown className="h-5 w-5 text-amber-500" />
                      Plan Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {planDistribution.map((plan) => (
                        <div key={plan.name} className="space-y-1.5">
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-gray-900">{plan.name}</span>
                              <span className="text-gray-400 text-xs">({plan.label})</span>
                            </div>
                            <span className="text-gray-600">{plan.members.toLocaleString()} ({plan.percentage}%)</span>
                          </div>
                          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className={`h-full ${plan.color} rounded-full transition-all`} style={{ width: `${plan.percentage}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-purple-600" />
                      Top Benefits Used
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {topBenefits.map((benefit, idx) => (
                        <div key={benefit.name} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 text-xs font-bold flex items-center justify-center">{idx + 1}</span>
                            <span className="text-sm font-medium text-gray-700">{benefit.name}</span>
                          </div>
                          <span className="text-sm font-semibold text-gray-900">{benefit.usage.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="growth" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Monthly New Members
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-3 h-48">
                  {newMembersMonthly.map((item) => (
                    <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs font-medium text-gray-700">{item.newMembers}</span>
                      <div className="w-full relative" style={{ height: `${(item.newMembers / maxNewMembers) * 140}px` }}>
                        <div className="absolute inset-0 bg-gradient-to-t from-green-500 to-green-300 rounded-t-md" />
                      </div>
                      <span className="text-xs text-gray-500">{item.month}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Repeat className="h-5 w-5 text-purple-600" />
                  Plan Changes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-left text-gray-500">
                        <th className="pb-3 font-medium">Member</th>
                        <th className="pb-3 font-medium">From</th>
                        <th className="pb-3 font-medium">To</th>
                        <th className="pb-3 font-medium">Type</th>
                        <th className="pb-3 font-medium">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {planChanges.map((change, idx) => (
                        <tr key={idx} className="border-b last:border-0 hover:bg-gray-50">
                          <td className="py-3 font-medium text-gray-900">{change.member}</td>
                          <td className="py-3"><Badge className={getPlanBadgeColor(change.from)}>{change.from}</Badge></td>
                          <td className="py-3"><Badge className={getPlanBadgeColor(change.to)}>{change.to}</Badge></td>
                          <td className="py-3">
                            <Badge className="bg-blue-100 text-blue-700">
                              <Repeat className="w-3 h-3 mr-1" />
                              {change.type}
                            </Badge>
                          </td>
                          <td className="py-3 text-gray-500">{change.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <Card className="border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-700">
                  <AlertTriangle className="h-5 w-5" />
                  Churn Prevention Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {churnAlerts.map((alert, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-amber-50 border border-amber-100">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${alert.risk === "high" ? "bg-red-500" : "bg-amber-500"}`} />
                        <div>
                          <p className="font-medium text-gray-900">{alert.member}</p>
                          <p className="text-xs text-gray-500">Last activity: {alert.lastActivity}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getPlanBadgeColor(alert.plan)}>{alert.plan}</Badge>
                        <Badge className={alert.risk === "high" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}>
                          {alert.risk} risk
                        </Badge>
                        <Button size="sm" variant="outline" className="text-xs">
                          Re-engage
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="engagement" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="h-5 w-5 text-blue-600" />
                  Benefit Redemption Rates by Plan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {benefitRedemptionByPlan.map((item) => (
                    <div key={item.plan} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <Badge className={getPlanBadgeColor(item.plan)}>{item.plan}</Badge>
                          <span className="text-gray-500">{item.benefits} benefits available</span>
                        </div>
                        <span className="font-semibold text-gray-900">{item.rate}%</span>
                      </div>
                      <Progress value={item.rate} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-green-600" />
                  Most Popular Products Among Members
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {popularProducts.map((product, idx) => (
                    <div key={product.name} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-green-100 text-green-600 text-xs font-bold flex items-center justify-center">{idx + 1}</span>
                        <span className="font-medium text-gray-900 text-sm">{product.name}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-500">{product.purchases.toLocaleString()} purchases</span>
                        <span className="font-semibold text-gray-900">Avg. ${product.avgSpend}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-purple-600" />
                  Member Activity Heatmap
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-1">
                  <div className="flex items-center gap-1 mb-2">
                    <span className="w-16 text-xs text-gray-500"></span>
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                      <span key={day} className="flex-1 text-xs text-gray-500 text-center">{day}</span>
                    ))}
                  </div>
                  {activityHeatmap.map((week, weekIdx) => (
                    <div key={weekIdx} className="flex items-center gap-1">
                      <span className="w-16 text-xs text-gray-500">Week {weekIdx + 1}</span>
                      {week.map((val, dayIdx) => {
                        const intensity = val / 9;
                        return (
                          <div
                            key={dayIdx}
                            className="flex-1 h-8 rounded"
                            style={{
                              backgroundColor: `rgba(147, 51, 234, ${0.1 + intensity * 0.7})`,
                            }}
                            title={`${val * 100} activities`}
                          />
                        );
                      })}
                    </div>
                  ))}
                  <div className="flex items-center gap-2 mt-3 justify-end">
                    <span className="text-xs text-gray-500">Less</span>
                    {[0.15, 0.3, 0.5, 0.7, 0.85].map((opacity, idx) => (
                      <div key={idx} className="w-4 h-4 rounded" style={{ backgroundColor: `rgba(147, 51, 234, ${opacity})` }} />
                    ))}
                    <span className="text-xs text-gray-500">More</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="revenue" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-600" />
                  Monthly Membership Revenue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-3 h-48">
                  {monthlyRevenueTrend.map((item) => (
                    <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs font-medium text-gray-700">${(item.revenue / 1000).toFixed(1)}k</span>
                      <div className="w-full relative" style={{ height: `${(item.revenue / maxRevenue) * 140}px` }}>
                        <div className="absolute inset-0 bg-gradient-to-t from-emerald-500 to-emerald-300 rounded-t-md" />
                      </div>
                      <span className="text-xs text-gray-500">{item.month}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-5 w-5 text-amber-500" />
                    Revenue by Plan
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {revenueByPlan.map((item) => (
                      <div key={item.plan} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                        <div>
                          <div className="flex items-center gap-2">
                            <Badge className={getPlanBadgeColor(item.plan)}>{item.plan}</Badge>
                            <span className="text-xs text-gray-500">{item.label}</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">{item.members.toLocaleString()} members</p>
                        </div>
                        <span className="text-lg font-bold text-gray-900">
                          {item.revenue > 0 ? `$${item.revenue.toLocaleString()}` : "—"}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Average Revenue Per Member</p>
                      <p className="text-4xl font-bold text-gray-900 mt-2">$12.14</p>
                      <p className="text-sm text-green-600 mt-1 flex items-center justify-center gap-1">
                        <ArrowUp className="h-3 w-3" />
                        +4.2% from last month
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
                  <CardContent className="p-6">
                    <div className="text-center">
                      <p className="text-sm text-indigo-600 font-medium">Projected Annual Revenue</p>
                      <p className="text-4xl font-bold text-indigo-900 mt-2">$414,960</p>
                      <p className="text-sm text-indigo-600 mt-1">Based on current growth trajectory</p>
                      <div className="flex items-center justify-center gap-1 mt-2 text-green-600 text-sm">
                        <TrendingUp className="h-3 w-3" />
                        +22% YoY growth
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}