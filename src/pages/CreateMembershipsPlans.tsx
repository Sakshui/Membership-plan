import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@src/components/ui/card";
import { Button } from "@src/components/ui/button";
import { Input } from "@src/components/ui/input";
import { Label } from "@src/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@src/components/ui/select";
import { Textarea } from "@src/components/ui/textarea";
import { Switch } from "@src/components/ui/switch";
// import { Separator } from "@src/components/ui/separator";
import { Badge } from "@src/components/ui/badge";
import { Checkbox } from "@src/components/ui/checkbox";
import { useToast } from "@src/context/ToastContext";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import HeadingSection from "@src/components/layouts/HeadingSection";

import {
    Save, Star, Gem, Crown, Diamond, Plus, Check,
    Gift, Percent, TestTubes, Trophy, Cake, Truck, Clock, Lock, Headphones, CalendarHeart,
    Upload, Image,
} from "lucide-react";

const iconOptions = [
    { value: "Star", icon: Star, label: "Star" },
    { value: "Gem", icon: Gem, label: "Gem" },
    { value: "Crown", icon: Crown, label: "Crown" },
    { value: "Diamond", icon: Diamond, label: "Diamond" },
    { value: "custom", icon: Upload, label: "Upload Custom Icon" },
];

const iconMap: Record<string, typeof Star> = { Star, Gem, Crown, Diamond };

