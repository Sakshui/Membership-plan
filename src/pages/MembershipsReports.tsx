import { useState } from "react";
// import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@src/components/ui/card";
import { Button } from "@src/components/ui/button";
import { Badge } from "@src/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@src/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@src/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@src/components/ui/table";
import { useToast } from "@src/context/ToastContext";
import HeadingSection from "@src/components/layouts/HeadingSection";
import {
    DollarSign,
    Award,
    Heart,
    TrendingDown,
    TrendingUp,
    ArrowUp,
    Gift,
    Download,
    Users,
    UserPlus,
    Calendar,
    Target,
    AlertTriangle,
    Mail,
    Lightbulb,
    ArrowRight,
    Star,
    Clock,
    ShoppingCart,
    Sparkles,
} from "lucide-react";

interface MembershipsReportsProps {
    children?: React.ReactElement | React.ReactElement[]; // typed as element(s)
}

export default function MembershipsReports({ children }: MembershipsReportsProps) {
    const [dateRange, setDateRange] = useState("30d");
    const [activeTab, setActiveTab] = useState("revenue");
    const { showToast } = useToast();

    const kpis = [
        { label: "Total Revenue", value: "$478,920", change: "+18.3%", changeLabel: "YoY", icon: DollarSign, positive: true },
        { label: "Member Lifetime Value", value: "$487", change: "+15.4%", changeLabel: "", icon: Award, positive: true },
        { label: "Retention Rate", value: "91.2%", change: "+3.1%", changeLabel: "", icon: Heart, positive: true },
        { label: "Churn Rate", value: "4.2%", change: "-1.8%", changeLabel: "", icon: TrendingDown, positive: true },
        { label: "Upgrade Rate", value: "12.8%", change: "+2.4%", changeLabel: "", icon: ArrowUp, positive: true },
        { label: "Benefit Utilization", value: "73.5%", change: "+5.2%", changeLabel: "", icon: Gift, positive: true },
    ];

    const monthlyRevenue = [
        { month: "Jan", value: 32000, label: "$32K" },
        { month: "Feb", value: 34000, label: "$34K" },
        { month: "Mar", value: 36000, label: "$36K" },
        { month: "Apr", value: 35000, label: "$35K" },
        { month: "May", value: 38000, label: "$38K" },
        { month: "Jun", value: 39000, label: "$39K" },
        { month: "Jul", value: 41000, label: "$41K" },
        { month: "Aug", value: 40000, label: "$40K" },
        { month: "Sep", value: 42000, label: "$42K" },
        { month: "Oct", value: 44000, label: "$44K" },
        { month: "Nov", value: 43000, label: "$43K" },
        { month: "Dec", value: 45000, label: "$45K" },
    ];

    const planRevenue = [
        { plan: "Atelier", revenue: 310416, percentage: 64.8, color: "bg-violet-600" },
        { plan: "Maison", revenue: 106266, percentage: 22.2, color: "bg-blue-500" },
        { plan: "Haute", revenue: 62238, percentage: 13.0, color: "bg-amber-500" },
    ];

    const newMembersMonthly = [
        { month: "Jan", value: 48 }, { month: "Feb", value: 52 }, { month: "Mar", value: 61 },
        { month: "Apr", value: 55 }, { month: "May", value: 68 }, { month: "Jun", value: 72 },
        { month: "Jul", value: 78 }, { month: "Aug", value: 74 }, { month: "Sep", value: 82 },
        { month: "Oct", value: 89 }, { month: "Nov", value: 85 }, { month: "Dec", value: 94 },
    ];

    const acquisitionChannels = [
        { channel: "Organic", percentage: 42, color: "bg-green-500" },
        { channel: "Referral", percentage: 28, color: "bg-blue-500" },
        { channel: "Social Media", percentage: 18, color: "bg-purple-500" },
        { channel: "Email Campaign", percentage: 8, color: "bg-orange-500" },
        { channel: "Other", percentage: 4, color: "bg-gray-400" },
    ];

    const ageGroups = [
        { group: "18-24", percentage: 12 },
        { group: "25-34", percentage: 34 },
        { group: "35-44", percentage: 28 },
        { group: "45-54", percentage: 16 },
        { group: "55+", percentage: 10 },
    ];

    const locationDistribution = [
        { location: "North America", percentage: 45 },
        { location: "Europe", percentage: 28 },
        { location: "Asia Pacific", percentage: 18 },
        { location: "Other", percentage: 9 },
    ];

    const cohortData = [
        { cohort: "Jan", months: [100, 92, 88, 85, 82, 80, 78, 76, 75, 74, 73, 72] },
        { cohort: "Feb", months: [100, 91, 87, 84, 81, 79, 77, 75, 74, 73, 72, null] },
        { cohort: "Mar", months: [100, 93, 89, 86, 83, 81, 79, 77, 76, 75, null, null] },
        { cohort: "Apr", months: [100, 90, 86, 83, 80, 78, 76, 74, 73, null, null, null] },
        { cohort: "May", months: [100, 94, 90, 87, 84, 82, 80, 78, null, null, null, null] },
        { cohort: "Jun", months: [100, 92, 88, 85, 82, 80, 78, null, null, null, null, null] },
    ];

    const churnReasons = [
        { reason: "Price Too High", percentage: 31, color: "bg-red-500" },
        { reason: "Not Using Benefits", percentage: 27, color: "bg-orange-500" },
        { reason: "Found Alternative", percentage: 18, color: "bg-yellow-500" },
        { reason: "No Longer Interested", percentage: 14, color: "bg-blue-500" },
        { reason: "Other", percentage: 10, color: "bg-gray-400" },
    ];

    const atRiskMembers = [
        { name: "Sarah Mitchell", email: "sarah.m@example.com", plan: "Atelier", riskScore: 92, lastActive: "45 days ago", reason: "No benefit usage" },
        { name: "James Chen", email: "james.c@example.com", plan: "Maison", riskScore: 87, lastActive: "38 days ago", reason: "Declined renewal" },
        { name: "Emily Rodriguez", email: "emily.r@example.com", plan: "Atelier", riskScore: 84, lastActive: "32 days ago", reason: "Support complaint" },
        { name: "Michael Park", email: "michael.p@example.com", plan: "Haute", riskScore: 79, lastActive: "28 days ago", reason: "Plan change request" },
        { name: "Lisa Thompson", email: "lisa.t@example.com", plan: "Atelier", riskScore: 75, lastActive: "25 days ago", reason: "Payment failed" },
    ];

    const benefitsUsage = [
        { benefit: "Free Shipping", utilization: 89 },
        { benefit: "Exclusive Discounts", utilization: 78 },
        { benefit: "Free Decant Samples", utilization: 72 },
        { benefit: "Loyalty Points Multiplier", utilization: 68 },
        { benefit: "Early Access", utilization: 54 },
        { benefit: "Birthday Rewards", utilization: 45 },
        { benefit: "Priority Support", utilization: 38 },
        { benefit: "Member-Only Products", utilization: 32 },
        { benefit: "Virtual Masterclasses", utilization: 24 },
        { benefit: "Private Events", utilization: 18 },
    ];

    const benefitCostRevenue = [
        { benefit: "Free Shipping", cost: "$12,400", revenueImpact: "$89,200", roi: "619%" },
        { benefit: "Exclusive Discounts", cost: "$34,800", revenueImpact: "$142,600", roi: "310%" },
        { benefit: "Free Decant Samples", cost: "$8,200", revenueImpact: "$45,800", roi: "458%" },
        { benefit: "Early Access", cost: "$2,100", revenueImpact: "$67,400", roi: "3,110%" },
        { benefit: "Birthday Rewards", cost: "$6,800", revenueImpact: "$28,400", roi: "318%" },
    ];

    const planMovements = [
        { from: "Connoisseur", to: "Atelier", count: 234, type: "switch" as const },
        { from: "Atelier", to: "Maison", count: 89, type: "switch" as const },
        { from: "Maison", to: "Haute", count: 12, type: "switch" as const },
        { from: "Atelier", to: "Connoisseur", count: 45, type: "switch" as const },
    ];

    const planPerformance = [
        { plan: "Connoisseur", members: 1248, revenue: "$124,800", retention: "85.4%", arpm: "$100", satisfaction: 4.1 },
        { plan: "Atelier", members: 842, revenue: "$310,416", retention: "91.2%", arpm: "$369", satisfaction: 4.5 },
        { plan: "Maison", members: 234, revenue: "$106,266", retention: "94.8%", arpm: "$454", satisfaction: 4.7 },
        { plan: "Haute", members: 48, revenue: "$62,238", retention: "97.9%", arpm: "$1,297", satisfaction: 4.9 },
    ];

    const switchTriggers = [
        { trigger: "Purchase Milestone ($500+)", percentage: 38, icon: ShoppingCart },
        { trigger: "Benefit Usage (>80%)", percentage: 28, icon: Gift },
        { trigger: "Time as Member (12+ months)", percentage: 22, icon: Clock },
        { trigger: "Referral Activity (3+ referrals)", percentage: 12, icon: Users },
    ];

    const maxRevenue = Math.max(...monthlyRevenue.map(m => m.value));
    const maxNewMembers = Math.max(...newMembersMonthly.map(m => m.value));

    const handleExport = () => {
        showToast("Report Exported", "Your membership report has been exported successfully.", "success")
    };

    return (
        <>
            <div className="axentraos-page-container">
                <HeadingSection
                    heading="Reports & Analytics"
                    subheading="Comprehensive insights into your membership program performance"
                    props={children}
                >
                    <>
                        <div className="flex items-center gap-3">
                            <Select value={dateRange} onValueChange={setDateRange}>
                                <SelectTrigger className="w-44">
                                    <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="7d">Last 7 days</SelectItem>
                                    <SelectItem value="30d">Last 30 days</SelectItem>
                                    <SelectItem value="90d">Last 90 days</SelectItem>
                                    <SelectItem value="12m">Last 12 months</SelectItem>
                                    <SelectItem value="all">All Time</SelectItem>
                                </SelectContent>
                            </Select>
                            <Button onClick={handleExport}>
                                <Download className="h-4 w-4 mr-2" />
                                Export Report
                            </Button>
                        </div>
                    </>
                </HeadingSection>

                {/* <div className="flex items-center text-sm text-gray-500 mb-2">
                    <Link to="/memberships/setup" className="hover:text-gray-700">Memberships</Link>
                    <ChevronRight className="h-4 w-4 mx-1" />
                    <span className="text-gray-900 font-medium">Reports</span>
                </div>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <BarChart3 className="h-6 w-6 text-violet-600" />
                            <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
                        </div>
                        <p className="text-gray-500 mt-1">Comprehensive insights into your membership program performance</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Select value={dateRange} onValueChange={setDateRange}>
                            <SelectTrigger className="w-44">
                                <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="7d">Last 7 days</SelectItem>
                                <SelectItem value="30d">Last 30 days</SelectItem>
                                <SelectItem value="90d">Last 90 days</SelectItem>
                                <SelectItem value="12m">Last 12 months</SelectItem>
                                <SelectItem value="all">All Time</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button onClick={handleExport}>
                            <Download className="h-4 w-4 mr-2" />
                            Export Report
                        </Button>
                    </div>
                </div> */}

                <main className="axentraos-main-container">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                        {kpis.map((kpi) => (
                            <Card key={kpi.label}>
                                <CardContent className="pt-5 pb-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{kpi.label}</p>
                                        <kpi.icon className="h-4 w-4 text-gray-400" />
                                    </div>
                                    <p className="text-xl font-bold text-gray-900">{kpi.value}</p>
                                    <div className="flex items-center mt-1">
                                        <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                                        <span className="text-xs text-green-600 font-medium">{kpi.change}{kpi.changeLabel ? ` ${kpi.changeLabel}` : ""}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <Tabs value={activeTab} onValueChange={setActiveTab}>
                        <TabsList className="grid w-full grid-cols-5">
                            <TabsTrigger value="revenue">Revenue</TabsTrigger>
                            <TabsTrigger value="members">Members</TabsTrigger>
                            <TabsTrigger value="retention">Retention</TabsTrigger>
                            <TabsTrigger value="benefits">Benefits</TabsTrigger>
                            <TabsTrigger value="tiers">Plans</TabsTrigger>
                        </TabsList>

                        <TabsContent value="revenue" className="space-y-6 mt-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Monthly Revenue Trend</CardTitle>
                                    <CardDescription>Revenue performance over the past 12 months</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-end gap-2 h-64">
                                        {monthlyRevenue.map((m) => (
                                            <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                                                <span className="text-xs text-gray-500 font-medium">{m.label}</span>
                                                <div className="w-full bg-gray-100 rounded-t relative" style={{ height: "200px" }}>
                                                    <div
                                                        className="absolute bottom-0 w-full bg-violet-500 rounded-t hover:bg-violet-600 transition-colors"
                                                        style={{ height: `${(m.value / maxRevenue) * 100}%` }}
                                                    />
                                                </div>
                                                <span className="text-xs text-gray-500">{m.month}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Revenue Breakdown by Plan</CardTitle>
                                        <CardDescription>Distribution of revenue across membership plans</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        {planRevenue.map((t) => (
                                            <div key={t.plan} className="space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <span className="font-medium text-sm">{t.plan}</span>
                                                    <span className="text-sm text-gray-600">${t.revenue.toLocaleString()} ({t.percentage}%)</span>
                                                </div>
                                                <div className="w-full bg-gray-100 rounded-full h-3">
                                                    <div className={`${t.color} h-3 rounded-full`} style={{ width: `${t.percentage}%` }} />
                                                </div>
                                            </div>
                                        ))}
                                        <div className="mt-4 pt-4 border-t">
                                            <div className="flex items-center justify-between">
                                                <span className="font-semibold">Total</span>
                                                <span className="font-semibold">$478,920</span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                <div className="space-y-6">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <DollarSign className="h-5 w-5 text-green-600" />
                                                Average Revenue Per Member
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-3xl font-bold text-gray-900">$202</p>
                                            <p className="text-sm text-gray-500 mt-1">Per active member per year</p>
                                            <div className="flex items-center mt-2">
                                                <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                                                <span className="text-sm text-green-600">+12.8% vs last year</span>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <Sparkles className="h-5 w-5 text-violet-600" />
                                                Revenue Forecast
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-3xl font-bold text-gray-900">$138,400</p>
                                            <p className="text-sm text-gray-500 mt-1">Projected next quarter</p>
                                            <div className="flex items-center mt-2">
                                                <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                                                <span className="text-sm text-green-600">+8.2% projected growth</span>
                                            </div>
                                            <p className="text-xs text-gray-400 mt-2">Based on current trends and seasonal patterns</p>
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>
                        </TabsContent>

                        <TabsContent value="members" className="space-y-6 mt-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>New Members Over Time</CardTitle>
                                    <CardDescription>Monthly new member acquisition trend</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-end gap-2 h-64">
                                        {newMembersMonthly.map((m) => (
                                            <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                                                <span className="text-xs text-gray-500 font-medium">{m.value}</span>
                                                <div className="w-full bg-gray-100 rounded-t relative" style={{ height: "200px" }}>
                                                    <div
                                                        className="absolute bottom-0 w-full bg-blue-500 rounded-t hover:bg-blue-600 transition-colors"
                                                        style={{ height: `${(m.value / maxNewMembers) * 100}%` }}
                                                    />
                                                </div>
                                                <span className="text-xs text-gray-500">{m.month}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2 py-6">
                                            <Target className="h-5 w-5 text-blue-600" />
                                            Member Acquisition Channels
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4 px-6">
                                        {acquisitionChannels.map((ch) => (
                                            <div key={ch.channel} className="space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm font-medium">{ch.channel}</span>
                                                    <span className="text-sm text-gray-600">{ch.percentage}%</span>
                                                </div>
                                                <div className="w-full bg-gray-100 rounded-full h-2.5">
                                                    <div className={`${ch.color} h-2.5 rounded-full`} style={{ width: `${ch.percentage}%` }} />
                                                </div>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>

                                <div className="space-y-6">
                                    <Card>
                                        <CardHeader className="py-2">
                                            <CardTitle>Member Demographics</CardTitle>
                                            <CardDescription>Age group distribution</CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-3 px-6">
                                            {ageGroups.map((ag) => (
                                                <div key={ag.group} className="flex items-center justify-between">
                                                    <span className="text-sm font-medium w-16">{ag.group}</span>
                                                    <div className="flex-1 mx-3 bg-gray-100 rounded-full h-2">
                                                        <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${ag.percentage}%` }} />
                                                    </div>
                                                    <span className="text-sm text-gray-600 w-10 text-right">{ag.percentage}%</span>
                                                </div>
                                            ))}
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader>
                                            <CardDescription className="py-4">Location distribution</CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-3 px-6">
                                            {locationDistribution.map((loc) => (
                                                <div key={loc.location} className="flex items-center justify-between">
                                                    <span className="text-sm font-medium">{loc.location}</span>
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-24 bg-gray-100 rounded-full h-2">
                                                            <div className="bg-teal-500 h-2 rounded-full" style={{ width: `${loc.percentage}%` }} />
                                                        </div>
                                                        <span className="text-sm text-gray-600 w-10 text-right">{loc.percentage}%</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <Card>
                                    <CardContent className="px-6 pt-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-sm text-gray-500">Monthly Growth Rate</p>
                                            <UserPlus className="h-4 w-4 text-gray-400" />
                                        </div>
                                        <p className="text-2xl font-bold">7.2%</p>
                                        <div className="flex items-center mt-1">
                                            <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                                            <span className="text-xs text-green-600">+1.4% vs last month</span>
                                        </div>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardContent className="px-6 pt-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-sm text-gray-500">Total Active Members</p>
                                            <Users className="h-4 w-4 text-gray-400" />
                                        </div>
                                        <p className="text-2xl font-bold">2,372</p>
                                        <div className="flex items-center mt-1">
                                            <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                                            <span className="text-xs text-green-600">+158 this quarter</span>
                                        </div>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardContent className="px-6 pt-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-sm text-gray-500">Avg. Acquisition Cost</p>
                                            <DollarSign className="h-4 w-4 text-gray-400" />
                                        </div>
                                        <p className="text-2xl font-bold">$24.80</p>
                                        <div className="flex items-center mt-1">
                                            <TrendingDown className="h-3 w-3 text-green-600 mr-1" />
                                            <span className="text-xs text-green-600">-8.3% vs last quarter</span>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </TabsContent>

                        <TabsContent value="retention" className="space-y-6 mt-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Retention Cohort Analysis</CardTitle>
                                    <CardDescription>Monthly retention rates by signup cohort</CardDescription>
                                </CardHeader>
                                <CardContent className="px-6">
                                    <div className="overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead className="font-semibold">Cohort</TableHead>
                                                    {Array.from({ length: 12 }, (_, i) => (
                                                        <TableHead key={i} className="text-center text-xs">M{i + 1}</TableHead>
                                                    ))}
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {cohortData.map((row) => (
                                                    <TableRow key={row.cohort}>
                                                        <TableCell className="font-medium">{row.cohort}</TableCell>
                                                        {row.months.map((val, i) => (
                                                            <TableCell key={i} className="text-center text-xs">
                                                                {val !== null ? (
                                                                    <span
                                                                        className={`inline-block px-1.5 py-0.5 rounded text-xs font-medium ${val >= 90 ? "bg-green-100 text-green-700" :
                                                                            val >= 80 ? "bg-blue-100 text-blue-700" :
                                                                                val >= 70 ? "bg-yellow-100 text-yellow-700" :
                                                                                    "bg-red-100 text-red-700"
                                                                            }`}
                                                                    >
                                                                        {val}%
                                                                    </span>
                                                                ) : (
                                                                    <span className="text-gray-300">—</span>
                                                                )}
                                                            </TableCell>
                                                        ))}
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Churn Reasons</CardTitle>
                                        <CardDescription>Why members are leaving</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4 px-6">
                                        {churnReasons.map((r) => (
                                            <div key={r.reason} className="space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm font-medium">{r.reason}</span>
                                                    <span className="text-sm text-gray-600">{r.percentage}%</span>
                                                </div>
                                                <div className="w-full bg-gray-100 rounded-full h-2.5">
                                                    <div className={`${r.color} h-2.5 rounded-full`} style={{ width: `${r.percentage * 3}%` }} />
                                                </div>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <AlertTriangle className="h-5 w-5 text-amber-500" />
                                            At-Risk Members
                                        </CardTitle>
                                        <CardDescription>Members with highest churn probability</CardDescription>
                                    </CardHeader>
                                    <CardContent className="px-6">
                                        <div className="space-y-3">
                                            {atRiskMembers.map((member) => (
                                                <div key={member.email} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                                                    <div>
                                                        <p className="font-medium text-sm">{member.name}</p>
                                                        <p className="text-xs text-gray-500">{member.plan} · {member.lastActive}</p>
                                                        <p className="text-xs text-red-500 mt-0.5">{member.reason}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <Badge variant={member.riskScore >= 85 ? "destructive" : "secondary"}>
                                                            Risk: {member.riskScore}%
                                                        </Badge>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Lightbulb className="h-5 w-5 text-amber-500" />
                                        Win-Back Campaign Suggestions
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="px-6">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div className="p-4 bg-violet-50 rounded-lg border border-violet-100">
                                            <div className="flex items-center gap-2 mb-2">
                                                <Mail className="h-4 w-4 text-violet-600" />
                                                <p className="font-semibold text-sm text-violet-800">Re-engagement Email</p>
                                            </div>
                                            <p className="text-xs text-gray-600">Send personalized emails highlighting missed benefits and exclusive comeback offers to inactive members.</p>
                                            <p className="text-xs text-violet-600 font-medium mt-2">Est. recovery: 15-20%</p>
                                        </div>
                                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                                            <div className="flex items-center gap-2 mb-2">
                                                <Gift className="h-4 w-4 text-blue-600" />
                                                <p className="font-semibold text-sm text-blue-800">Exclusive Incentive</p>
                                            </div>
                                            <p className="text-xs text-gray-600">Offer a limited-time discount or bonus benefit package to members who cancelled in the last 90 days.</p>
                                            <p className="text-xs text-blue-600 font-medium mt-2">Est. recovery: 22-28%</p>
                                        </div>
                                        <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                                            <div className="flex items-center gap-2 mb-2">
                                                <Star className="h-4 w-4 text-green-600" />
                                                <p className="font-semibold text-sm text-green-800">Plan Switch Offer</p>
                                            </div>
                                            <p className="text-xs text-gray-600">Offer at-risk members a temporary plan switch to showcase premium benefits they could be enjoying.</p>
                                            <p className="text-xs text-green-600 font-medium mt-2">Est. recovery: 18-24%</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="benefits" className="space-y-6 mt-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Top 10 Benefits by Usage</CardTitle>
                                    <CardDescription>Member utilization rates for each benefit</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-3 px-6">
                                    {benefitsUsage.map((b, idx) => (
                                        <div key={b.benefit} className="flex items-center gap-4">
                                            <span className="text-sm text-gray-400 w-5 text-right">{idx + 1}.</span>
                                            <span className="text-sm font-medium w-48">{b.benefit}</span>
                                            <div className="flex-1 bg-gray-100 rounded-full h-3">
                                                <div
                                                    className={`h-3 rounded-full ${b.utilization >= 70 ? "bg-green-500" :
                                                        b.utilization >= 40 ? "bg-blue-500" :
                                                            "bg-amber-500"
                                                        }`}
                                                    style={{ width: `${b.utilization}%` }}
                                                />
                                            </div>
                                            <span className="text-sm font-semibold w-12 text-right">{b.utilization}%</span>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Benefit Cost vs Revenue Impact</CardTitle>
                                        <CardDescription>ROI analysis of top benefits</CardDescription>
                                    </CardHeader>
                                    <CardContent className="px-6">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Benefit</TableHead>
                                                    <TableHead className="text-right">Cost</TableHead>
                                                    <TableHead className="text-right">Revenue Impact</TableHead>
                                                    <TableHead className="text-right">ROI</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {benefitCostRevenue.map((b) => (
                                                    <TableRow key={b.benefit}>
                                                        <TableCell className="font-medium text-sm">{b.benefit}</TableCell>
                                                        <TableCell className="text-right text-sm text-red-600">{b.cost}</TableCell>
                                                        <TableCell className="text-right text-sm text-green-600">{b.revenueImpact}</TableCell>
                                                        <TableCell className="text-right">
                                                            <Badge variant="outline" className="text-green-700">{b.roi}</Badge>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Sparkles className="h-5 w-5 text-violet-600" />
                                            Most Requested New Benefits
                                        </CardTitle>
                                        <CardDescription>Based on member surveys and feedback</CardDescription>
                                    </CardHeader>
                                    <CardContent className="px-6">
                                        <div className="space-y-3">
                                            {[
                                                { name: "Exclusive Fragrance Previews", votes: 847, trend: "+42%" },
                                                { name: "Complimentary Gift Wrapping", votes: 623, trend: "+28%" },
                                                { name: "Extended Return Window", votes: 518, trend: "+35%" },
                                                { name: "Quarterly Fragrance Box", votes: 492, trend: "+19%" },
                                                { name: "1-on-1 Fragrance Consultation", votes: 384, trend: "+24%" },
                                            ].map((item) => (
                                                <div key={item.name} className="flex items-center justify-between p-3 border rounded-lg">
                                                    <div>
                                                        <p className="text-sm font-medium">{item.name}</p>
                                                        <p className="text-xs text-gray-500">{item.votes} member requests</p>
                                                    </div>
                                                    <Badge variant="secondary" className="text-green-600">{item.trend}</Badge>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </TabsContent>

                        <TabsContent value="tiers" className="space-y-6 mt-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Plan Changes Overview</CardTitle>
                                    <CardDescription>Member movements between plans in the selected period</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div>
                                            <p className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                                <ArrowRight className="h-4 w-4" /> Plan Switches
                                            </p>
                                            <div className="space-y-2">
                                                {planMovements.map((m) => (
                                                    <div key={`${m.from}-${m.to}`} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                                                        <Badge variant="outline">{m.from}</Badge>
                                                        <ArrowRight className="h-4 w-4 text-blue-600" />
                                                        <Badge variant="outline">{m.to}</Badge>
                                                        <span className="ml-auto font-semibold text-blue-700">{m.count} members</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Plan Performance Comparison</CardTitle>
                                    <CardDescription>Key metrics across all membership plans</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Plan</TableHead>
                                                <TableHead className="text-right">Members</TableHead>
                                                <TableHead className="text-right">Revenue</TableHead>
                                                <TableHead className="text-right">Retention</TableHead>
                                                <TableHead className="text-right">ARPM</TableHead>
                                                <TableHead className="text-right">Satisfaction</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {planPerformance.map((t) => (
                                                <TableRow key={t.plan}>
                                                    <TableCell className="font-medium">{t.plan}</TableCell>
                                                    <TableCell className="text-right">{t.members.toLocaleString()}</TableCell>
                                                    <TableCell className="text-right">{t.revenue}</TableCell>
                                                    <TableCell className="text-right">
                                                        <Badge variant={parseFloat(t.retention) >= 94 ? "default" : "secondary"}>
                                                            {t.retention}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell className="text-right">{t.arpm}</TableCell>
                                                    <TableCell className="text-right">
                                                        <div className="flex items-center justify-end gap-1">
                                                            <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                                                            <span>{t.satisfaction}</span>
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Plan Switch Triggers</CardTitle>
                                    <CardDescription>Actions that most commonly lead to plan switches</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {switchTriggers.map((trigger) => (
                                            <div key={trigger.trigger} className="flex items-center gap-4 p-4 border rounded-lg">
                                                <div className="h-10 w-10 rounded-full bg-violet-100 flex items-center justify-center">
                                                    <trigger.icon className="h-5 w-5 text-violet-600" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm font-medium">{trigger.trigger}</p>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <div className="flex-1 bg-gray-100 rounded-full h-2">
                                                            <div className="bg-violet-500 h-2 rounded-full" style={{ width: `${trigger.percentage * 2.5}%` }} />
                                                        </div>
                                                        <span className="text-sm font-semibold text-violet-700">{trigger.percentage}%</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </main>
            </div>
        </>
    );
}