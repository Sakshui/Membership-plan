import { Card, CardContent, CardHeader, CardTitle } from "@src/components/ui/card";
import { Badge } from "@src/components/ui/badge";
import { Button } from "@src/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@src/components/ui/table";
import { useToast } from "@src/context/ToastContext";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import HeadingSection from "@src/components/layouts/HeadingSection";
import {
  Layers,
  Star,
  Gem,
  Crown,
  Diamond,
  Plus,
  Edit,
  Copy,
  Check,
  X,
  Eye,
  Users,
  DollarSign,
  TrendingUp,
  Lightbulb,
  BookOpen,
  ChevronRight,
} from "lucide-react";

const initialPlans = [
  {
    id: 1,
    name: "Connoisseur",
    icon: "Star",
    price: "Free",
    priceValue: 0,
    billing: "",
    members: 1245,
    active: true,
    color: "gray",
    borderColor: "border-t-gray-400",
    bgColor: "bg-gray-50",
    iconBg: "bg-gray-100",
    iconColor: "text-gray-600",
    benefits: [
      "Welcome decant sample on signup",
      "Birthday fragrance gift",
      "Early access to new launches (24h)",
      "1x loyalty points on purchases",
      "Monthly newsletter with fragrance tips",
    ],
    stats: {
      revenue: "$0 (lead gen)",
      metric: "Conversion to paid",
      metricValue: "34%",
    },
  },
  {
    id: 2,
    name: "Atelier",
    icon: "Gem",
    price: "$29/mo",
    priceValue: 29,
    billing: "monthly",
    members: 892,
    active: true,
    color: "blue",
    borderColor: "border-t-blue-500",
    bgColor: "bg-blue-50",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    benefits: [
      "Welcome decant sample on signup",
      "Birthday fragrance gift",
      "Early access to new launches (24h)",
      "2 free decant samples monthly",
      "15% off all orders",
      "2x loyalty points multiplier",
      "Free standard shipping",
      "Priority customer support",
    ],
    stats: {
      revenue: "$25,868/mo",
      metric: "Retention",
      metricValue: "91%",
    },
  },
  {
    id: 3,
    name: "Maison",
    icon: "Crown",
    price: "$199/yr",
    priceValue: 199,
    billing: "yearly",
    members: 534,
    active: true,
    color: "purple",
    borderColor: "border-t-purple-500",
    bgColor: "bg-purple-50",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    benefits: [
      "Welcome decant sample on signup",
      "Birthday fragrance gift",
      "Early access to new launches (24h)",
      "Monthly curated sample box (5 decants)",
      "25% off all orders",
      "3x loyalty points multiplier",
      "Free express shipping",
      "Exclusive member-only fragrances",
      "Virtual masterclass invitations",
    ],
    stats: {
      revenue: "$106,266/yr",
      metric: "Retention",
      metricValue: "94%",
    },
  },
  {
    id: 4,
    name: "Haute",
    icon: "Diamond",
    price: "By Invitation",
    priceValue: null,
    billing: "custom",
    members: 176,
    active: true,
    color: "amber",
    borderColor: "border-t-amber-500",
    bgColor: "bg-amber-50",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    benefits: [
      "Welcome decant sample on signup",
      "Birthday fragrance gift",
      "Early access to new launches (24h)",
      "Monthly curated sample box (5 decants)",
      "25% off all orders",
      "5x loyalty points multiplier",
      "Free express shipping",
      "Exclusive member-only fragrances",
      "Virtual masterclass invitations",
      "Quarterly full-size exclusive gift",
      "Personal fragrance consultant",
      "First access to limited editions",
      "Private tasting event invitations",
      "Complimentary gift wrapping",
    ],
    stats: {
      revenue: "Custom",
      metric: "Retention",
      metricValue: "98%",
    },
  },
];