const colorOptions = [
    { value: "gray", label: "Silver / Gray", border: "border-t-gray-400", bg: "bg-gray-50", iconBg: "bg-gray-100", iconColor: "text-gray-600" },
    { value: "blue", label: "Sapphire Blue", border: "border-t-blue-500", bg: "bg-blue-50", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
    { value: "purple", label: "Royal Purple", border: "border-t-purple-500", bg: "bg-purple-50", iconBg: "bg-purple-100", iconColor: "text-purple-600" },
    { value: "amber", label: "Golden Amber", border: "border-t-amber-500", bg: "bg-amber-50", iconBg: "bg-amber-100", iconColor: "text-amber-600" },
    { value: "green", label: "Emerald Green", border: "border-t-emerald-500", bg: "bg-emerald-50", iconBg: "bg-emerald-100", iconColor: "text-emerald-600" },
    { value: "rose", label: "Rose Gold", border: "border-t-rose-400", bg: "bg-rose-50", iconBg: "bg-rose-100", iconColor: "text-rose-600" },
];

const benefitTypeIcons: Record<string, typeof Star> = {
    welcome_gift: Gift,
    exclusive_discount: Percent,
    free_samples: TestTubes,
    loyalty_multiplier: Trophy,
    birthday_reward: Cake,
    free_shipping: Truck,
    early_access: Clock,
    member_only_products: Lock,
    priority_support: Headphones,
    exclusive_events: CalendarHeart,
};

const benefitTypeLabels: Record<string, string> = {
    welcome_gift: "Welcome Gift",
    exclusive_discount: "Exclusive Discount",
    free_samples: "Free Samples",
    loyalty_multiplier: "Loyalty Multiplier",
    birthday_reward: "Birthday Reward",
    free_shipping: "Free Shipping",
    early_access: "Early Access",
    member_only_products: "Member-Only Products",
    priority_support: "Priority Support",
    exclusive_events: "Exclusive Events",
};

const systemBenefits = [
    { id: "b1", name: "Welcome Decant Sample", type: "welcome_gift" },
    { id: "b2", name: "15% Member Discount", type: "exclusive_discount" },
    { id: "b3", name: "Monthly Free Decants", type: "free_samples" },
    { id: "b4", name: "Double Loyalty Points", type: "loyalty_multiplier" },
    { id: "b5", name: "Birthday Fragrance Gift", type: "birthday_reward" },
    { id: "b6", name: "Free Standard Shipping", type: "free_shipping" },
    { id: "b7", name: "Early Access to Launches", type: "early_access" },
];

const existingPlans = [
    { id: "1", name: "Connoisseur", icon: "Star", color: "gray", description: "Entry-level membership for fragrance enthusiasts", price: "0", billing: "monthly", isInviteOnly: false, trialDays: "", maxMembers: "", benefitIds: ["b1", "b5", "b7"], offerAnnual: false, annualDiscount: "" },
    { id: "2", name: "Atelier", icon: "Gem", color: "blue", description: "Premium membership with exclusive benefits", price: "29", billing: "monthly", isInviteOnly: false, trialDays: "7", maxMembers: "", benefitIds: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"], offerAnnual: true, annualDiscount: "15" },
    { id: "3", name: "Maison", icon: "Crown", color: "purple", description: "Our finest membership experience", price: "199", billing: "yearly", isInviteOnly: false, trialDays: "", maxMembers: "", benefitIds: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"], offerAnnual: false, annualDiscount: "" },
    { id: "4", name: "Haute", icon: "Diamond", color: "amber", description: "By-invitation exclusive tier", price: "", billing: "monthly", isInviteOnly: true, trialDays: "", maxMembers: "200", benefitIds: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"], offerAnnual: false, annualDiscount: "" },
];

interface CreateMembershipsPlansProps {
    children?: React.ReactElement | React.ReactElement[]; // typed as element(s)
}

export default function CreateMembershipsPlans({ children }: CreateMembershipsPlansProps) {
    const { id } = useParams();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const isNew = !id;
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [planForm, setPlanForm] = useState({
        name: "",
        price: "",
        billing: "monthly",
        icon: "Star",
        color: "gray",
        description: "",
        benefitIds: [] as string[],
        isInviteOnly: false,
        trialDays: "",
        maxMembers: "",
        customIconUrl: "",
        offerAnnual: false,
        annualDiscount: "",
    });

    useEffect(() => {
        if (id) {
            const plan = existingPlans.find(p => p.id === id);
            if (plan) {
                setPlanForm({
                    name: plan.name,
                    price: plan.price,
                    billing: plan.billing,
                    icon: plan.icon,
                    color: plan.color,
                    description: plan.description,
                    benefitIds: plan.benefitIds,
                    isInviteOnly: plan.isInviteOnly,
                    trialDays: plan.trialDays,
                    maxMembers: plan.maxMembers,
                    customIconUrl: "",
                    offerAnnual: plan.offerAnnual,
                    annualDiscount: plan.annualDiscount,
                });
            }
        }
    }, [id]);

    const handleSave = () => {
        if (!planForm.name.trim()) {
            showToast("Error", "Plan name is required.", "error");
            return;
        }
        showToast(isNew ? "Plan Created" : "Plan Updated", `${planForm.name} has been saved successfully.`, "success");
        navigate("/memberships/plans");
    };

    const handleIconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPlanForm(prev => ({ ...prev, customIconUrl: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const toggleBenefit = (benefitId: string) => {
        setPlanForm(prev => ({
            ...prev,
            benefitIds: prev.benefitIds.includes(benefitId)
                ? prev.benefitIds.filter(id => id !== benefitId)
                : [...prev.benefitIds, benefitId],
        }));
    };

    const colorConfig = colorOptions.find(c => c.value === planForm.color) || colorOptions[0];
    const selectedBenefits = systemBenefits.filter(b => planForm.benefitIds.includes(b.id));
    const IconComponent = planForm.icon === "custom" ? null : (iconMap[planForm.icon] || Star);

    const getPriceDisplay = () => {
        if (planForm.isInviteOnly) return "By Invitation";
        if (!planForm.price || planForm.price === "0") return "Free";
        const suffix = planForm.billing === "monthly" ? "/mo" : planForm.billing === "yearly" ? "/yr" : "";
        return `$${planForm.price}${suffix}`;
    };

    const getAnnualPrice = () => {
        if (!planForm.price || !planForm.annualDiscount) return null;
        const monthly = parseFloat(planForm.price);
        const discount = parseFloat(planForm.annualDiscount);
        if (isNaN(monthly) || isNaN(discount)) return null;
        const annual = monthly * 12 * (1 - discount / 100);
        return { annual: annual.toFixed(0), monthly, discount };
    };

    return (
        <>
            <div className="axentraos-page-container">
                <HeadingSection
                    heading="Create New Plan"
                    subheading="Configure your membership plan details and benefits"
                    isBack={true}
                    props={children}
                >
                    <>
                        <div className="flex items-center gap-3">
                            <Link to="/memberships/plan">
                                <Button variant="outline">Cancel</Button>
                            </Link>
                            <Button onClick={handleSave} className="bg-black text-white hover:bg-gray-800">
                                <Save className="h-4 w-4 mr-2" />
                                Save Plan
                            </Button>
                        </div>
                    </>

                </HeadingSection>
                {/* <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/memberships/plans">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{isNew ? "Create New Plan" : "Edit Plan"}</h1>
              <p className="text-sm text-gray-500">Configure your membership plan details and benefits</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/memberships/plans">
              <Button variant="outline">Cancel</Button>
            </Link>
            <Button onClick={handleSave} className="bg-black text-white hover:bg-gray-800">
              <Save className="h-4 w-4 mr-2" />
              Save Plan
            </Button>
          </div>
        </div> */}

                <main className="axentraos-main-container">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="px-0 pb-0">Basic Information</CardTitle>
                                    <CardDescription className="px-0 pb-0">The core details of your membership plan</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4 px-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="planName">Plan Name</Label>
                                        <Input
                                            id="planName"
                                            placeholder="e.g. Platinum Elite"
                                            value={planForm.name}
                                            onChange={(e) => setPlanForm({ ...planForm, name: e.target.value })}
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="planIcon">Icon</Label>
                                            <Select value={planForm.icon} onValueChange={(v) => setPlanForm({ ...planForm, icon: v })}>
                                                <SelectTrigger id="planIcon">
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {iconOptions.map((opt) => (
                                                        <SelectItem key={opt.value} value={opt.value}>
                                                            <div className="flex items-center gap-2">
                                                                <opt.icon className="h-4 w-4" />
                                                                {opt.label}
                                                            </div>
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            {planForm.icon === "custom" && (
                                                <div className="mt-2">
                                                    <input
                                                        ref={fileInputRef}
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handleIconUpload}
                                                        className="hidden"
                                                    />
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => fileInputRef.current?.click()}
                                                        className="w-full"
                                                    >
                                                        <Upload className="h-4 w-4 mr-2" />
                                                        {planForm.customIconUrl ? "Change Image" : "Upload Image"}
                                                    </Button>
                                                    {planForm.customIconUrl && (
                                                        <div className="mt-2 flex items-center gap-2">
                                                            <img src={planForm.customIconUrl} alt="Custom icon" className="h-8 w-8 rounded object-cover" />
                                                            <span className="text-xs text-gray-500">Custom icon uploaded</span>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="planColor">Theme Color</Label>
                                            <Select value={planForm.color} onValueChange={(v) => setPlanForm({ ...planForm, color: v })}>
                                                <SelectTrigger id="planColor">
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {colorOptions.map((opt) => (
                                                        <SelectItem key={opt.value} value={opt.value}>
                                                            {opt.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="planDescription">Description</Label>
                                        <Textarea
                                            id="planDescription"
                                            placeholder="What makes this plan special?"
                                            value={planForm.description}
                                            onChange={(e) => setPlanForm({ ...planForm, description: e.target.value })}
                                            rows={3}
                                        />
                                    </div>

                                    <div className="flex items-center gap-3 pt-2">
                                        <Switch
                                            id="inviteOnly"
                                            checked={planForm.isInviteOnly}
                                            onCheckedChange={(checked) => setPlanForm({ ...planForm, isInviteOnly: checked })}
                                        />
                                        <Label htmlFor="inviteOnly">Invite Only Plan</Label>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between">
                                    <div>
                                        <CardTitle className="px-0 pb-0">Plan Benefits</CardTitle>
                                        <CardDescription className="px-0 py-0">Select the benefits included with this plan</CardDescription>
                                    </div>
                                    <Link to="/memberships/plans/benefits/new">
                                        <Button variant="outline" size="sm">
                                            <Plus className="h-4 w-4 mr-2" />
                                            Add Benefit
                                        </Button>
                                    </Link>
                                </CardHeader>
                                <CardContent className="space-y-2 px-6">
                                    {systemBenefits.map((benefit) => {
                                        const BenefitIcon = benefitTypeIcons[benefit.type] || Gift;
                                        const isSelected = planForm.benefitIds.includes(benefit.id);
                                        return (
                                            <div
                                                key={benefit.id}
                                                onClick={() => toggleBenefit(benefit.id)}
                                                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${isSelected
                                                        ? "border-indigo-300 bg-indigo-50"
                                                        : "border-gray-200 bg-white hover:border-gray-300"
                                                    }`}
                                            >
                                                <Checkbox
                                                    checked={isSelected}
                                                    onCheckedChange={() => toggleBenefit(benefit.id)}
                                                    className="pointer-events-none"
                                                />
                                                <div className={`p-1.5 rounded-md ${isSelected ? "bg-indigo-100" : "bg-gray-100"}`}>
                                                    <BenefitIcon className={`h-4 w-4 ${isSelected ? "text-indigo-600" : "text-gray-500"}`} />
                                                </div>
                                                <div className="flex-1">
                                                    <p className={`text-sm font-medium ${isSelected ? "text-indigo-900" : "text-gray-800"}`}>
                                                        {benefit.name}
                                                    </p>
                                                    <p className="text-xs text-gray-500">{benefitTypeLabels[benefit.type]}</p>
                                                </div>
                                                {isSelected && <Check className="h-4 w-4 text-indigo-600" />}
                                            </div>
                                        );
                                    })}
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="px-0 pb-0">Pricing & Limits</CardTitle>
                                    <CardDescription className="px-0 pb-0">Set pricing, billing cycle, and member limits</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4 px-6">
                                    {!planForm.isInviteOnly ? (
                                        <>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label htmlFor="planPrice">Price ($)</Label>
                                                    <Input
                                                        id="planPrice"
                                                        type="number"
                                                        placeholder="0 for free"
                                                        value={planForm.price}
                                                        onChange={(e) => setPlanForm({ ...planForm, price: e.target.value })}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="planBilling">Billing Cycle</Label>
                                                    <Select value={planForm.billing} onValueChange={(v) => setPlanForm({ ...planForm, billing: v })}>
                                                        <SelectTrigger id="planBilling">
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="monthly">Monthly</SelectItem>
                                                            <SelectItem value="yearly">Yearly</SelectItem>
                                                            <SelectItem value="lifetime">One-time / Lifetime</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                            </div>

                                            {planForm.billing === "monthly" && planForm.price && parseFloat(planForm.price) > 0 && (
                                                <div className="p-4 border border-gray-200 rounded-lg bg-gray-50 space-y-3">
                                                    <div className="flex items-center gap-3">
                                                        <Switch
                                                            id="offerAnnual"
                                                            checked={planForm.offerAnnual}
                                                            onCheckedChange={(checked) => setPlanForm({ ...planForm, offerAnnual: checked })}
                                                        />
                                                        <Label htmlFor="offerAnnual" className="font-medium">Offer annual billing option?</Label>
                                                    </div>
                                                    {planForm.offerAnnual && (
                                                        <div className="space-y-3 pl-1">
                                                            <div className="space-y-2">
                                                                <Label htmlFor="annualDiscount">Annual discount percentage (%)</Label>
                                                                <Input
                                                                    id="annualDiscount"
                                                                    type="number"
                                                                    placeholder="e.g. 15"
                                                                    value={planForm.annualDiscount}
                                                                    onChange={(e) => setPlanForm({ ...planForm, annualDiscount: e.target.value })}
                                                                    className="w-32"
                                                                />
                                                            </div>
                                                            {(() => {
                                                                const annualInfo = getAnnualPrice();
                                                                if (annualInfo) {
                                                                    return (
                                                                        <div className="p-3 bg-white border border-indigo-200 rounded-lg">
                                                                            <p className="text-sm font-medium text-gray-800">
                                                                                Monthly: <span className="text-indigo-600">${annualInfo.monthly}/mo</span>
                                                                                {" | "}
                                                                                Annual: <span className="text-indigo-600">${annualInfo.annual}/yr</span>
                                                                                {" "}
                                                                                <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                                                                                    save {annualInfo.discount}%
                                                                                </Badge>
                                                                            </p>
                                                                        </div>
                                                                    );
                                                                }
                                                                return null;
                                                            })()}
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-sm">
                                            This plan is invite-only. Pricing will be handled privately.
                                        </div>
                                    )}

                                    {/* <Separator />
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="trialDays">Free Trial (Days)</Label>
                                            <Input
                                                id="trialDays"
                                                type="number"
                                                placeholder="No trial"
                                                value={planForm.trialDays}
                                                onChange={(e) => setPlanForm({ ...planForm, trialDays: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="maxMembers">Member Limit</Label>
                                            <Input
                                                id="maxMembers"
                                                type="number"
                                                placeholder="Unlimited"
                                                value={planForm.maxMembers}
                                                onChange={(e) => setPlanForm({ ...planForm, maxMembers: e.target.value })}
                                            />
                                        </div>
                                    </div> */}
                                </CardContent>
                            </Card>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="sticky top-6">
                                <Card className={`border-t-4 ${colorConfig.border} overflow-hidden`}>
                                    <CardHeader className="pb-3">
                                        <div className="flex items-center gap-3 pt-4">
                                            <div className={`p-2.5 rounded-lg ${colorConfig.iconBg}`}>
                                                {planForm.icon === "custom" && planForm.customIconUrl ? (
                                                    <img src={planForm.customIconUrl} alt="Plan icon" className="h-5 w-5 rounded object-cover" />
                                                ) : IconComponent ? (
                                                    <IconComponent className={`h-5 w-5 ${colorConfig.iconColor}`} />
                                                ) : (
                                                    <Image className={`h-5 w-5 ${colorConfig.iconColor}`} />
                                                )}
                                            </div>
                                            <div>
                                                <CardTitle className="text-lg p-0">{planForm.name || "Plan Name"}</CardTitle>
                                                <p className="text-xl font-bold text-gray-900 mt-1">{getPriceDisplay()}</p>
                                            </div>
                                        </div>
                                        {planForm.billing && !planForm.isInviteOnly && planForm.price && parseFloat(planForm.price) > 0 && (
                                            <Badge variant="secondary" className="w-fit text-xs mt-2">
                                                {planForm.billing === "monthly" ? "Monthly" : planForm.billing === "yearly" ? "Yearly" : "One-time"}
                                            </Badge>
                                        )}
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        {planForm.description && (
                                            <p className="text-sm text-gray-600">{planForm.description}</p>
                                        )}

                                        {selectedBenefits.length > 0 && (
                                            <div>
                                                <h4 className="text-sm font-semibold text-gray-700 mb-2">Benefits</h4>
                                                <ul className="space-y-1.5">
                                                    {selectedBenefits.map((benefit) => (
                                                        <li key={benefit.id} className="flex items-start gap-2 text-sm text-gray-600">
                                                            <Check className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                                                            {benefit.name}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {selectedBenefits.length === 0 && (
                                            <div className="text-center py-4">
                                                <p className="text-sm text-gray-400">Select benefits to preview them here</p>
                                            </div>
                                        )}

                                        {planForm.offerAnnual && planForm.billing === "monthly" && (() => {
                                            const annualInfo = getAnnualPrice();
                                            if (annualInfo) {
                                                return (
                                                    <div className={`p-3 rounded-lg ${colorConfig.bg}`}>
                                                        <p className="text-xs font-medium text-gray-600 mb-1">Also available annually</p>
                                                        <p className="text-sm font-bold text-gray-900">${annualInfo.annual}/yr <span className="text-green-600 text-xs font-normal">(save {annualInfo.discount}%)</span></p>
                                                    </div>
                                                );
                                            }
                                            return null;
                                        })()}

                                        <div className={`p-3 rounded-lg ${colorConfig.bg} text-center`}>
                                            <p className="text-xs text-gray-500">Live Preview</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
