import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@src/components/ui/card";
import { Button } from "@src/components/ui/button";
import { Badge } from "@src/components/ui/badge";
import { Input } from "@src/components/ui/input";
import { Textarea } from "@src/components/ui/textarea";
import { Switch } from "@src/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@src/components/ui/select";
import { Progress } from "@src/components/ui/progress";
import { Label } from "@src/components/ui/label";
import { Separator } from "@src/components/ui/separator";
import { Link } from "react-router-dom";
import { useToast } from "@src/context/ToastContext";
import {
  ArrowLeft,
  ArrowRight,
  Info,
  Lightbulb,
  Sparkles,
  Crown,
  Star,
  Gem,
  Diamond,
  Gift,
  Percent,
  TestTubes,
  Trophy,
  Cake,
  Truck,
  Clock,
  Lock,
  Headphones,
  CalendarHeart,
  CheckCircle,
  Palette,
  Eye,
  Rocket,
  PartyPopper,
  Settings,
  Users,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  Package,
  TrendingUp,
  Hash,
  Pencil,
  Wand2,
} from "lucide-react";

interface BenefitConfig {
  id: string;
  name: string;
  type: string;
  description: string;
  icon: any;
  config: Record<string, any>;
}

interface PlanConfig {
  id: string;
  name: string;
  price: string;
  billing: string;
  color: string;
  bgColor: string;
  borderColor: string;
  icon: any;
  enabled: boolean;
  benefitIds: string[];
  trialDays: string;
  maxMembers: string;
  isInviteOnly: boolean;
}

interface ThemeConfig {
  id: string;
  name: string;
  description: string;
  primary: string;
  secondary: string;
  accent: string;
  bg: string;
  textColor: string;
}

interface ProgressiveStep {
  id: string;
  orderNumber: number;
  benefitId: string;
  customLabel: string;
}

interface SavedProgression {
  id: string;
  name: string;
  steps: ProgressiveStep[];
}

const benefitTypeOptions = [
  { value: "welcome_gift", label: "Welcome Gift", icon: Gift, description: "Reward new members when they join" },
  { value: "exclusive_discount", label: "Exclusive Discount", icon: Percent, description: "Offer member-only pricing" },
  { value: "free_samples", label: "Free Samples", icon: TestTubes, description: "Complimentary decants each month" },
  { value: "loyalty_multiplier", label: "Loyalty Points Multiplier", icon: Trophy, description: "Accelerated points earning" },
  { value: "birthday_reward", label: "Birthday Rewards", icon: Cake, description: "Special birthday treats" },
  { value: "free_shipping", label: "Free Shipping", icon: Truck, description: "Complimentary shipping" },
  { value: "early_access", label: "Early Access", icon: Clock, description: "First look at new launches" },
  { value: "member_only_products", label: "Member-Only Products", icon: Lock, description: "Exclusive items only for members" },
  { value: "priority_support", label: "Priority Support", icon: Headphones, description: "Elevated customer service" },
  { value: "exclusive_events", label: "Exclusive Events", icon: CalendarHeart, description: "VIP experiences and events" },
];

const sampleProducts = [
  { id: "p1", name: "Baccarat Rouge 540 (EDP)", category: "Full-Size Perfumes" },
  { id: "p2", name: "Aventus by Creed (EDP)", category: "Full-Size Perfumes" },
  { id: "p3", name: "Tom Ford Tobacco Vanille", category: "Full-Size Perfumes" },
  { id: "p4", name: "Le Labo Santal 33", category: "Full-Size Perfumes" },
  { id: "p5", name: "Maison Margiela Replica Jazz Club", category: "Full-Size Perfumes" },
  { id: "p6", name: "Baccarat Rouge 540 Decant (10ml)", category: "Decants" },
  { id: "p7", name: "Aventus Decant (5ml)", category: "Decants" },
  { id: "p8", name: "Oud Wood Decant (10ml)", category: "Decants" },
  { id: "p9", name: "Santal 33 Decant (5ml)", category: "Decants" },
  { id: "p10", name: "Jazz Club Decant (10ml)", category: "Decants" },
  { id: "p11", name: "Discovery Set — Oud Collection", category: "Sample Sets" },
  { id: "p12", name: "Discovery Set — Floral Collection", category: "Sample Sets" },
  { id: "p13", name: "Discovery Set — Fresh Collection", category: "Sample Sets" },
  { id: "p14", name: "Mini Travel Atomizer (Gold)", category: "Accessories" },
  { id: "p15", name: "Leather Perfume Case", category: "Accessories" },
];

const sampleCategories = [
  "Full-Size Perfumes", "Decants", "Sample Sets", "Accessories",
  "Gift Sets", "New Arrivals", "Limited Editions", "Niche Fragrances",
  "Designer Fragrances", "Unisex Fragrances", "Men's Fragrances", "Women's Fragrances",
];

const giftCardOptions = [
  { value: "$10", label: "$10 Gift Card" },
  { value: "$25", label: "$25 Gift Card" },
  { value: "$50", label: "$50 Gift Card" },
  { value: "$75", label: "$75 Gift Card" },
  { value: "$100", label: "$100 Gift Card" },
  { value: "custom", label: "Custom Amount" },
];

const defaultConfigForType = (type: string): Record<string, any> => {
  switch (type) {
    case "welcome_gift": return {
      giftType: "Free decant sample",
      selectedProducts: ["p6"],
      giftCardValue: "$25",
      customGiftCardValue: "",
      discountCodeValue: "15",
      discountCodeType: "percentage",
      discountCodeExpiry: "30",
      discountCodeMinOrder: "",
      shippingRegions: "domestic",
      messageToMember: "Welcome! Here's a special gift to get you started.",
    };
    case "exclusive_discount": return {
      percentage: "15",
      discountType: "percentage",
      fixedAmount: "10",
      appliesTo: "all_products",
      selectedCategories: [] as string[],
      selectedProducts: [] as string[],
      minOrderValue: "",
      maxDiscountCap: "",
      usageLimit: "unlimited",
      usageLimitCount: "",
      combinableWithOther: "no",
      validDays: "all",
      excludeSaleItems: "no",
    };
    case "free_samples": return {
      samplesPerMonth: "2",
      selectionMethod: "member_choice",
      productPool: "decants",
      selectedProducts: [] as string[],
      maxRetailValue: "30",
      sampleSize: "5ml",
      allowRepeatProducts: "no",
      shippingMethod: "included_with_order",
    };
    case "loyalty_multiplier": return {
      multiplier: "2x",
      appliesTo: "all_purchases",
      selectedCategories: [] as string[],
      minOrderValue: "",
      hasDuration: "no",
      durationDays: "",
      stackWithPromotions: "no",
      bonusPointsOnSignup: "",
    };
    case "birthday_reward": return {
      rewardType: "Free full-size perfume",
      selectedProducts: ["p1"],
      bonusPointsAmount: "500",
      discountPercentage: "25",
      giftCardValue: "$50",
      deliveryTiming: "on_birthday",
      deliveryWindowDays: "7",
      notifyDaysBefore: "7",
      personalizedMessage: "Happy Birthday! Enjoy this special gift from us.",
    };
    case "free_shipping": return {
      shippingLevel: "standard",
      minOrderValue: "",
      hasMinOrder: "no",
      regions: "domestic",
      maxWeightKg: "",
      includesReturns: "no",
      processingPriority: "standard",
    };
    case "early_access": return {
      window: "48h",
      appliesTo: "new_launches",
      selectedCategories: [] as string[],
      notificationMethod: "email_and_sms",
      exclusivePreviewPage: "yes",
      maxPurchaseQty: "",
      earlyAccessDiscount: "",
    };
    case "member_only_products": return {
      description: "Limited edition fragrances exclusive to members",
      selectedProducts: [] as string[],
      selectedCategories: [] as string[],
      productVisibility: "visible_locked",
      refreshFrequency: "monthly",
      maxPurchasePerMember: "",
      specialPricing: "no",
      memberDiscountPercent: "",
    };
    case "priority_support": return {
      supportLevel: "priority_queue",
      responseTimeHours: "4",
      channels: ["email", "chat"],
      dedicatedAgentName: "",
      availabilityHours: "business_hours",
      customHoursStart: "09:00",
      customHoursEnd: "17:00",
      includesPhoneSupport: "no",
      maxTicketsPerMonth: "unlimited",
    };
    case "exclusive_events": return {
      eventType: "virtual_masterclasses",
      frequency: "monthly",
      maxAttendees: "",
      guestsAllowed: "1",
      eventNotice: "2_weeks",
      includesRecording: "yes",
      eventLocation: "virtual",
      physicalVenue: "",
      rsvpRequired: "yes",
      cancellationPolicy: "48h",
    };
    default: return {};
  }
};

interface MembershipsSetupProps {
    children?: React.ReactElement | React.ReactElement[]; // typed as element(s)
}