const comparisonFeatures = [
  { feature: "Welcome decant sample", connoisseur: true, atelier: true, maison: true, haute: true },
  { feature: "Birthday fragrance gift", connoisseur: true, atelier: true, maison: true, haute: true },
  { feature: "Early access to launches", connoisseur: "24h", atelier: "24h", maison: "24h", haute: "24h" },
  { feature: "Loyalty points multiplier", connoisseur: "1x", atelier: "2x", maison: "3x", haute: "5x" },
  { feature: "Monthly newsletter", connoisseur: true, atelier: true, maison: true, haute: true },
  { feature: "Free decant samples monthly", connoisseur: false, atelier: "2", maison: "5 (curated box)", haute: "5 (curated box)" },
  { feature: "Order discount", connoisseur: false, atelier: "15%", maison: "25%", haute: "25%" },
  { feature: "Free shipping", connoisseur: false, atelier: "Standard", maison: "Express", haute: "Express" },
  { feature: "Priority support", connoisseur: false, atelier: true, maison: true, haute: true },
  { feature: "Exclusive member-only fragrances", connoisseur: false, atelier: false, maison: true, haute: true },
  { feature: "Virtual masterclass invitations", connoisseur: false, atelier: false, maison: true, haute: true },
  { feature: "Quarterly exclusive gift", connoisseur: false, atelier: false, maison: false, haute: true },
  { feature: "Personal fragrance consultant", connoisseur: false, atelier: false, maison: false, haute: true },
  { feature: "First access to limited editions", connoisseur: false, atelier: false, maison: false, haute: true },
  { feature: "Private tasting events", connoisseur: false, atelier: false, maison: false, haute: true },
  { feature: "Complimentary gift wrapping", connoisseur: false, atelier: false, maison: false, haute: true },
];

const iconMap: Record<string, typeof Star> = {
  Star,
  Gem,
  Crown,
  Diamond,
};

interface MembershipsPlansProps {
    children?: React.ReactElement | React.ReactElement[]; // typed as element(s)
}

export default function MembershipsPlans({ children }: MembershipsPlansProps) {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [plans, setPlans] = useState(initialPlans);

  const handleToggleActive = (planId: number) => {
    setPlans((prev) =>
      prev.map((p) =>
        p.id === planId ? { ...p, active: !p.active } : p
      )
    );
    const plan = plans.find((p) => p.id === planId);
    showToast(
      plan?.active ? "Plan Deactivated" : "Plan Activated",
      `${plan?.name} has been ${plan?.active ? "deactivated" : "activated"}.`,
      "info"
    ); 
  };

  const handleEdit = (planId: number) => {
    navigate(`/memberships/plans/edit/${planId}`);
  };

  const handleDuplicate = (planId: number) => {
    const plan = plans.find((p) => p.id === planId);
    if (!plan) return;
    const newPlan = {
      ...plan,
      id: Math.max(...plans.map((p) => p.id)) + 1,
      name: `${plan.name} (Copy)`,
      members: 0,
    };
    setPlans((prev) => [...prev, newPlan]);
    showToast(
      "Plan Duplicated",
      `Created a copy of ${plan.name}.`,
      "info"
    );
  };

  const renderCellValue = (value: boolean | string) => {
    if (value === true) return <Check className="h-4 w-4 text-green-600 mx-auto" />;
    if (value === false) return <X className="h-4 w-4 text-gray-300 mx-auto" />;
    return <span className="text-sm font-medium text-gray-900">{value}</span>;
  };

  return (
    <>
      <div className="axentraos-page-container">
        {/* <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/memberships" className="hover:text-gray-700">Memberships</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900 font-medium">Plans</span>
        </div> */}

        <HeadingSection
        heading="Membership Plans"
        subheading="Configure and manage your membership plans."
        props={children}
        >
          <><Button onClick={() => navigate("../create-plan")} className="bg-black text-white hover:bg-gray-800">
            <Plus className="h-4 w-4 mr-2" />
            Create New Plan
          </Button></>
        </HeadingSection>

        {/* <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-100 rounded-lg">
              <Layers className="h-6 w-6 text-gray-700" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Membership Plans</h1>
              <p className="text-sm text-gray-500">Configure and manage your membership plans</p>
            </div>
          </div>
          <Button onClick={() => navigate("/memberships/plans/new")} className="bg-black text-white hover:bg-gray-800">
            <Plus className="h-4 w-4 mr-2" />
            Create New Plan
          </Button>
        </div> */}

        <main className="axentraos-main-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {plans.map((plan) => {
              const IconComponent = iconMap[plan.icon] || Star;
              return (
                <Card key={plan.id} className={`border-t-4 ${plan.borderColor} overflow-hidden`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 pt-4">
                        <div className={`p-2.5 rounded-lg ${plan.iconBg}`}>
                          <IconComponent className={`h-5 w-5 ${plan.iconColor}`} />
                        </div>
                        <div>
                          <CardTitle className="text-lg p-0">
                            <Link to={`/memberships/plans/view/${plan.id}`} className="hover:text-indigo-600 transition-colors cursor-pointer">
                              {plan.name}
                            </Link>
                          </CardTitle>
                          <p className="text-xl font-bold text-gray-900 mt-1">{plan.price}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-4">
                        <Badge variant="outline" className="text-xs">
                          <Users className="h-3 w-3 mr-1" />
                          {plan.members.toLocaleString()} members
                        </Badge>
                        <Badge className={plan.active ? "bg-green-100 text-green-700 hover:bg-green-100" : "bg-gray-100 text-gray-500 hover:bg-gray-100"}>
                          {plan.active ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Benefits</h4>
                      <ul className="space-y-1.5">
                        {plan.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                            <Check className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={`grid grid-cols-3 gap-3 p-3 rounded-lg ${plan.bgColor}`}>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Users className="h-3.5 w-3.5 text-gray-500" />
                        </div>
                        <p className="text-sm font-bold text-gray-900">{plan.members.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">Members</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <DollarSign className="h-3.5 w-3.5 text-gray-500" />
                        </div>
                        <p className="text-sm font-bold text-gray-900">{plan.stats.revenue}</p>
                        <p className="text-xs text-gray-500">Revenue</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <TrendingUp className="h-3.5 w-3.5 text-gray-500" />
                        </div>
                        <p className="text-sm font-bold text-gray-900">{plan.stats.metricValue}</p>
                        <p className="text-xs text-gray-500">{plan.stats.metric}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <Link to={`/memberships/plans/view/${plan.id}`} className="flex-1">
                        <Button variant="outline" size="sm" className="w-full">
                          <Eye className="h-3.5 w-3.5 mr-1.5" />
                          View
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm" onClick={() => handleEdit(plan.id)}>
                        <Edit className="h-3.5 w-3.5 mr-1.5" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDuplicate(plan.id)}>
                        <Copy className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleToggleActive(plan.id)}
                        className={plan.active ? "text-orange-600 border-orange-200 hover:bg-orange-50" : "text-green-600 border-green-200 hover:bg-green-50"}
                      >
                        {plan.active ? "Deactivate" : "Activate"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Feature Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[260px]">Feature</TableHead>
                      <TableHead className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Star className="h-4 w-4 text-gray-500" />
                          Connoisseur
                        </div>
                      </TableHead>
                      <TableHead className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Gem className="h-4 w-4 text-blue-500" />
                          Atelier
                        </div>
                      </TableHead>
                      <TableHead className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Crown className="h-4 w-4 text-purple-500" />
                          Maison
                        </div>
                      </TableHead>
                      <TableHead className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Diamond className="h-4 w-4 text-amber-500" />
                          Haute
                        </div>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {comparisonFeatures.map((row, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium text-gray-700">{row.feature}</TableCell>
                        <TableCell className="text-center">{renderCellValue(row.connoisseur)}</TableCell>
                        <TableCell className="text-center">{renderCellValue(row.atelier)}</TableCell>
                        <TableCell className="text-center">{renderCellValue(row.maison)}</TableCell>
                        <TableCell className="text-center">{renderCellValue(row.haute)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-blue-200 bg-blue-50/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg shrink-0">
                    <Lightbulb className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Plan Strategy</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      The sweet spot for membership programs is 3-4 plans. Your free plan captures interest (funnel top), mid-range plan drives revenue, and premium plan builds brand advocacy.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-amber-200 bg-amber-50/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-amber-100 rounded-lg shrink-0">
                    <BookOpen className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Pricing Guidance</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Price your mid-range plan at 1.5-2x the perceived benefit value. Members who feel they're getting more than they pay for have 3x higher retention rates.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

    </>
  );
}