export default function MembershipsSetup({ children }: MembershipsSetupProps) {
  const { showToast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;

  const [programName, setProgramName] = useState("ÉLITE Members Club");
  const [programTagline, setProgramTagline] = useState("Unlock exclusive fragrances, complimentary decants & VIP experiences.");
  const [welcomeMessage, setWelcomeMessage] = useState("Welcome to the inner circle. As a valued member, you now have access to exclusive benefits, curated experiences, and the finest fragrances before anyone else.");

  const [benefits, setBenefits] = useState<BenefitConfig[]>([
    { id: "b1", name: "Welcome Decant Sample", type: "welcome_gift", description: "Reward new members when they join", icon: Gift, config: defaultConfigForType("welcome_gift") },
    { id: "b2", name: "15% Member Discount", type: "exclusive_discount", description: "Offer member-only pricing", icon: Percent, config: defaultConfigForType("exclusive_discount") },
    { id: "b3", name: "Monthly Free Decants", type: "free_samples", description: "Complimentary decants each month", icon: TestTubes, config: defaultConfigForType("free_samples") },
    { id: "b4", name: "Double Loyalty Points", type: "loyalty_multiplier", description: "Accelerated points earning", icon: Trophy, config: defaultConfigForType("loyalty_multiplier") },
    { id: "b5", name: "Birthday Fragrance Gift", type: "birthday_reward", description: "Special birthday treats", icon: Cake, config: defaultConfigForType("birthday_reward") },
    { id: "b6", name: "Free Standard Shipping", type: "free_shipping", description: "Complimentary shipping", icon: Truck, config: defaultConfigForType("free_shipping") },
    { id: "b7", name: "Early Access to Launches", type: "early_access", description: "First look at new launches", icon: Clock, config: defaultConfigForType("early_access") },
  ]);

  const [showAddBenefit, setShowAddBenefit] = useState(false);
  const [newBenefitType, setNewBenefitType] = useState("");
  const [newBenefitName, setNewBenefitName] = useState("");
  const [editingBenefitId, setEditingBenefitId] = useState<string | null>(null);

  const [savedProgressions, setSavedProgressions] = useState<SavedProgression[]>([]);
  const [draftSteps, setDraftSteps] = useState<ProgressiveStep[]>([]);
  const [draftProgressionName, setDraftProgressionName] = useState("");
  const [showProgressionBuilder, setShowProgressionBuilder] = useState<string | null>(null);
  const [editingProgressionId, setEditingProgressionId] = useState<string | null>(null);
  const [planBenefitMode, setPlanBenefitMode] = useState<Record<string, 'standard' | 'progressive'>>({});
  const [planSelectedProgression, setPlanSelectedProgression] = useState<Record<string, string>>({});
  const [stepInlineBenefitType, setStepInlineBenefitType] = useState<Record<string, string>>({});
  const [stepInlineBenefitName, setStepInlineBenefitName] = useState<Record<string, string>>({});

  const [plans, setPlans] = useState<PlanConfig[]>([
    {
      id: "connoisseur",
      name: "Connoisseur",
      price: "0",
      billing: "free",
      color: "text-emerald-700",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
      icon: Star,
      enabled: true,
      benefitIds: ["b1", "b5", "b7"],
      trialDays: "",
      maxMembers: "",
      isInviteOnly: false,
    },
    {
      id: "atelier",
      name: "Atelier",
      price: "29",
      billing: "monthly",
      color: "text-blue-700",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      icon: Gem,
      enabled: true,
      benefitIds: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
      trialDays: "",
      maxMembers: "",
      isInviteOnly: false,
    },
    {
      id: "maison",
      name: "Maison",
      price: "199",
      billing: "annual",
      color: "text-purple-700",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      icon: Crown,
      enabled: true,
      benefitIds: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
      trialDays: "",
      maxMembers: "",
      isInviteOnly: false,
    },
  ]);

  const [showAddPlan, setShowAddPlan] = useState(false);
  const [editingPlanId, setEditingPlanId] = useState<string | null>(null);
  const [planForm, setPlanForm] = useState({
    name: "",
    price: "",
    billing: "monthly",
    isInviteOnly: false,
    trialDays: "",
    maxMembers: "",
  });

  const [selectedTheme, setSelectedTheme] = useState("light_luxury");
  const [heroBannerText, setHeroBannerText] = useState("Join the Most Exclusive Fragrance Club");
  const [ctaButtonText, setCtaButtonText] = useState("Become a Member");
  const [ctaButtonColor, setCtaButtonColor] = useState("#B8860B");

  const [isLaunched, setIsLaunched] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const themes: ThemeConfig[] = [
    { id: "light_luxury", name: "Light Luxury", description: "White & Gold — clean, premium feel", primary: "#B8860B", secondary: "#FFFFFF", accent: "#F5F0E8", bg: "bg-gradient-to-br from-white to-amber-50", textColor: "text-amber-900" },
    { id: "dark_elegance", name: "Dark Elegance", description: "Black & Gold — bold sophistication", primary: "#D4AF37", secondary: "#1A1A1A", accent: "#2D2D2D", bg: "bg-gradient-to-br from-gray-900 to-black", textColor: "text-amber-400" },
    { id: "rose_petal", name: "Rose Petal", description: "Blush & Rose Gold — soft femininity", primary: "#B76E79", secondary: "#FFF0F3", accent: "#FFE4E9", bg: "bg-gradient-to-br from-pink-50 to-rose-100", textColor: "text-rose-800" },
    { id: "midnight_blue", name: "Midnight Blue", description: "Navy & Silver — timeless elegance", primary: "#C0C0C0", secondary: "#0A1628", accent: "#1A2744", bg: "bg-gradient-to-br from-blue-950 to-slate-900", textColor: "text-blue-200" },
  ];

  const steps = [
    { id: 1, title: "Program Basics", icon: Settings },
    { id: 2, title: "Create Benefits", icon: Gift },
    { id: 3, title: "Create Plans", icon: Package },
    { id: 4, title: "Customize Appearance", icon: Palette },
    { id: 5, title: "Launch & Review", icon: Rocket },
  ];

  const progress = (currentStep / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const addBenefit = () => {
    if (!newBenefitType || !newBenefitName.trim()) {
      showToast("Missing Info", "Please select a benefit type and enter a name.", "error");
      return;
    }
    const typeOption = benefitTypeOptions.find(o => o.value === newBenefitType);
    const newBenefit: BenefitConfig = {
      id: `b${Date.now()}`,
      name: newBenefitName,
      type: newBenefitType,
      description: typeOption?.description || "",
      icon: typeOption?.icon || Gift,
      config: defaultConfigForType(newBenefitType),
    };
    setBenefits(prev => [...prev, newBenefit]);
    setNewBenefitType("");
    setNewBenefitName("");
    setShowAddBenefit(false);
    showToast("Benefit Created", `"${newBenefitName}" has been added.`, "success");
  };

  const removeBenefit = (id: string) => {
    setBenefits(prev => prev.filter(b => b.id !== id));
    setPlans(prev => prev.map(p => ({ ...p, benefitIds: p.benefitIds.filter(bid => bid !== id) })));
    showToast("Benefit Removed", "The benefit has been removed from all plans.", "success");
  };

  const updateBenefitConfig = (benefitId: string, key: string, value: any) => {
    setBenefits(prev => prev.map(b => b.id === benefitId ? { ...b, config: { ...b.config, [key]: value } } : b));
  };

  const toggleArrayItem = (benefitId: string, key: string, item: string) => {
    setBenefits(prev => prev.map(b => {
      if (b.id !== benefitId) return b;
      const arr: string[] = b.config[key] || [];
      const newArr = arr.includes(item) ? arr.filter((x: string) => x !== item) : [...arr, item];
      return { ...b, config: { ...b.config, [key]: newArr } };
    }));
  };

  const togglePlanBenefit = (planId: string, benefitId: string) => {
    setPlans(prev => prev.map(p => {
      if (p.id !== planId) return p;
      const has = p.benefitIds.includes(benefitId);
      return { ...p, benefitIds: has ? p.benefitIds.filter(id => id !== benefitId) : [...p.benefitIds, benefitId] };
    }));
  };

  const getBenefitTitle = (benefit: BenefitConfig): string => {
    const c = benefit.config;
    switch (benefit.type) {
      case "exclusive_discount":
        if (c.discountType === "percentage") return `${c.percentage || "?"}% Member Discount`;
        return `$${c.fixedAmount || "?"} Off (Fixed)`;
      case "welcome_gift":
        if (c.giftType === "Gift card") {
          const val = c.giftCardValue === "custom" ? `$${c.customGiftCardValue || "?"}` : c.giftCardValue;
          return `Welcome Gift Card (${val})`;
        }
        if (c.giftType === "Discount code") {
          const val = c.discountCodeType === "percentage" ? `${c.discountCodeValue}% off` : `$${c.discountCodeValue} off`;
          return `Welcome Discount Code (${val})`;
        }
        return `Welcome ${c.giftType || "Gift"}`;
      case "free_samples":
        return `${c.samplesPerMonth || "?"} Free Decant${c.samplesPerMonth !== "1" ? "s" : ""} / Month`;
      case "loyalty_multiplier":
        return `${c.multiplier || "2x"} Loyalty Points`;
      case "birthday_reward":
        return `Birthday ${c.rewardType || "Reward"}`;
      case "free_shipping":
        const level = c.shippingLevel === "express" ? "Express" : c.shippingLevel === "overnight" ? "Overnight" : "Standard";
        return `Free ${level} Shipping`;
      case "early_access":
        return `${c.window || "48h"} Early Access`;
      case "member_only_products":
        return "Member-Only Products";
      case "priority_support":
        return `Priority Support (${c.responseTimeHours || "4"}h response)`;
      case "exclusive_events":
        const freq = c.frequency === "monthly" ? "Monthly" : c.frequency === "quarterly" ? "Quarterly" : "Regular";
        return `${freq} Exclusive Events`;
      default:
        return benefit.name;
    }
  };

  const addDraftStep = () => {
    const nextOrder = draftSteps.length + 1;
    setDraftSteps(prev => [...prev, {
      id: `ps_${Date.now()}`,
      orderNumber: nextOrder,
      benefitId: benefits.length > 0 ? benefits[Math.min(nextOrder - 1, benefits.length - 1)].id : "custom",
      customLabel: "",
    }]);
  };

  const removeDraftStep = (id: string) => {
    setDraftSteps(prev =>
      prev.filter(s => s.id !== id).map((s, i) => ({ ...s, orderNumber: i + 1 }))
    );
  };

  const updateDraftStep = (id: string, field: keyof ProgressiveStep, value: any) => {
    setDraftSteps(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const saveProgression = (forPlanId: string) => {
    if (!draftProgressionName.trim()) {
      showToast("Name required", "Please enter a name for this progression.", "error");
      return;
    }
    if (draftSteps.length === 0) {
      showToast("No steps", "Add at least one step to save the progression.", "error");
      return;
    }
    if (editingProgressionId) {
      setSavedProgressions(prev => prev.map(p =>
        p.id === editingProgressionId ? { ...p, name: draftProgressionName.trim(), steps: draftSteps } : p
      ));
      setEditingProgressionId(null);
      showToast("Progression updated", `"${draftProgressionName.trim()}" has been updated.`, "success");
    } else {
      const newProg: SavedProgression = {
        id: `prog_${Date.now()}`,
        name: draftProgressionName.trim(),
        steps: draftSteps,
      };
      setSavedProgressions(prev => [...prev, newProg]);
      setPlanSelectedProgression(prev => ({ ...prev, [forPlanId]: newProg.id }));
      showToast("Progression saved", `"${newProg.name}" saved and assigned to this plan.`, "success");
    }
    setDraftSteps([]);
    setDraftProgressionName("");
    setShowProgressionBuilder(null);
  };

  const openProgressionBuilder = (planId: string) => {
    setEditingProgressionId(null);
    setDraftSteps([
      { id: `ps_${Date.now()}`, orderNumber: 1, benefitId: benefits[0]?.id || "custom", customLabel: "" },
      { id: `ps_${Date.now() + 1}`, orderNumber: 2, benefitId: benefits[1]?.id || "custom", customLabel: "" },
      { id: `ps_${Date.now() + 2}`, orderNumber: 3, benefitId: benefits[2]?.id || "custom", customLabel: "" },
    ]);
    setDraftProgressionName("");
    setShowProgressionBuilder(planId);
  };

  const openProgressionEditor = (prog: SavedProgression, planId: string) => {
    setEditingProgressionId(prog.id);
    setDraftSteps(prog.steps.map(s => ({ ...s })));
    setDraftProgressionName(prog.name);
    setShowProgressionBuilder(planId);
  };

  const createInlineBenefit = (stepId: string, type: string, name: string) => {
    if (!type || !name.trim()) {
      showToast("Missing info", "Select a type and enter a benefit name.", "error");
      return;
    }
    const typeOption = benefitTypeOptions.find(o => o.value === type);
    const newBenefit: BenefitConfig = {
      id: `b${Date.now()}`,
      name: name.trim(),
      type,
      description: typeOption?.description || "",
      icon: typeOption?.icon || Gift,
      config: defaultConfigForType(type),
    };
    setBenefits(prev => [...prev, newBenefit]);
    updateDraftStep(stepId, "benefitId", newBenefit.id);
    setStepInlineBenefitType(prev => { const n = { ...prev }; delete n[stepId]; return n; });
    setStepInlineBenefitName(prev => { const n = { ...prev }; delete n[stepId]; return n; });
    showToast("Benefit created", `"${newBenefit.name}" added to library and linked to this step.`, "success");
  };

  const addPlan = () => {
    if (!planForm.name.trim()) {
      showToast("Missing Name", "Please enter a plan name.", "error");
      return;
    }
    const iconOptions = [Star, Gem, Crown, Diamond];
    const colorOptions = [
      { color: "text-emerald-700", bgColor: "bg-emerald-50", borderColor: "border-emerald-200" },
      { color: "text-blue-700", bgColor: "bg-blue-50", borderColor: "border-blue-200" },
      { color: "text-purple-700", bgColor: "bg-purple-50", borderColor: "border-purple-200" },
      { color: "text-amber-700", bgColor: "bg-amber-50", borderColor: "border-amber-200" },
      { color: "text-rose-700", bgColor: "bg-rose-50", borderColor: "border-rose-200" },
    ];
    const colorIdx = plans.length % colorOptions.length;
    const newPlan: PlanConfig = {
      id: `plan_${Date.now()}`,
      name: planForm.name,
      price: planForm.isInviteOnly ? "0" : planForm.price || "0",
      billing: planForm.isInviteOnly ? "invitation" : planForm.billing,
      ...colorOptions[colorIdx],
      icon: iconOptions[plans.length % iconOptions.length],
      enabled: true,
      benefitIds: [],
      trialDays: planForm.trialDays,
      maxMembers: planForm.maxMembers,
      isInviteOnly: planForm.isInviteOnly,
    };
    setPlans(prev => [...prev, newPlan]);
    setPlanForm({ name: "", price: "", billing: "monthly", isInviteOnly: false, trialDays: "", maxMembers: "" });
    setShowAddPlan(false);
    showToast("Plan Created", `"${planForm.name}" has been added.`, "success");
  };

  const removePlan = (id: string) => {
    setPlans(prev => prev.filter(p => p.id !== id));
    showToast("Plan Removed", "", "success");
  };

  const togglePlan = (id: string) => {
    setPlans(prev => prev.map(p => p.id === id ? { ...p, enabled: !p.enabled } : p));
  };

  const handleLaunch = () => {
    setIsActive(true);
    setIsLaunched(true);
    showToast("Membership Program Launched!", `${programName} is now live and ready to accept members.`, "success");
  };

  const activeTheme = themes.find(t => t.id === selectedTheme) || themes[0];
  const enabledPlans = plans.filter(p => p.enabled);

  const getPriceDisplay = (plan: PlanConfig) => {
    if (plan.isInviteOnly) return "By invitation";
    if (plan.billing === "free" || plan.price === "0" || !plan.price) return "Free";
    return `$${plan.price}/${plan.billing === "monthly" ? "mo" : plan.billing === "annual" ? "yr" : plan.billing}`;
  };

  const renderProductSelector = (benefitId: string, configKey: string, selectedIds: string[], filterCategory?: string) => {
    const filtered = filterCategory ? sampleProducts.filter(p => p.category === filterCategory) : sampleProducts;
    return (
      <div className="space-y-2">
        <Label className="text-xs font-medium text-gray-700">Select Products</Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-40 overflow-y-auto border rounded-lg p-2 bg-white">
          {filtered.map(product => {
            const isSelected = (selectedIds || []).includes(product.id);
            return (
              <button key={product.id} type="button" onClick={() => toggleArrayItem(benefitId, configKey, product.id)}
                className={`flex items-center gap-2 p-2 rounded text-left text-xs transition-all ${isSelected ? "bg-indigo-50 border border-indigo-300 text-indigo-800" : "bg-gray-50 border border-gray-200 text-gray-600 hover:border-gray-300"}`}>
                {isSelected ? <CheckCircle className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" /> : <div className="w-3.5 h-3.5 rounded-full border-2 border-gray-300 flex-shrink-0" />}
                <span className="truncate">{product.name}</span>
              </button>
            );
          })}
        </div>
        <p className="text-[10px] text-gray-400">{(selectedIds || []).length} product{(selectedIds || []).length !== 1 ? "s" : ""} selected</p>
      </div>
    );
  };

  const renderCategorySelector = (benefitId: string, configKey: string, selectedCats: string[]) => (
    <div className="space-y-2">
      <Label className="text-xs font-medium text-gray-700">Select Categories</Label>
      <div className="flex flex-wrap gap-1.5">
        {sampleCategories.map(cat => {
          const isSelected = (selectedCats || []).includes(cat);
          return (
            <button key={cat} type="button" onClick={() => toggleArrayItem(benefitId, configKey, cat)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all ${isSelected ? "bg-indigo-100 text-indigo-700 border border-indigo-300" : "bg-gray-100 text-gray-600 border border-gray-200 hover:border-gray-300"}`}>
              {isSelected && <span className="mr-1">✓</span>}{cat}
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderBenefitConfigFields = (benefit: BenefitConfig) => {
    const c = benefit.config;
    const id = benefit.id;

    switch (benefit.type) {
      case "welcome_gift":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Gift Type</Label>
                <Select value={c.giftType} onValueChange={(v) => updateBenefitConfig(id, "giftType", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Free decant sample">Free decant sample</SelectItem>
                    <SelectItem value="Discount code">Discount code</SelectItem>
                    <SelectItem value="Gift card">Gift card</SelectItem>
                    <SelectItem value="Free shipping on first order">Free shipping on first order</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {c.giftType === "Free decant sample" && (
              <div className="space-y-3 pl-1 border-l-2 border-indigo-200 ml-1">
                <div className="pl-3">
                  {renderProductSelector(id, "selectedProducts", c.selectedProducts, "Decants")}
                </div>
              </div>
            )}

            {c.giftType === "Gift card" && (
              <div className="space-y-3 pl-1 border-l-2 border-indigo-200 ml-1">
                <div className="pl-3 grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs font-medium text-gray-700 mb-1 block">Gift Card Value</Label>
                    <Select value={c.giftCardValue} onValueChange={(v) => updateBenefitConfig(id, "giftCardValue", v)}>
                      <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {giftCardOptions.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  {c.giftCardValue === "custom" && (
                    <div>
                      <Label className="text-xs font-medium text-gray-700 mb-1 block">Custom Amount ($)</Label>
                      <Input type="number" value={c.customGiftCardValue} onChange={(e) => updateBenefitConfig(id, "customGiftCardValue", e.target.value)} className="h-9 text-sm" placeholder="e.g. 35" />
                    </div>
                  )}
                </div>
              </div>
            )}

            {c.giftType === "Discount code" && (
              <div className="space-y-3 pl-1 border-l-2 border-indigo-200 ml-1">
                <div className="pl-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <Label className="text-xs font-medium text-gray-700 mb-1 block">Discount Type</Label>
                    <Select value={c.discountCodeType} onValueChange={(v) => updateBenefitConfig(id, "discountCodeType", v)}>
                      <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="percentage">Percentage (%)</SelectItem>
                        <SelectItem value="fixed">Fixed Amount ($)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-xs font-medium text-gray-700 mb-1 block">{c.discountCodeType === "percentage" ? "Discount %" : "Amount ($)"}</Label>
                    <Input type="number" value={c.discountCodeValue} onChange={(e) => updateBenefitConfig(id, "discountCodeValue", e.target.value)} className="h-9 text-sm" />
                  </div>
                  <div>
                    <Label className="text-xs font-medium text-gray-700 mb-1 block">Expires After (days)</Label>
                    <Input type="number" value={c.discountCodeExpiry} onChange={(e) => updateBenefitConfig(id, "discountCodeExpiry", e.target.value)} className="h-9 text-sm" placeholder="30" />
                  </div>
                  <div>
                    <Label className="text-xs font-medium text-gray-700 mb-1 block">Min. Order ($) <span className="text-gray-400 font-normal">optional</span></Label>
                    <Input type="number" value={c.discountCodeMinOrder} onChange={(e) => updateBenefitConfig(id, "discountCodeMinOrder", e.target.value)} className="h-9 text-sm" placeholder="No minimum" />
                  </div>
                </div>
              </div>
            )}

            {c.giftType === "Free shipping on first order" && (
              <div className="space-y-3 pl-1 border-l-2 border-indigo-200 ml-1">
                <div className="pl-3">
                  <Label className="text-xs font-medium text-gray-700 mb-1 block">Shipping Regions</Label>
                  <Select value={c.shippingRegions} onValueChange={(v) => updateBenefitConfig(id, "shippingRegions", v)}>
                    <SelectTrigger className="h-9 text-sm w-48"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="domestic">Domestic only</SelectItem>
                      <SelectItem value="international">International</SelectItem>
                      <SelectItem value="worldwide">Worldwide</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            <Separator />
            <div>
              <Label className="text-xs font-medium text-gray-700 mb-1 block">Welcome Message to New Members</Label>
              <Input value={c.messageToMember} onChange={(e) => updateBenefitConfig(id, "messageToMember", e.target.value)} className="h-9 text-sm" placeholder="A message sent with the gift" />
            </div>
          </div>
        );

      case "exclusive_discount":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Discount Type</Label>
                <Select value={c.discountType} onValueChange={(v) => updateBenefitConfig(id, "discountType", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Percentage (%)</SelectItem>
                    <SelectItem value="fixed">Fixed Amount ($)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">{c.discountType === "percentage" ? "Discount %" : "Amount ($)"}</Label>
                <Input type="number" value={c.discountType === "percentage" ? c.percentage : c.fixedAmount} onChange={(e) => updateBenefitConfig(id, c.discountType === "percentage" ? "percentage" : "fixedAmount", e.target.value)} className="h-9 text-sm" />
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Min. Order ($) <span className="text-gray-400 font-normal">optional</span></Label>
                <Input type="number" value={c.minOrderValue} onChange={(e) => updateBenefitConfig(id, "minOrderValue", e.target.value)} className="h-9 text-sm" placeholder="No minimum" />
              </div>
            </div>

            <div>
              <Label className="text-xs font-medium text-gray-700 mb-1 block">Applies To</Label>
              <Select value={c.appliesTo} onValueChange={(v) => updateBenefitConfig(id, "appliesTo", v)}>
                <SelectTrigger className="h-9 text-sm w-56"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all_products">All products</SelectItem>
                  <SelectItem value="specific_categories">Specific categories</SelectItem>
                  <SelectItem value="specific_products">Specific products</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {c.appliesTo === "specific_categories" && renderCategorySelector(id, "selectedCategories", c.selectedCategories)}
            {c.appliesTo === "specific_products" && renderProductSelector(id, "selectedProducts", c.selectedProducts)}

            <Separator />

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {c.discountType === "percentage" && (
                <div>
                  <Label className="text-xs font-medium text-gray-700 mb-1 block">Max Discount Cap ($) <span className="text-gray-400 font-normal">optional</span></Label>
                  <Input type="number" value={c.maxDiscountCap} onChange={(e) => updateBenefitConfig(id, "maxDiscountCap", e.target.value)} className="h-9 text-sm" placeholder="No cap" />
                </div>
              )}
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Usage Limit</Label>
                <Select value={c.usageLimit} onValueChange={(v) => updateBenefitConfig(id, "usageLimit", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unlimited">Unlimited</SelectItem>
                    <SelectItem value="per_order">Once per order</SelectItem>
                    <SelectItem value="per_month">Limited per month</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {c.usageLimit === "per_month" && (
                <div>
                  <Label className="text-xs font-medium text-gray-700 mb-1 block">Uses Per Month</Label>
                  <Input type="number" value={c.usageLimitCount} onChange={(e) => updateBenefitConfig(id, "usageLimitCount", e.target.value)} className="h-9 text-sm" placeholder="e.g. 5" />
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Combinable with Other Offers?</Label>
                <Select value={c.combinableWithOther} onValueChange={(v) => updateBenefitConfig(id, "combinableWithOther", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Exclude Sale Items?</Label>
                <Select value={c.excludeSaleItems} onValueChange={(v) => updateBenefitConfig(id, "excludeSaleItems", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Valid Days</Label>
                <Select value={c.validDays} onValueChange={(v) => updateBenefitConfig(id, "validDays", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Every day</SelectItem>
                    <SelectItem value="weekdays">Weekdays only</SelectItem>
                    <SelectItem value="weekends">Weekends only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case "free_samples":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Samples Per Month</Label>
                <Input type="number" value={c.samplesPerMonth} onChange={(e) => updateBenefitConfig(id, "samplesPerMonth", e.target.value)} className="h-9 text-sm" />
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Sample Size</Label>
                <Select value={c.sampleSize} onValueChange={(v) => updateBenefitConfig(id, "sampleSize", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2ml">2ml spray</SelectItem>
                    <SelectItem value="5ml">5ml decant</SelectItem>
                    <SelectItem value="10ml">10ml decant</SelectItem>
                    <SelectItem value="15ml">15ml travel size</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Max Retail Value ($)</Label>
                <Input type="number" value={c.maxRetailValue} onChange={(e) => updateBenefitConfig(id, "maxRetailValue", e.target.value)} className="h-9 text-sm" placeholder="e.g. 30" />
              </div>
            </div>

            <div>
              <Label className="text-xs font-medium text-gray-700 mb-1 block">How Members Choose</Label>
              <Select value={c.selectionMethod} onValueChange={(v) => updateBenefitConfig(id, "selectionMethod", v)}>
                <SelectTrigger className="h-9 text-sm w-64"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="member_choice">Member picks from product pool</SelectItem>
                  <SelectItem value="curated">Store curates a surprise selection</SelectItem>
                  <SelectItem value="rotating">Rotating monthly selection</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs font-medium text-gray-700 mb-1 block">Product Pool — Which Products Can Be Sampled?</Label>
              <Select value={c.productPool} onValueChange={(v) => updateBenefitConfig(id, "productPool", v)}>
                <SelectTrigger className="h-9 text-sm w-64"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="decants">All decants</SelectItem>
                  <SelectItem value="sample_sets">Sample sets only</SelectItem>
                  <SelectItem value="specific">Specific products</SelectItem>
                  <SelectItem value="all">All products</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {c.productPool === "specific" && renderProductSelector(id, "selectedProducts", c.selectedProducts)}

            <Separator />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Allow Repeat Products?</Label>
                <Select value={c.allowRepeatProducts} onValueChange={(v) => updateBenefitConfig(id, "allowRepeatProducts", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes — members can pick the same item again</SelectItem>
                    <SelectItem value="no">No — force variety each month</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Shipping Method</Label>
                <Select value={c.shippingMethod} onValueChange={(v) => updateBenefitConfig(id, "shippingMethod", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="included_with_order">Include with next order</SelectItem>
                    <SelectItem value="standalone_shipment">Ship separately (standalone)</SelectItem>
                    <SelectItem value="member_choice">Let member choose</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case "loyalty_multiplier":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Points Multiplier</Label>
                <Select value={c.multiplier} onValueChange={(v) => updateBenefitConfig(id, "multiplier", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1.5x">1.5x</SelectItem>
                    <SelectItem value="2x">2x</SelectItem>
                    <SelectItem value="3x">3x</SelectItem>
                    <SelectItem value="5x">5x</SelectItem>
                    <SelectItem value="10x">10x</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Applies To</Label>
                <Select value={c.appliesTo} onValueChange={(v) => updateBenefitConfig(id, "appliesTo", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all_purchases">All purchases</SelectItem>
                    <SelectItem value="specific_categories">Specific categories</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Min. Order ($) <span className="text-gray-400 font-normal">optional</span></Label>
                <Input type="number" value={c.minOrderValue} onChange={(e) => updateBenefitConfig(id, "minOrderValue", e.target.value)} className="h-9 text-sm" placeholder="No minimum" />
              </div>
            </div>

            {c.appliesTo === "specific_categories" && renderCategorySelector(id, "selectedCategories", c.selectedCategories)}

            <Separator />

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Time-Limited?</Label>
                <Select value={c.hasDuration} onValueChange={(v) => updateBenefitConfig(id, "hasDuration", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="no">Always active</SelectItem>
                    <SelectItem value="yes">Limited duration</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {c.hasDuration === "yes" && (
                <div>
                  <Label className="text-xs font-medium text-gray-700 mb-1 block">Duration (days)</Label>
                  <Input type="number" value={c.durationDays} onChange={(e) => updateBenefitConfig(id, "durationDays", e.target.value)} className="h-9 text-sm" placeholder="e.g. 30" />
                </div>
              )}
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Stack with Promotions?</Label>
                <Select value={c.stackWithPromotions} onValueChange={(v) => updateBenefitConfig(id, "stackWithPromotions", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Bonus Points on Signup <span className="text-gray-400 font-normal">optional</span></Label>
                <Input type="number" value={c.bonusPointsOnSignup} onChange={(e) => updateBenefitConfig(id, "bonusPointsOnSignup", e.target.value)} className="h-9 text-sm" placeholder="e.g. 100" />
              </div>
            </div>
          </div>
        );

      case "birthday_reward":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Reward Type</Label>
                <Select value={c.rewardType} onValueChange={(v) => updateBenefitConfig(id, "rewardType", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Free full-size perfume">Free full-size perfume</SelectItem>
                    <SelectItem value="Free decant set">Free decant set</SelectItem>
                    <SelectItem value="Gift card">Gift card</SelectItem>
                    <SelectItem value="Bonus points">Bonus loyalty points</SelectItem>
                    <SelectItem value="Special discount">Birthday discount code</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Delivery Timing</Label>
                <Select value={c.deliveryTiming} onValueChange={(v) => updateBenefitConfig(id, "deliveryTiming", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="on_birthday">On their birthday</SelectItem>
                    <SelectItem value="week_before">1 week before</SelectItem>
                    <SelectItem value="birthday_month">Start of birthday month</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {(c.rewardType === "Free full-size perfume" || c.rewardType === "Free decant set") && (
              <div className="border-l-2 border-indigo-200 ml-1 pl-3">
                {renderProductSelector(id, "selectedProducts", c.selectedProducts, c.rewardType === "Free decant set" ? "Decants" : "Full-Size Perfumes")}
                <p className="text-[10px] text-gray-400 mt-1">Members will choose from these products as their birthday gift</p>
              </div>
            )}

            {c.rewardType === "Gift card" && (
              <div className="border-l-2 border-indigo-200 ml-1 pl-3">
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Gift Card Value</Label>
                <Select value={c.giftCardValue} onValueChange={(v) => updateBenefitConfig(id, "giftCardValue", v)}>
                  <SelectTrigger className="h-9 text-sm w-48"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {giftCardOptions.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            )}

            {c.rewardType === "Bonus points" && (
              <div className="border-l-2 border-indigo-200 ml-1 pl-3">
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Bonus Points Amount</Label>
                <Input type="number" value={c.bonusPointsAmount} onChange={(e) => updateBenefitConfig(id, "bonusPointsAmount", e.target.value)} className="h-9 text-sm w-36" placeholder="e.g. 500" />
              </div>
            )}

            {c.rewardType === "Special discount" && (
              <div className="border-l-2 border-indigo-200 ml-1 pl-3 grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-medium text-gray-700 mb-1 block">Discount %</Label>
                  <Input type="number" value={c.discountPercentage} onChange={(e) => updateBenefitConfig(id, "discountPercentage", e.target.value)} className="h-9 text-sm" placeholder="e.g. 25" />
                </div>
                <div>
                  <Label className="text-xs font-medium text-gray-700 mb-1 block">Valid For (days)</Label>
                  <Input type="number" value={c.deliveryWindowDays} onChange={(e) => updateBenefitConfig(id, "deliveryWindowDays", e.target.value)} className="h-9 text-sm" placeholder="e.g. 7" />
                </div>
              </div>
            )}

            <Separator />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Notify Days Before</Label>
                <Select value={c.notifyDaysBefore} onValueChange={(v) => updateBenefitConfig(id, "notifyDaysBefore", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">On the day</SelectItem>
                    <SelectItem value="3">3 days before</SelectItem>
                    <SelectItem value="7">1 week before</SelectItem>
                    <SelectItem value="14">2 weeks before</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label className="text-xs font-medium text-gray-700 mb-1 block">Personalized Message</Label>
              <Input value={c.personalizedMessage} onChange={(e) => updateBenefitConfig(id, "personalizedMessage", e.target.value)} className="h-9 text-sm" placeholder="Happy Birthday! Enjoy this special gift..." />
            </div>
          </div>
        );

      case "free_shipping":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Shipping Level</Label>
                <Select value={c.shippingLevel} onValueChange={(v) => updateBenefitConfig(id, "shippingLevel", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard (5-7 days)</SelectItem>
                    <SelectItem value="express">Express (2-3 days)</SelectItem>
                    <SelectItem value="overnight">Overnight / Next-day</SelectItem>
                    <SelectItem value="member_choice">Let member choose at checkout</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Requires Min. Order?</Label>
                <Select value={c.hasMinOrder} onValueChange={(v) => updateBenefitConfig(id, "hasMinOrder", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="no">No minimum — always free</SelectItem>
                    <SelectItem value="yes">Yes — set minimum</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {c.hasMinOrder === "yes" && (
                <div>
                  <Label className="text-xs font-medium text-gray-700 mb-1 block">Min. Order Value ($)</Label>
                  <Input type="number" value={c.minOrderValue} onChange={(e) => updateBenefitConfig(id, "minOrderValue", e.target.value)} className="h-9 text-sm" placeholder="e.g. 25" />
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Regions</Label>
                <Select value={c.regions} onValueChange={(v) => updateBenefitConfig(id, "regions", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="domestic">Domestic only</SelectItem>
                    <SelectItem value="north_america">North America</SelectItem>
                    <SelectItem value="international">International (excl. remote)</SelectItem>
                    <SelectItem value="worldwide">Worldwide</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Max Package Weight (kg) <span className="text-gray-400 font-normal">optional</span></Label>
                <Input type="number" value={c.maxWeightKg} onChange={(e) => updateBenefitConfig(id, "maxWeightKg", e.target.value)} className="h-9 text-sm" placeholder="No limit" />
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Processing Priority</Label>
                <Select value={c.processingPriority} onValueChange={(v) => updateBenefitConfig(id, "processingPriority", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard processing</SelectItem>
                    <SelectItem value="priority">Priority processing (ship first)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label className="text-xs font-medium text-gray-700 mb-1 block">Include Free Returns?</Label>
              <Select value={c.includesReturns} onValueChange={(v) => updateBenefitConfig(id, "includesReturns", v)}>
                <SelectTrigger className="h-9 text-sm w-48"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes — free return shipping too</SelectItem>
                  <SelectItem value="no">No — shipping only</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case "early_access":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Early Access Window</Label>
                <Select value={c.window} onValueChange={(v) => updateBenefitConfig(id, "window", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="12h">12 hours before</SelectItem>
                    <SelectItem value="24h">24 hours before</SelectItem>
                    <SelectItem value="48h">48 hours before</SelectItem>
                    <SelectItem value="1_week">1 week before</SelectItem>
                    <SelectItem value="2_weeks">2 weeks before</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Applies To</Label>
                <Select value={c.appliesTo} onValueChange={(v) => updateBenefitConfig(id, "appliesTo", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new_launches">New product launches</SelectItem>
                    <SelectItem value="sales">Sales & promotions</SelectItem>
                    <SelectItem value="limited_editions">Limited editions only</SelectItem>
                    <SelectItem value="restocks">Restocks of popular items</SelectItem>
                    <SelectItem value="all">All of the above</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Notification Method</Label>
                <Select value={c.notificationMethod} onValueChange={(v) => updateBenefitConfig(id, "notificationMethod", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">Email only</SelectItem>
                    <SelectItem value="sms">SMS only</SelectItem>
                    <SelectItem value="email_and_sms">Email + SMS</SelectItem>
                    <SelectItem value="push">Push notification</SelectItem>
                    <SelectItem value="all">All channels</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {(c.appliesTo === "new_launches" || c.appliesTo === "limited_editions") && renderCategorySelector(id, "selectedCategories", c.selectedCategories)}

            <Separator />

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Exclusive Preview Page?</Label>
                <Select value={c.exclusivePreviewPage} onValueChange={(v) => updateBenefitConfig(id, "exclusivePreviewPage", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes — members-only preview</SelectItem>
                    <SelectItem value="no">No — early checkout only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Max Purchase Qty <span className="text-gray-400 font-normal">optional</span></Label>
                <Input type="number" value={c.maxPurchaseQty} onChange={(e) => updateBenefitConfig(id, "maxPurchaseQty", e.target.value)} className="h-9 text-sm" placeholder="No limit" />
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Early Access Discount (%) <span className="text-gray-400 font-normal">optional</span></Label>
                <Input type="number" value={c.earlyAccessDiscount} onChange={(e) => updateBenefitConfig(id, "earlyAccessDiscount", e.target.value)} className="h-9 text-sm" placeholder="No extra discount" />
              </div>
            </div>
          </div>
        );

      case "member_only_products":
        return (
          <div className="space-y-4">
            <div>
              <Label className="text-xs font-medium text-gray-700 mb-1 block">Description</Label>
              <Input value={c.description} onChange={(e) => updateBenefitConfig(id, "description", e.target.value)} className="h-9 text-sm" placeholder="Describe the exclusive products" />
            </div>

            {renderProductSelector(id, "selectedProducts", c.selectedProducts)}
            {renderCategorySelector(id, "selectedCategories", c.selectedCategories)}

            <Separator />

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Visibility to Non-Members</Label>
                <Select value={c.productVisibility} onValueChange={(v) => updateBenefitConfig(id, "productVisibility", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="visible_locked">Visible but locked (shows "Members Only")</SelectItem>
                    <SelectItem value="hidden">Completely hidden from non-members</SelectItem>
                    <SelectItem value="teaser">Show teaser with join CTA</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Refresh Frequency</Label>
                <Select value={c.refreshFrequency} onValueChange={(v) => updateBenefitConfig(id, "refreshFrequency", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="weekly">Weekly rotation</SelectItem>
                    <SelectItem value="monthly">Monthly rotation</SelectItem>
                    <SelectItem value="quarterly">Quarterly rotation</SelectItem>
                    <SelectItem value="manual">Manual (admin updates)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Max Purchase Per Member <span className="text-gray-400 font-normal">optional</span></Label>
                <Input type="number" value={c.maxPurchasePerMember} onChange={(e) => updateBenefitConfig(id, "maxPurchasePerMember", e.target.value)} className="h-9 text-sm" placeholder="No limit" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Special Member Pricing?</Label>
                <Select value={c.specialPricing} onValueChange={(v) => updateBenefitConfig(id, "specialPricing", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="no">No — regular pricing</SelectItem>
                    <SelectItem value="yes">Yes — member discount on exclusives</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {c.specialPricing === "yes" && (
                <div>
                  <Label className="text-xs font-medium text-gray-700 mb-1 block">Member Discount (%)</Label>
                  <Input type="number" value={c.memberDiscountPercent} onChange={(e) => updateBenefitConfig(id, "memberDiscountPercent", e.target.value)} className="h-9 text-sm" placeholder="e.g. 10" />
                </div>
              )}
            </div>
          </div>
        );

      case "priority_support":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Support Level</Label>
                <Select value={c.supportLevel} onValueChange={(v) => updateBenefitConfig(id, "supportLevel", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="priority_queue">Priority queue (faster response)</SelectItem>
                    <SelectItem value="dedicated_agent">Dedicated support agent</SelectItem>
                    <SelectItem value="personal_consultant">Personal fragrance consultant</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Max Response Time</Label>
                <Select value={c.responseTimeHours} onValueChange={(v) => updateBenefitConfig(id, "responseTimeHours", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Within 1 hour</SelectItem>
                    <SelectItem value="2">Within 2 hours</SelectItem>
                    <SelectItem value="4">Within 4 hours</SelectItem>
                    <SelectItem value="8">Within 8 hours</SelectItem>
                    <SelectItem value="24">Within 24 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Availability</Label>
                <Select value={c.availabilityHours} onValueChange={(v) => updateBenefitConfig(id, "availabilityHours", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="business_hours">Business hours (9am-5pm)</SelectItem>
                    <SelectItem value="extended">Extended (8am-10pm)</SelectItem>
                    <SelectItem value="24_7">24/7 availability</SelectItem>
                    <SelectItem value="custom">Custom hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {c.availabilityHours === "custom" && (
              <div className="border-l-2 border-indigo-200 ml-1 pl-3 grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-medium text-gray-700 mb-1 block">Start Time</Label>
                  <Input type="time" value={c.customHoursStart} onChange={(e) => updateBenefitConfig(id, "customHoursStart", e.target.value)} className="h-9 text-sm" />
                </div>
                <div>
                  <Label className="text-xs font-medium text-gray-700 mb-1 block">End Time</Label>
                  <Input type="time" value={c.customHoursEnd} onChange={(e) => updateBenefitConfig(id, "customHoursEnd", e.target.value)} className="h-9 text-sm" />
                </div>
              </div>
            )}

            <div>
              <Label className="text-xs font-medium text-gray-700 mb-2 block">Support Channels</Label>
              <div className="flex flex-wrap gap-2">
                {["email", "chat", "phone", "video_call", "whatsapp"].map(channel => {
                  const isSelected = (c.channels || []).includes(channel);
                  const labels: Record<string, string> = { email: "Email", chat: "Live Chat", phone: "Phone", video_call: "Video Call", whatsapp: "WhatsApp" };
                  return (
                    <button key={channel} type="button" onClick={() => toggleArrayItem(id, "channels", channel)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${isSelected ? "bg-indigo-100 text-indigo-700 border border-indigo-300" : "bg-gray-100 text-gray-500 border border-gray-200 hover:border-gray-300"}`}>
                      {isSelected && <span className="mr-1">✓</span>}{labels[channel]}
                    </button>
                  );
                })}
              </div>
            </div>

            {c.supportLevel === "dedicated_agent" && (
              <div className="border-l-2 border-indigo-200 ml-1 pl-3">
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Dedicated Agent Name <span className="text-gray-400 font-normal">optional</span></Label>
                <Input value={c.dedicatedAgentName} onChange={(e) => updateBenefitConfig(id, "dedicatedAgentName", e.target.value)} className="h-9 text-sm" placeholder="Will be assigned automatically if empty" />
              </div>
            )}

            <Separator />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Includes Phone Support?</Label>
                <Select value={c.includesPhoneSupport} onValueChange={(v) => updateBenefitConfig(id, "includesPhoneSupport", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Max Tickets Per Month</Label>
                <Select value={c.maxTicketsPerMonth} onValueChange={(v) => updateBenefitConfig(id, "maxTicketsPerMonth", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unlimited">Unlimited</SelectItem>
                    <SelectItem value="5">5 per month</SelectItem>
                    <SelectItem value="10">10 per month</SelectItem>
                    <SelectItem value="20">20 per month</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case "exclusive_events":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Event Type</Label>
                <Select value={c.eventType} onValueChange={(v) => updateBenefitConfig(id, "eventType", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="virtual_masterclasses">Virtual masterclasses</SelectItem>
                    <SelectItem value="private_tastings">Private fragrance tastings</SelectItem>
                    <SelectItem value="factory_tours">Factory / atelier tours</SelectItem>
                    <SelectItem value="launch_parties">Exclusive launch parties</SelectItem>
                    <SelectItem value="workshops">Perfume-making workshops</SelectItem>
                    <SelectItem value="meet_and_greet">Meet & greet with perfumers</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Frequency</Label>
                <Select value={c.frequency} onValueChange={(v) => updateBenefitConfig(id, "frequency", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="bi_weekly">Bi-weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="annual">Annually</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Event Location</Label>
                <Select value={c.eventLocation} onValueChange={(v) => updateBenefitConfig(id, "eventLocation", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="virtual">Virtual (online)</SelectItem>
                    <SelectItem value="in_person">In-person</SelectItem>
                    <SelectItem value="hybrid">Hybrid (both)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {(c.eventLocation === "in_person" || c.eventLocation === "hybrid") && (
              <div className="border-l-2 border-indigo-200 ml-1 pl-3">
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Venue / Location</Label>
                <Input value={c.physicalVenue} onChange={(e) => updateBenefitConfig(id, "physicalVenue", e.target.value)} className="h-9 text-sm" placeholder="e.g. Flagship store, 123 Main St, NY" />
              </div>
            )}

            <Separator />

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Max Attendees <span className="text-gray-400 font-normal">optional</span></Label>
                <Input type="number" value={c.maxAttendees} onChange={(e) => updateBenefitConfig(id, "maxAttendees", e.target.value)} className="h-9 text-sm" placeholder="Unlimited" />
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Guests Allowed Per Member</Label>
                <Select value={c.guestsAllowed} onValueChange={(v) => updateBenefitConfig(id, "guestsAllowed", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">Members only — no guests</SelectItem>
                    <SelectItem value="1">+1 guest</SelectItem>
                    <SelectItem value="2">+2 guests</SelectItem>
                    <SelectItem value="3">+3 guests</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Advance Notice</Label>
                <Select value={c.eventNotice} onValueChange={(v) => updateBenefitConfig(id, "eventNotice", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1_week">1 week before</SelectItem>
                    <SelectItem value="2_weeks">2 weeks before</SelectItem>
                    <SelectItem value="1_month">1 month before</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">RSVP Required?</Label>
                <Select value={c.rsvpRequired} onValueChange={(v) => updateBenefitConfig(id, "rsvpRequired", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes — must RSVP</SelectItem>
                    <SelectItem value="no">No — open attendance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-gray-700 mb-1 block">Cancellation Policy</Label>
                <Select value={c.cancellationPolicy} onValueChange={(v) => updateBenefitConfig(id, "cancellationPolicy", v)}>
                  <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="24h">Cancel up to 24h before</SelectItem>
                    <SelectItem value="48h">Cancel up to 48h before</SelectItem>
                    <SelectItem value="1_week">Cancel up to 1 week before</SelectItem>
                    <SelectItem value="no_cancel">No cancellations</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {(c.eventLocation === "virtual" || c.eventLocation === "hybrid") && (
                <div>
                  <Label className="text-xs font-medium text-gray-700 mb-1 block">Recording Available?</Label>
                  <Select value={c.includesRecording} onValueChange={(v) => updateBenefitConfig(id, "includesRecording", v)}>
                    <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes — replay for members</SelectItem>
                      <SelectItem value="no">No — live only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 -mx-6 -mt-6 px-6 pt-12 pb-8 mb-8 border-b border-gray-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full mb-4 shadow-lg">
              <Crown className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Membership Program Setup</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Create an exclusive membership experience that builds loyalty and drives recurring revenue.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Step {currentStep} of {totalSteps}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {steps.find(s => s.id === currentStep)?.title}
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-indigo-600 mb-1">
                  {Math.round(progress)}%
                </div>
                <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200">
                  Complete
                </Badge>
              </div>
            </div>

            <Progress value={progress} className="h-3 mb-6 bg-gray-100" />

            <div className="grid grid-cols-5 gap-2">
              {steps.map((step) => {
                const Icon = step.icon;
                const isCompleted = currentStep > step.id;
                const isCurrent = currentStep === step.id;
                return (
                  <div
                    key={step.id}
                    className={`p-3 rounded-lg border-2 transition-all text-center ${
                      isCompleted
                        ? "bg-green-50 border-green-200"
                        : isCurrent
                        ? "bg-indigo-50 border-indigo-300 shadow-md"
                        : "bg-gray-50 border-gray-200"
                    }`}
                  >
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full mx-auto mb-2 ${
                      isCompleted
                        ? "bg-green-500 text-white"
                        : isCurrent
                        ? "bg-indigo-500 text-white"
                        : "bg-gray-300 text-gray-600"
                    }`}>
                      {isCompleted ? <CheckCircle className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
                    </div>
                    <p className={`text-xs font-medium ${
                      isCurrent ? "text-indigo-700" : isCompleted ? "text-green-700" : "text-gray-500"
                    }`}>
                      {step.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto pb-8">
        {currentStep === 1 && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Program Basics</CardTitle>
                <CardDescription>Define the identity and messaging for your membership program.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="programName" className="text-sm font-medium">Program Name</Label>
                  <Input
                    id="programName"
                    value={programName}
                    onChange={(e) => setProgramName(e.target.value)}
                    placeholder="e.g., ÉLITE Members Club"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="tagline" className="text-sm font-medium">Program Tagline / Description</Label>
                  <Textarea
                    id="tagline"
                    value={programTagline}
                    onChange={(e) => setProgramTagline(e.target.value)}
                    placeholder="A short, benefit-focused tagline..."
                    rows={2}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="welcome" className="text-sm font-medium">Welcome Message for New Members</Label>
                  <Textarea
                    id="welcome"
                    value={welcomeMessage}
                    onChange={(e) => setWelcomeMessage(e.target.value)}
                    placeholder="The first message new members will see..."
                    rows={3}
                    className="mt-1"
                  />
                </div>
              </CardContent>
            </Card>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">Why Program Identity Matters</h4>
                  <p className="text-sm text-blue-800">
                    Top luxury brands like Chanel and Dior use exclusive membership programs to build deep customer relationships. Your program name should reflect your brand's premium positioning.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-amber-900 mb-1">Tagline Tip</h4>
                  <p className="text-sm text-amber-800">
                    Keep your tagline concise and benefit-focused. E.g., "Unlock exclusive fragrances, complimentary decants & VIP experiences."
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">Create Benefits</CardTitle>
                    <CardDescription>Define the benefits you'll offer to members. You'll assign these to plans in the next step.</CardDescription>
                  </div>
                  <Button onClick={() => setShowAddBenefit(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Benefit
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {showAddBenefit && (
                  <div className="border-2 border-indigo-200 bg-indigo-50/30 rounded-xl p-5 space-y-4">
                    <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-indigo-600" />
                      New Benefit
                    </h4>
                    <div>
                      <Label className="text-sm font-medium mb-2 block">Benefit Type</Label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {benefitTypeOptions.map((option) => {
                          const OptionIcon = option.icon;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => {
                                setNewBenefitType(option.value);
                                if (!newBenefitName) setNewBenefitName(option.label);
                              }}
                              className={`p-3 rounded-lg border-2 text-left transition-all ${
                                newBenefitType === option.value
                                  ? "border-indigo-400 bg-indigo-100"
                                  : "border-gray-200 hover:border-gray-300 bg-white"
                              }`}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <OptionIcon className={`w-4 h-4 ${newBenefitType === option.value ? "text-indigo-600" : "text-gray-400"}`} />
                                <span className="text-sm font-medium text-gray-900">{option.label}</span>
                              </div>
                              <p className="text-xs text-gray-500">{option.description}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Benefit Name</Label>
                      <Input
                        value={newBenefitName}
                        onChange={(e) => setNewBenefitName(e.target.value)}
                        placeholder="e.g., 25% Member Discount"
                        className="mt-1"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Button onClick={addBenefit} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Add Benefit
                      </Button>
                      <Button variant="outline" onClick={() => { setShowAddBenefit(false); setNewBenefitType(""); setNewBenefitName(""); }}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}

                {benefits.map((benefit) => {
                  const BenefitIcon = benefit.icon;
                  const isEditing = editingBenefitId === benefit.id;
                  return (
                    <div
                      key={benefit.id}
                      className="border rounded-lg p-4 transition-all border-indigo-200 bg-indigo-50/30"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-indigo-100">
                            <BenefitIcon className="w-4.5 h-4.5 text-indigo-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm text-gray-900">{getBenefitTitle(benefit)}</h4>
                            <p className="text-xs text-gray-500 capitalize">{benefit.type.replace(/_/g, " ")}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" onClick={() => setEditingBenefitId(isEditing ? null : benefit.id)}>
                            {isEditing ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => removeBenefit(benefit.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      {isEditing && (
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          {renderBenefitConfigFields(benefit)}
                        </div>
                      )}
                    </div>
                  );
                })}

                {benefits.length === 0 && (
                  <div className="text-center py-12 text-gray-400">
                    <Gift className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p className="font-medium">No benefits created yet</p>
                    <p className="text-sm mt-1">Click "Add Benefit" to create your first benefit.</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">What Members Value Most</h4>
                  <p className="text-sm text-blue-800">
                    The most valued membership benefits are free shipping (78% of consumers), exclusive discounts (65%), and free products (54%).
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-amber-900 mb-1">ROI Example</h4>
                  <p className="text-sm text-amber-800">
                    A $29/month membership with 2 free decants ($15 value each) and 15% discount creates perceived value of $59+/month — a 2x perceived ROI.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">Create Membership Plans</CardTitle>
                    <CardDescription>Create your membership plans. Select which benefits to include in each plan and set the pricing.</CardDescription>
                  </div>
                  <Button onClick={() => setShowAddPlan(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Plan
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {showAddPlan && (
                  <div className="border-2 border-indigo-200 bg-indigo-50/30 rounded-xl p-5 space-y-4">
                    <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                      <Package className="w-4 h-4 text-indigo-600" />
                      New Plan
                    </h4>
                    <div>
                      <Label className="text-sm font-medium">Plan Name</Label>
                      <Input
                        value={planForm.name}
                        onChange={(e) => setPlanForm(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g., Premium"
                        className="mt-1"
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={planForm.isInviteOnly}
                          onCheckedChange={(checked) => setPlanForm(prev => ({ ...prev, isInviteOnly: checked }))}
                        />
                        <Label className="text-sm text-gray-600">Invite Only</Label>
                      </div>
                    </div>
                    {!planForm.isInviteOnly && (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium">Price</Label>
                          <div className="flex items-center gap-1 mt-1">
                            <span className="text-sm text-gray-500">$</span>
                            <Input
                              type="number"
                              value={planForm.price}
                              onChange={(e) => setPlanForm(prev => ({ ...prev, price: e.target.value }))}
                              placeholder="0 for free"
                              className="flex-1"
                            />
                          </div>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Billing Cycle</Label>
                          <Select value={planForm.billing} onValueChange={(v) => setPlanForm(prev => ({ ...prev, billing: v }))}>
                            <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="free">Free</SelectItem>
                              <SelectItem value="monthly">Monthly</SelectItem>
                              <SelectItem value="annual">Annual</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium">Trial Days (optional)</Label>
                        <Input
                          type="number"
                          value={planForm.trialDays}
                          onChange={(e) => setPlanForm(prev => ({ ...prev, trialDays: e.target.value }))}
                          placeholder="e.g., 14"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Max Members (optional)</Label>
                        <Input
                          type="number"
                          value={planForm.maxMembers}
                          onChange={(e) => setPlanForm(prev => ({ ...prev, maxMembers: e.target.value }))}
                          placeholder="Unlimited"
                          className="mt-1"
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button onClick={addPlan} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Create Plan
                      </Button>
                      <Button variant="outline" onClick={() => { setShowAddPlan(false); setPlanForm({ name: "", price: "", billing: "monthly", isInviteOnly: false, trialDays: "", maxMembers: "" }); }}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}

                {plans.map((plan) => {
                  const PlanIcon = plan.icon;
                  return (
                    <div
                      key={plan.id}
                      className={`border-2 rounded-xl p-5 transition-all ${
                        plan.enabled ? plan.borderColor + " " + plan.bgColor : "border-gray-200 bg-gray-50 opacity-70"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            plan.enabled ? plan.bgColor : "bg-gray-100"
                          }`}>
                            <PlanIcon className={`w-5 h-5 ${plan.enabled ? plan.color : "text-gray-400"}`} />
                          </div>
                          <div>
                            <h3 className={`font-bold text-lg ${plan.enabled ? "text-gray-900" : "text-gray-500"}`}>
                              {plan.name}
                            </h3>
                            <div className="flex items-center gap-2">
                              <span className={`text-sm font-semibold ${plan.enabled ? plan.color : "text-gray-400"}`}>
                                {getPriceDisplay(plan)}
                              </span>
                              {plan.billing !== "free" && !plan.isInviteOnly && plan.price !== "0" && (
                                <Badge variant="outline" className="text-xs">
                                  {plan.billing}
                                </Badge>
                              )}
                              {plan.isInviteOnly && (
                                <Badge variant="outline" className="text-xs bg-amber-100 text-amber-700 border-amber-300">
                                  Invite Only
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => removePlan(plan.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                          <Switch
                            checked={plan.enabled}
                            onCheckedChange={() => togglePlan(plan.id)}
                          />
                        </div>
                      </div>

                      {plan.enabled && (
                        <div className="mt-4 space-y-3">
                          {/* Mode toggle */}
                          <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg w-fit">
                            <button
                              type="button"
                              onClick={() => setPlanBenefitMode(prev => ({ ...prev, [plan.id]: 'standard' }))}
                              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${(planBenefitMode[plan.id] || 'standard') === 'standard' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                              Standard Benefits
                            </button>
                            <button
                              type="button"
                              onClick={() => setPlanBenefitMode(prev => ({ ...prev, [plan.id]: 'progressive' }))}
                              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${(planBenefitMode[plan.id] || 'standard') === 'progressive' ? 'bg-white shadow-sm text-violet-700' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                              <TrendingUp className="w-3.5 h-3.5" />
                              Progressive
                            </button>
                          </div>

                          {/* Standard mode */}
                          {(planBenefitMode[plan.id] || 'standard') === 'standard' && (
                            <div>
                              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Select Benefits</p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {benefits.map((benefit) => {
                                  const isIncluded = plan.benefitIds.includes(benefit.id);
                                  const BIcon = benefit.icon;
                                  return (
                                    <button
                                      key={benefit.id}
                                      type="button"
                                      onClick={() => togglePlanBenefit(plan.id, benefit.id)}
                                      className={`flex items-center gap-2 p-2.5 rounded-lg border text-left text-sm transition-all ${
                                        isIncluded
                                          ? "border-green-300 bg-green-50 text-green-800"
                                          : "border-gray-200 bg-white text-gray-500 hover:border-gray-300"
                                      }`}
                                    >
                                      {isIncluded ? (
                                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                      ) : (
                                        <div className="w-4 h-4 rounded-full border-2 border-gray-300 flex-shrink-0" />
                                      )}
                                      <BIcon className={`w-3.5 h-3.5 flex-shrink-0 ${isIncluded ? "text-green-600" : "text-gray-400"}`} />
                                      <span className="truncate">{getBenefitTitle(benefit)}</span>
                                    </button>
                                  );
                                })}
                              </div>
                              {plan.benefitIds.length === 0 && (
                                <p className="text-xs text-amber-600 mt-2 italic">No benefits selected — click to add benefits to this plan.</p>
                              )}
                            </div>
                          )}

                          {/* Progressive mode */}
                          {planBenefitMode[plan.id] === 'progressive' && (
                            <div className="space-y-3">
                              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Select or Build a Progression</p>

                              {/* Saved progressions list */}
                              {savedProgressions.length > 0 && (
                                <div className="space-y-2">
                                  {savedProgressions.map(prog => {
                                    const isSelected = planSelectedProgression[plan.id] === prog.id;
                                    const isBeingEdited = editingProgressionId === prog.id && showProgressionBuilder === plan.id;
                                    return (
                                      <div
                                        key={prog.id}
                                        className={`relative rounded-xl border-2 transition-all ${isBeingEdited ? 'border-violet-500 bg-violet-50/60' : isSelected ? 'border-violet-400 bg-violet-50' : 'border-gray-200 bg-white hover:border-violet-200'}`}
                                      >
                                        <button
                                          type="button"
                                          onClick={() => setPlanSelectedProgression(prev => ({ ...prev, [plan.id]: prog.id }))}
                                          className="w-full text-left p-3"
                                        >
                                          <div className="flex items-center justify-between mb-2 pr-16">
                                            <div className="flex items-center gap-2">
                                              {isSelected ? <CheckCircle className="w-4 h-4 text-violet-500 flex-shrink-0" /> : <div className="w-4 h-4 rounded-full border-2 border-gray-300 flex-shrink-0" />}
                                              <span className={`text-sm font-semibold ${isSelected ? 'text-violet-800' : 'text-gray-700'}`}>{prog.name}</span>
                                            </div>
                                            <span className="text-xs text-gray-400">{prog.steps.length} orders</span>
                                          </div>
                                          <div className="flex flex-wrap items-center gap-1 ml-6">
                                            {prog.steps.map((step, idx) => {
                                              const b = benefits.find(b => b.id === step.benefitId);
                                              const label = step.benefitId === 'custom' ? (step.customLabel || 'Custom') : (b ? getBenefitTitle(b) : '—');
                                              return (
                                                <div key={step.id} className="flex items-center gap-1">
                                                  <span className={`text-xs px-1.5 py-0.5 rounded-full border ${isSelected ? 'bg-white border-violet-200 text-violet-700' : 'bg-gray-50 border-gray-200 text-gray-600'}`}>
                                                    {step.orderNumber}: {label}
                                                  </span>
                                                  {idx < prog.steps.length - 1 && <ArrowRight className="w-3 h-3 text-gray-300 flex-shrink-0" />}
                                                </div>
                                              );
                                            })}
                                          </div>
                                        </button>
                                        <button
                                          type="button"
                                          onClick={(e) => { e.stopPropagation(); openProgressionEditor(prog, plan.id); }}
                                          className={`absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium transition-all ${isBeingEdited ? 'bg-violet-200 text-violet-800' : 'bg-gray-100 text-gray-500 hover:bg-violet-100 hover:text-violet-700'}`}
                                        >
                                          <Pencil className="w-3 h-3" /> Edit
                                        </button>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}

                              {/* Build new button */}
                              {showProgressionBuilder !== plan.id && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => openProgressionBuilder(plan.id)}
                                  className="border-violet-300 text-violet-700 hover:bg-violet-50"
                                >
                                  <Plus className="w-3.5 h-3.5 mr-1.5" />
                                  {savedProgressions.length > 0 ? 'Build Another Progression' : 'Build a Progression'}
                                </Button>
                              )}

                              {/* Inline builder */}
                              {showProgressionBuilder === plan.id && (
                                <div className="border-2 border-violet-200 bg-violet-50/40 rounded-xl p-4 space-y-4 animate-in fade-in duration-200">
                                  <div className="flex items-center justify-between">
                                    <h4 className="text-sm font-semibold text-violet-900 flex items-center gap-2">
                                      {editingProgressionId ? <Pencil className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                                      {editingProgressionId ? 'Edit Progression' : 'New Progression'}
                                    </h4>
                                    <Button variant="ghost" size="sm" className="h-7 text-gray-400 hover:text-gray-600" onClick={() => { setShowProgressionBuilder(null); setDraftSteps([]); setDraftProgressionName(""); setEditingProgressionId(null); }}>
                                      ✕
                                    </Button>
                                  </div>

                                  <div>
                                    <Label className="text-xs font-medium text-gray-700 mb-1 block">Progression Name</Label>
                                    <Input
                                      className="h-8 text-sm"
                                      value={draftProgressionName}
                                      onChange={(e) => setDraftProgressionName(e.target.value)}
                                      placeholder="e.g. New Member Journey, VIP Track…"
                                    />
                                  </div>

                                  {/* Steps */}
                                  <div className="space-y-2">
                                    {draftSteps.map((step, idx) => {
                                      const linkedBenefit = benefits.find(b => b.id === step.benefitId);
                                      const BenefitIcon = linkedBenefit?.icon || Gift;
                                      return (
                                        <div key={step.id} className="flex items-start gap-3">
                                          <div className="flex flex-col items-center gap-1 flex-shrink-0">
                                            <div className="w-8 h-8 rounded-full bg-violet-100 border-2 border-violet-300 flex items-center justify-center text-violet-700 font-bold text-xs">
                                              {step.orderNumber}
                                            </div>
                                            {idx < draftSteps.length - 1 && <div className="w-0.5 h-4 bg-violet-200" />}
                                          </div>
                                          <div className="flex-1 bg-white border border-gray-200 rounded-lg p-2.5 space-y-2">
                                            <div className="flex items-center justify-between">
                                              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Order #{step.orderNumber}</span>
                                              <Button variant="ghost" size="sm" className="h-5 w-5 p-0 text-red-400 hover:text-red-600" onClick={() => removeDraftStep(step.id)}>
                                                <Trash2 className="w-3 h-3" />
                                              </Button>
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                              <div>
                                                <Label className="text-[11px] text-gray-400 mb-1 block">Benefit</Label>
                                                <Select value={step.benefitId} onValueChange={(v) => {
                                                  updateDraftStep(step.id, "benefitId", v);
                                                  if (v !== 'custom') {
                                                    setStepInlineBenefitType(prev => { const n = { ...prev }; delete n[step.id]; return n; });
                                                    setStepInlineBenefitName(prev => { const n = { ...prev }; delete n[step.id]; return n; });
                                                  }
                                                }}>
                                                  <SelectTrigger className="h-7 text-xs"><SelectValue /></SelectTrigger>
                                                  <SelectContent>
                                                    {benefits.map(b => (
                                                      <SelectItem key={b.id} value={b.id}>{getBenefitTitle(b)}</SelectItem>
                                                    ))}
                                                    <SelectItem value="custom">✨ Create New Benefit</SelectItem>
                                                  </SelectContent>
                                                </Select>
                                              </div>
                                              {step.benefitId !== 'custom' && linkedBenefit && (
                                                <div className="flex items-center gap-1.5 bg-violet-50 border border-violet-100 rounded px-2 py-1">
                                                  <BenefitIcon className="w-3 h-3 text-violet-500 flex-shrink-0" />
                                                  <span className="text-[11px] text-violet-700 truncate">{getBenefitTitle(linkedBenefit)}</span>
                                                </div>
                                              )}
                                            </div>

                                            {/* Inline benefit creation form */}
                                            {step.benefitId === 'custom' && (
                                              <div className="mt-1 p-2.5 bg-indigo-50 border border-indigo-200 rounded-lg space-y-2">
                                                <p className="text-[11px] font-semibold text-indigo-700 flex items-center gap-1">
                                                  <Wand2 className="w-3 h-3" /> Create a new benefit
                                                </p>
                                                <div>
                                                  <Label className="text-[11px] text-gray-500 mb-1 block">Benefit Type</Label>
                                                  <Select
                                                    value={stepInlineBenefitType[step.id] || ""}
                                                    onValueChange={(v) => setStepInlineBenefitType(prev => ({ ...prev, [step.id]: v }))}
                                                  >
                                                    <SelectTrigger className="h-7 text-xs bg-white"><SelectValue placeholder="Choose type…" /></SelectTrigger>
                                                    <SelectContent>
                                                      {benefitTypeOptions.map(opt => {
                                                        const OptIcon = opt.icon;
                                                        return (
                                                          <SelectItem key={opt.value} value={opt.value}>
                                                            <span className="flex items-center gap-1.5">
                                                              <OptIcon className="w-3 h-3 text-indigo-500" />
                                                              {opt.label}
                                                            </span>
                                                          </SelectItem>
                                                        );
                                                      })}
                                                    </SelectContent>
                                                  </Select>
                                                </div>
                                                <div>
                                                  <Label className="text-[11px] text-gray-500 mb-1 block">Benefit Name</Label>
                                                  <Input
                                                    className="h-7 text-xs bg-white"
                                                    value={stepInlineBenefitName[step.id] || ""}
                                                    onChange={(e) => setStepInlineBenefitName(prev => ({ ...prev, [step.id]: e.target.value }))}
                                                    placeholder={stepInlineBenefitType[step.id] === 'exclusive_discount' ? 'e.g. 20% Member Discount' : stepInlineBenefitType[step.id] === 'free_samples' ? 'e.g. Monthly Decant Box' : 'e.g. Welcome Gift Box'}
                                                    onKeyDown={(e) => { if (e.key === 'Enter') createInlineBenefit(step.id, stepInlineBenefitType[step.id] || "", stepInlineBenefitName[step.id] || ""); }}
                                                  />
                                                </div>
                                                <div className="flex items-center gap-2">
                                                  <Button
                                                    size="sm"
                                                    className="h-6 text-[11px] bg-indigo-600 hover:bg-indigo-700 text-white px-2.5"
                                                    onClick={() => createInlineBenefit(step.id, stepInlineBenefitType[step.id] || "", stepInlineBenefitName[step.id] || "")}
                                                  >
                                                    <CheckCircle className="w-3 h-3 mr-1" /> Create & Use
                                                  </Button>
                                                  <span className="text-[10px] text-indigo-500">Also adds to your benefits library</span>
                                                </div>
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>

                                  <div className="flex items-center gap-2">
                                    <Button variant="outline" size="sm" onClick={addDraftStep} className="border-violet-300 text-violet-600 hover:bg-violet-50 h-8 text-xs">
                                      <Plus className="w-3 h-3 mr-1" /> Add Step
                                    </Button>
                                  </div>

                                  {/* Preview */}
                                  {draftSteps.length > 0 && (
                                    <div className="bg-white border border-violet-100 rounded-lg p-2.5">
                                      <p className="text-[11px] font-semibold text-violet-700 mb-1.5 flex items-center gap-1"><Hash className="w-3 h-3" /> Preview</p>
                                      <div className="flex flex-wrap items-center gap-1">
                                        {draftSteps.map((step, idx) => {
                                          const b = benefits.find(b => b.id === step.benefitId);
                                          const label = step.benefitId === 'custom' ? (stepInlineBenefitName[step.id] ? `New: ${stepInlineBenefitName[step.id]}` : '(creating…)') : (b ? getBenefitTitle(b) : '—');
                                          return (
                                            <div key={step.id} className="flex items-center gap-1">
                                              <span className="text-[11px] px-1.5 py-0.5 bg-violet-50 border border-violet-200 rounded-full text-violet-700">#{step.orderNumber} {label}</span>
                                              {idx < draftSteps.length - 1 && <ArrowRight className="w-3 h-3 text-violet-300" />}
                                            </div>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  )}

                                  <div className="flex items-center gap-2 pt-1 border-t border-violet-100">
                                    <Button size="sm" onClick={() => saveProgression(plan.id)} className="bg-violet-600 hover:bg-violet-700 text-white h-8 text-xs">
                                      <CheckCircle className="w-3.5 h-3.5 mr-1.5" />
                                      {editingProgressionId ? 'Save Changes' : 'Save & Use Progression'}
                                    </Button>
                                    <Button variant="ghost" size="sm" className="h-8 text-xs text-gray-500" onClick={() => { setShowProgressionBuilder(null); setDraftSteps([]); setDraftProgressionName(""); setEditingProgressionId(null); }}>
                                      Cancel
                                    </Button>
                                  </div>
                                </div>
                              )}

                              {!planSelectedProgression[plan.id] && savedProgressions.length > 0 && (
                                <p className="text-xs text-amber-600 italic">No progression selected — pick one above or build a new one.</p>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}

                {plans.length === 0 && (
                  <div className="text-center py-12 text-gray-400">
                    <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p className="font-medium">No plans created yet</p>
                    <p className="text-sm mt-1">Click "Add Plan" to create your first membership plan.</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">Plan Strategy</h4>
                  <p className="text-sm text-blue-800">
                    Most successful membership programs offer 3-4 plans. Include a free option to capture interest, then offer premium plans with increasing value to convert engaged customers.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-green-900 mb-1">Plan Overview</h4>
                  <div className="mt-2 space-y-2">
                    {enabledPlans.map((plan) => (
                      <div key={plan.id} className="flex items-center gap-3">
                        <div className="h-6 bg-indigo-200 rounded" style={{ width: `${Math.max(20, 100 - plans.indexOf(plan) * 25)}%` }}></div>
                        <span className="text-xs text-gray-600 whitespace-nowrap">
                          {plan.name} ({getPriceDisplay(plan)}) — {plan.benefitIds.length} benefits
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Customize Appearance</CardTitle>
                <CardDescription>Choose a theme and customize how your membership page looks to customers.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-sm font-medium mb-3 block">Quick Theme Picker</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {themes.map((theme) => (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => setSelectedTheme(theme.id)}
                        className={`p-4 rounded-xl border-2 transition-all text-left ${
                          selectedTheme === theme.id
                            ? "border-indigo-500 ring-2 ring-indigo-200 shadow-md"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div className={`h-16 rounded-lg mb-3 ${theme.bg}`} style={{
                          background: selectedTheme === theme.id
                            ? `linear-gradient(135deg, ${theme.secondary}, ${theme.accent})`
                            : undefined,
                        }}>
                          <div className="flex items-center justify-center h-full">
                            <div className="w-6 h-6 rounded-full" style={{ backgroundColor: theme.primary }}></div>
                          </div>
                        </div>
                        <h4 className="font-semibold text-sm text-gray-900">{theme.name}</h4>
                        <p className="text-xs text-gray-500 mt-0.5">{theme.description}</p>
                        <div className="flex items-center gap-1.5 mt-2">
                          <div className="w-4 h-4 rounded-full border" style={{ backgroundColor: theme.primary }}></div>
                          <div className="w-4 h-4 rounded-full border" style={{ backgroundColor: theme.secondary }}></div>
                          <div className="w-4 h-4 rounded-full border" style={{ backgroundColor: theme.accent }}></div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <Label htmlFor="heroBanner" className="text-sm font-medium">Hero Banner Text</Label>
                  <Input
                    id="heroBanner"
                    value={heroBannerText}
                    onChange={(e) => setHeroBannerText(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ctaText" className="text-sm font-medium">CTA Button Text</Label>
                    <Input
                      id="ctaText"
                      value={ctaButtonText}
                      onChange={(e) => setCtaButtonText(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="ctaColor" className="text-sm font-medium">CTA Button Color</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <input
                        type="color"
                        id="ctaColor"
                        value={ctaButtonColor}
                        onChange={(e) => setCtaButtonColor(e.target.value)}
                        className="w-10 h-10 rounded border cursor-pointer"
                      />
                      <Input
                        value={ctaButtonColor}
                        onChange={(e) => setCtaButtonColor(e.target.value)}
                        className="flex-1"
                        placeholder="#B8860B"
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <Label className="text-sm font-medium mb-3 block">
                    <Eye className="w-4 h-4 inline mr-1" />
                    Preview
                  </Label>
                  <div
                    className="rounded-xl border-2 border-gray-200 overflow-hidden"
                    style={{
                      background: selectedTheme === "dark_elegance"
                        ? "linear-gradient(135deg, #1A1A1A, #000)"
                        : selectedTheme === "midnight_blue"
                        ? "linear-gradient(135deg, #0A1628, #1A2744)"
                        : selectedTheme === "rose_petal"
                        ? "linear-gradient(135deg, #FFF0F3, #FFE4E9)"
                        : "linear-gradient(135deg, #FFFDF7, #F5F0E8)",
                    }}
                  >
                    <div className="p-8 text-center">
                      <Crown
                        className="w-10 h-10 mx-auto mb-3"
                        style={{ color: activeTheme.primary }}
                      />
                      <h3
                        className="text-xl font-bold mb-1"
                        style={{ color: selectedTheme === "dark_elegance" || selectedTheme === "midnight_blue" ? activeTheme.primary : "#1A1A1A" }}
                      >
                        {heroBannerText}
                      </h3>
                      <p
                        className="text-sm mb-4 opacity-70"
                        style={{ color: selectedTheme === "dark_elegance" || selectedTheme === "midnight_blue" ? "#ccc" : "#666" }}
                      >
                        {programTagline}
                      </p>
                      <button
                        type="button"
                        className="px-6 py-2 rounded-full text-white font-semibold text-sm shadow-md"
                        style={{ backgroundColor: ctaButtonColor }}
                      >
                        {ctaButtonText}
                      </button>

                      <div className="mt-6 flex justify-center gap-3">
                        {enabledPlans.slice(0, 3).map((plan) => (
                          <div
                            key={plan.id}
                            className="px-4 py-2 rounded-lg text-xs font-medium"
                            style={{
                              backgroundColor: selectedTheme === "dark_elegance" || selectedTheme === "midnight_blue"
                                ? "rgba(255,255,255,0.1)"
                                : "rgba(0,0,0,0.05)",
                              color: selectedTheme === "dark_elegance" || selectedTheme === "midnight_blue" ? "#ddd" : "#333",
                            }}
                          >
                            {plan.name} · {getPriceDisplay(plan)}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">Design Best Practice</h4>
                  <p className="text-sm text-blue-800">
                    Your membership page is the first impression. Luxury brands use clean layouts, premium imagery, and gold accents to communicate exclusivity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 5 && !isLaunched && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Launch & Review</CardTitle>
                <CardDescription>Review your membership program configuration before going live.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Program Identity</h4>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Name</span>
                          <span className="text-sm font-semibold text-gray-900">{programName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Theme</span>
                          <span className="text-sm font-semibold text-gray-900">{activeTheme.name}</span>
                        </div>
                        <Separator />
                        <p className="text-xs text-gray-500 italic">{programTagline}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Active Plans ({enabledPlans.length})</h4>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                        {enabledPlans.map((plan) => {
                          const PlanIcon = plan.icon;
                          return (
                            <div key={plan.id} className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <PlanIcon className={`w-4 h-4 ${plan.color}`} />
                                <span className="text-sm font-medium text-gray-900">{plan.name}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-xs">
                                  {getPriceDisplay(plan)}
                                </Badge>
                                <span className="text-xs text-gray-400">{plan.benefitIds.length} benefits</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Benefits Library ({benefits.length})</h4>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex flex-wrap gap-2">
                          {benefits.map((b) => (
                            <Badge key={b.id} variant="secondary" className="text-xs">
                              {b.name}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Plan Summary</h4>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                        {enabledPlans.map((plan) => (
                          <div key={plan.id} className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">{plan.name}</span>
                            <span className="text-xs text-gray-500">
                              {getPriceDisplay(plan)} · {plan.benefitIds.length} benefits
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">Program Status</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Toggle to make your membership program live for customers.
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-sm font-semibold ${isActive ? "text-green-600" : "text-gray-400"}`}>
                        {isActive ? "Active" : "Inactive"}
                      </span>
                      <Switch
                        checked={isActive}
                        onCheckedChange={setIsActive}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-center pt-2">
                  <Button
                    onClick={handleLaunch}
                    disabled={!isActive}
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-10 py-3 text-lg shadow-lg"
                    size="lg"
                  >
                    <Rocket className="w-5 h-5 mr-2" />
                    Launch Membership Program
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">After Launch</h4>
                  <p className="text-sm text-blue-800">
                    You can always adjust your membership program from the Settings and Plans pages after launching.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 5 && isLaunched && (
          <div className="space-y-6">
            <Card className="border-2 border-green-200">
              <CardContent className="pt-10 pb-10">
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mx-auto">
                    <PartyPopper className="w-10 h-10 text-green-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Congratulations!</h2>
                  <p className="text-lg text-gray-600 max-w-md mx-auto">
                    <strong>{programName}</strong> is now live! Your membership program is ready to start building an exclusive community.
                  </p>

                  <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto pt-4">
                    <div className="bg-indigo-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-indigo-700">{enabledPlans.length}</div>
                      <div className="text-xs text-indigo-600">Active Plans</div>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-purple-700">{benefits.length}</div>
                      <div className="text-xs text-purple-600">Benefits</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-green-700">Live</div>
                      <div className="text-xs text-green-600">Status</div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-center gap-3">
                    <Link to="/memberships">
                      <Button variant="outline">
                        <Settings className="w-4 h-4 mr-2" />
                        Manage Program
                      </Button>
                    </Link>
                    <Link to="/memberships">
                      <Button className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
                        <Users className="w-4 h-4 mr-2" />
                        View Members
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {!(currentStep === 5 && isLaunched) && (
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 1}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>

            {currentStep < 5 && (
              <Button
                onClick={handleNext}
                className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        )}
      </div>
      </>
  );
}