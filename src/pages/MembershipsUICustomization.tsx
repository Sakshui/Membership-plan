import { useState } from "react";
import { Link } from "react-router-dom";
import { useToast } from "@src/context/ToastContext";
import { Card, CardContent, CardHeader, CardTitle } from "@src/components/ui/card";
import { Button } from "@src/components/ui/button";
import { Badge } from "@src/components/ui/badge";
import { Input } from "@src/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@src/components/ui/select";
import { Switch } from "@src/components/ui/switch";
import { Separator } from "@src/components/ui/separator";
import { Label } from "@src/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@src/components/ui/tabs";
import { Textarea } from "@src/components/ui/textarea";
import HeadingSection from "@src/components/layouts/HeadingSection";
import {
  Palette,
  Save,
  RotateCcw,
  Eye,
  Sparkles,
  Crown,
  Star,
  HelpCircle,
  Shield,
  CreditCard,
  Award,
  Quote,
  CheckCircle,
  Users,
  Layout,
  Type,
  ExternalLink
} from "lucide-react";

const defaultState = {
  theme: {
    preset: "light-luxury",
    bgColor: "#FFFFFF",
    accentColor: "#D4AF37",
    textColor: "#1A1A1A",
    ctaButtonColor: "#D4AF37",
    ctaButtonTextColor: "#FFFFFF",
    fontFamily: "playfair",
    borderRadius: "8",
    cardStyle: "elevated",
  },
  hero: {
    headline: "Join the ÉLITE Members Club",
    subtitle: "Unlock exclusive fragrances, complimentary decants & VIP experiences",
    ctaText: "Become a Member",
    bgStyle: "gradient",
    gradientStart: "#1A1A1A",
    gradientEnd: "#D4AF37",
    showSparkle: true,
    layout: "centered",
  },
  benefits: {
    title: "Why Join?",
    displayStyle: "grid",
    count: "6",
    showIcons: true,
    iconStyle: "gradient-circle",
    cardBgColor: "#FAFAF5",
    showDescriptions: true,
  },
  pricing: {
    title: "Choose Your Membership",
    cardStyle: "luxury",
    highlightPopular: true,
    popularPlan: "gold",
    showOriginalPrice: true,
    ctaTextSilver: "Get Started",
    ctaTextGold: "Join Now",
    ctaTextPlatinum: "Go Premium",
    showComparison: true,
    borderColorSilver: "#C0C0C0",
    borderColorGold: "#D4AF37",
    borderColorPlatinum: "#E5E4E2",
    showMemberCount: true,
  },
  testimonials: {
    show: true,
    title: "What Our Members Say",
    displayStyle: "carousel",
    count: "3",
    showRatings: true,
    showTierBadge: true,
    bgColor: "#FAF9F6",
  },
  faq: {
    show: true,
    title: "Frequently Asked Questions",
    style: "accordion",
    visibleCount: "5",
    bgColor: "#FFFFFF",
  },
  footer: {
    showCta: true,
    headline: "Ready to Unlock Your Premium Perks?",
    ctaText: "Join Now",
    bgStyle: "gradient",
    showNoFeesBadge: true,
    showTrustBadges: true,
  },
};

interface MembershipsUICustomizationProps {
    children?: React.ReactElement | React.ReactElement[]; // typed as element(s)
}


export default function MembershipsUICustomization({ children }: MembershipsUICustomizationProps) {
  const { showToast } = useToast();
  const [settings, setSettings] = useState(defaultState);

  const updateTheme = (field: string, value: string | boolean) => {
    setSettings(prev => ({ ...prev, theme: { ...prev.theme, [field]: value } }));
  };
  const updateHero = (field: string, value: string | boolean) => {
    setSettings(prev => ({ ...prev, hero: { ...prev.hero, [field]: value } }));
  };
  const updateBenefits = (field: string, value: string | boolean) => {
    setSettings(prev => ({ ...prev, benefits: { ...prev.benefits, [field]: value } }));
  };
  const updatePricing = (field: string, value: string | boolean) => {
    setSettings(prev => ({ ...prev, pricing: { ...prev.pricing, [field]: value } }));
  };
  const updateTestimonials = (field: string, value: string | boolean) => {
    setSettings(prev => ({ ...prev, testimonials: { ...prev.testimonials, [field]: value } }));
  };
  const updateFaq = (field: string, value: string | boolean) => {
    setSettings(prev => ({ ...prev, faq: { ...prev.faq, [field]: value } }));
  };
  const updateFooter = (field: string, value: string | boolean) => {
    setSettings(prev => ({ ...prev, footer: { ...prev.footer, [field]: value } }));
  };

  const applyPreset = (preset: string) => {
    switch (preset) {
      case "light-luxury":
        setSettings(prev => ({
          ...prev,
          theme: { ...prev.theme, preset, bgColor: "#FFFFFF", accentColor: "#D4AF37", textColor: "#1A1A1A", ctaButtonColor: "#D4AF37", ctaButtonTextColor: "#FFFFFF" },
        }));
        break;
      case "dark-elegance":
        setSettings(prev => ({
          ...prev,
          theme: { ...prev.theme, preset, bgColor: "#0A0A0A", accentColor: "#D4AF37", textColor: "#FFFFFF", ctaButtonColor: "#D4AF37", ctaButtonTextColor: "#0A0A0A" },
        }));
        break;
      case "rose-petal":
        setSettings(prev => ({
          ...prev,
          theme: { ...prev.theme, preset, bgColor: "#FFF0F5", accentColor: "#B76E79", textColor: "#2D2D2D", ctaButtonColor: "#B76E79", ctaButtonTextColor: "#FFFFFF" },
        }));
        break;
      case "midnight-blue":
        setSettings(prev => ({
          ...prev,
          theme: { ...prev.theme, preset, bgColor: "#0F172A", accentColor: "#C0C0C0", textColor: "#F8FAFC", ctaButtonColor: "#C0C0C0", ctaButtonTextColor: "#0F172A" },
        }));
        break;
    }
  };

  const handleSave = () => {
    showToast("Changes Saved", "Your UI customization settings have been saved successfully.", "success");
  };

  const handleReset = () => {
    setSettings(defaultState);
    showToast("Reset Complete", "All settings have been reset to defaults.", "info");
  };

  const themePresets = [
    { id: "light-luxury", name: "Light Luxury", desc: "White bg, gold accents, serif fonts", colors: ["#FFFFFF", "#D4AF37", "#1A1A1A"] },
    { id: "dark-elegance", name: "Dark Elegance", desc: "Black bg, gold accents, modern fonts", colors: ["#0A0A0A", "#D4AF37", "#FFFFFF"] },
    { id: "rose-petal", name: "Rose Petal", desc: "Blush bg, rose gold accents", colors: ["#FFF0F5", "#B76E79", "#2D2D2D"] },
    { id: "midnight-blue", name: "Midnight Blue", desc: "Navy bg, silver accents", colors: ["#0F172A", "#C0C0C0", "#F8FAFC"] },
  ];

  const getBorderRadiusValue = () => {
    return settings.theme.borderRadius + "px";
  };

  const getCardStyleClasses = () => {
    switch (settings.theme.cardStyle) {
      case "flat": return "";
      case "elevated": return "shadow-lg";
      case "bordered": return "border-2";
      case "glass": return "backdrop-blur-md bg-opacity-80";
      default: return "shadow-lg";
    }
  };

  return (
    <>
      <div className="axentraos-page-container">
              <HeadingSection heading="UI Customization" subheading="Customize the look and feel of your customer-facing membership page" props={children}>
                  <>
                      <div className="flex items-center gap-3">
                          <Link to="/customer-facing-membership">
                              <Button variant="outline" className="gap-2">
                                  <Eye className="w-4 h-4" />
                                  Preview Page
                              </Button>
                          </Link>
                          <Button onClick={handleSave} className="gap-2 bg-purple-600 hover:bg-purple-700">
                              <Save className="w-4 h-4" />
                              Save Changes
                          </Button>
                          <Button variant="outline" onClick={handleReset} className="gap-2">
                              <RotateCcw className="w-4 h-4" />
                              Reset to Defaults
                          </Button>
                      </div>
                  </>
              </HeadingSection>

        {/* <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/memberships/setup" className="hover:text-gray-700">Memberships</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">UI Customization</span>
        </div>

        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Palette className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">UI Customization</h1>
                <p className="text-gray-500 mt-1">Customize the look and feel of your customer-facing membership page</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/customer-facing-membership">
              <Button variant="outline" className="gap-2">
                <Eye className="w-4 h-4" />
                Preview Page
              </Button>
            </Link>
            <Button onClick={handleSave} className="gap-2 bg-purple-600 hover:bg-purple-700">
              <Save className="w-4 h-4" />
              Save Changes
            </Button>
            <Button variant="outline" onClick={handleReset} className="gap-2">
              <RotateCcw className="w-4 h-4" />
              Reset to Defaults
            </Button>
          </div>
        </div> */}
              <main className="axentraos-main-container">
                  <div className="grid grid-cols-5 gap-6">
                      <div className="col-span-3">
                          <Tabs defaultValue="theme" className="space-y-4">
                              <TabsList className="grid grid-cols-7 w-full">
                                  <TabsTrigger value="theme" className="text-xs">Theme</TabsTrigger>
                                  <TabsTrigger value="hero" className="text-xs">Hero Section</TabsTrigger>
                                  <TabsTrigger value="benefits" className="text-xs">Benefits</TabsTrigger>
                                  <TabsTrigger value="pricing" className="text-xs">Pricing Cards</TabsTrigger>
                                  <TabsTrigger value="testimonials" className="text-xs">Testimonials</TabsTrigger>
                                  <TabsTrigger value="faq" className="text-xs">FAQ</TabsTrigger>
                                  <TabsTrigger value="footer" className="text-xs">Footer</TabsTrigger>
                              </TabsList>

                              <TabsContent value="theme" className="space-y-6">
                                  <Card>
                                      <CardHeader>
                                          <CardTitle className="text-lg flex items-center gap-2">
                                              <Palette className="w-5 h-5" />
                                              Theme Presets
                                          </CardTitle>
                                      </CardHeader>
                                      <CardContent>
                                          <div className="grid grid-cols-2 gap-4">
                                              {themePresets.map((preset) => (
                                                  <div
                                                      key={preset.id}
                                                      onClick={() => applyPreset(preset.id)}
                                                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md ${settings.theme.preset === preset.id ? "border-purple-500 bg-purple-50" : "border-gray-200 hover:border-gray-300"
                                                          }`}
                                                  >
                                                      <div className="flex items-center gap-2 mb-2">
                                                          <span className="font-medium text-sm">{preset.name}</span>
                                                          {settings.theme.preset === preset.id && <Badge className="bg-purple-100 text-purple-700 text-xs">Active</Badge>}
                                                      </div>
                                                      <p className="text-xs text-gray-500 mb-3">{preset.desc}</p>
                                                      <div className="flex gap-2">
                                                          {preset.colors.map((color, i) => (
                                                              <div key={i} className="w-8 h-8 rounded-full border border-gray-300" style={{ backgroundColor: color }} />
                                                          ))}
                                                      </div>
                                                  </div>
                                              ))}
                                          </div>
                                      </CardContent>
                                  </Card>

                                  <Card>
                                      <CardHeader>
                                          <CardTitle className="text-lg">Custom Colors</CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-4">
                                          <div className="grid grid-cols-2 gap-4">
                                              <div className="space-y-2">
                                                  <Label>Primary Background Color</Label>
                                                  <div className="flex gap-2">
                                                      <input type="color" value={settings.theme.bgColor} onChange={(e) => updateTheme("bgColor", e.target.value)} className="w-10 h-10 rounded cursor-pointer border" />
                                                      <Input value={settings.theme.bgColor} onChange={(e) => updateTheme("bgColor", e.target.value)} className="flex-1" />
                                                  </div>
                                              </div>
                                              <div className="space-y-2">
                                                  <Label>Accent/Highlight Color</Label>
                                                  <div className="flex gap-2">
                                                      <input type="color" value={settings.theme.accentColor} onChange={(e) => updateTheme("accentColor", e.target.value)} className="w-10 h-10 rounded cursor-pointer border" />
                                                      <Input value={settings.theme.accentColor} onChange={(e) => updateTheme("accentColor", e.target.value)} className="flex-1" />
                                                  </div>
                                              </div>
                                              <div className="space-y-2">
                                                  <Label>Text Color</Label>
                                                  <div className="flex gap-2">
                                                      <input type="color" value={settings.theme.textColor} onChange={(e) => updateTheme("textColor", e.target.value)} className="w-10 h-10 rounded cursor-pointer border" />
                                                      <Input value={settings.theme.textColor} onChange={(e) => updateTheme("textColor", e.target.value)} className="flex-1" />
                                                  </div>
                                              </div>
                                              <div className="space-y-2">
                                                  <Label>CTA Button Color</Label>
                                                  <div className="flex gap-2">
                                                      <input type="color" value={settings.theme.ctaButtonColor} onChange={(e) => updateTheme("ctaButtonColor", e.target.value)} className="w-10 h-10 rounded cursor-pointer border" />
                                                      <Input value={settings.theme.ctaButtonColor} onChange={(e) => updateTheme("ctaButtonColor", e.target.value)} className="flex-1" />
                                                  </div>
                                              </div>
                                              <div className="space-y-2">
                                                  <Label>CTA Button Text Color</Label>
                                                  <div className="flex gap-2">
                                                      <input type="color" value={settings.theme.ctaButtonTextColor} onChange={(e) => updateTheme("ctaButtonTextColor", e.target.value)} className="w-10 h-10 rounded cursor-pointer border" />
                                                      <Input value={settings.theme.ctaButtonTextColor} onChange={(e) => updateTheme("ctaButtonTextColor", e.target.value)} className="flex-1" />
                                                  </div>
                                              </div>
                                          </div>
                                      </CardContent>
                                  </Card>

                                  <Card>
                                      <CardHeader>
                                          <CardTitle className="text-lg flex items-center gap-2">
                                              <Type className="w-5 h-5" />
                                              Typography & Styling
                                          </CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-4">
                                          <div className="space-y-2">
                                              <Label>Font Family</Label>
                                              <Select value={settings.theme.fontFamily} onValueChange={(v) => updateTheme("fontFamily", v)}>
                                                  <SelectTrigger>
                                                      <SelectValue />
                                                  </SelectTrigger>
                                                  <SelectContent>
                                                      <SelectItem value="playfair">Serif: Playfair Display</SelectItem>
                                                      <SelectItem value="inter">Sans-serif: Inter</SelectItem>
                                                      <SelectItem value="cormorant">Modern: Cormorant Garamond</SelectItem>
                                                      <SelectItem value="didot">Classic: Didot</SelectItem>
                                                  </SelectContent>
                                              </Select>
                                          </div>
                                          <div className="space-y-2">
                                              <Label>Border Radius</Label>
                                              <Select value={settings.theme.borderRadius} onValueChange={(v) => updateTheme("borderRadius", v)}>
                                                  <SelectTrigger>
                                                      <SelectValue />
                                                  </SelectTrigger>
                                                  <SelectContent>
                                                      <SelectItem value="0">Sharp (0px)</SelectItem>
                                                      <SelectItem value="4">Subtle (4px)</SelectItem>
                                                      <SelectItem value="8">Rounded (8px)</SelectItem>
                                                      <SelectItem value="16">Pill (16px)</SelectItem>
                                                  </SelectContent>
                                              </Select>
                                          </div>
                                          <div className="space-y-2">
                                              <Label>Card Style</Label>
                                              <Select value={settings.theme.cardStyle} onValueChange={(v) => updateTheme("cardStyle", v)}>
                                                  <SelectTrigger>
                                                      <SelectValue />
                                                  </SelectTrigger>
                                                  <SelectContent>
                                                      <SelectItem value="flat">Flat</SelectItem>
                                                      <SelectItem value="elevated">Elevated</SelectItem>
                                                      <SelectItem value="bordered">Bordered</SelectItem>
                                                      <SelectItem value="glass">Glass</SelectItem>
                                                  </SelectContent>
                                              </Select>
                                          </div>
                                      </CardContent>
                                  </Card>
                              </TabsContent>

                              <TabsContent value="hero" className="space-y-6">
                                  <Card>
                                      <CardHeader>
                                          <CardTitle className="text-lg flex items-center gap-2">
                                              <Crown className="w-5 h-5" />
                                              Hero Section
                                          </CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-4">
                                          <div className="space-y-2">
                                              <Label>Hero Headline</Label>
                                              <Input value={settings.hero.headline} onChange={(e) => updateHero("headline", e.target.value)} />
                                          </div>
                                          <div className="space-y-2">
                                              <Label>Hero Subtitle</Label>
                                              <Textarea value={settings.hero.subtitle} onChange={(e) => updateHero("subtitle", e.target.value)} rows={3} />
                                          </div>
                                          <div className="space-y-2">
                                              <Label>CTA Button Text</Label>
                                              <Input value={settings.hero.ctaText} onChange={(e) => updateHero("ctaText", e.target.value)} />
                                          </div>
                                          <Separator />
                                          <div className="space-y-2">
                                              <Label>Hero Background Style</Label>
                                              <Select value={settings.hero.bgStyle} onValueChange={(v) => updateHero("bgStyle", v)}>
                                                  <SelectTrigger>
                                                      <SelectValue />
                                                  </SelectTrigger>
                                                  <SelectContent>
                                                      <SelectItem value="gradient">Gradient</SelectItem>
                                                      <SelectItem value="solid">Solid</SelectItem>
                                                      <SelectItem value="image">Image</SelectItem>
                                                  </SelectContent>
                                              </Select>
                                          </div>
                                          {settings.hero.bgStyle === "gradient" && (
                                              <div className="grid grid-cols-2 gap-4">
                                                  <div className="space-y-2">
                                                      <Label>Gradient Start Color</Label>
                                                      <div className="flex gap-2">
                                                          <input type="color" value={settings.hero.gradientStart} onChange={(e) => updateHero("gradientStart", e.target.value)} className="w-10 h-10 rounded cursor-pointer border" />
                                                          <Input value={settings.hero.gradientStart} onChange={(e) => updateHero("gradientStart", e.target.value)} className="flex-1" />
                                                      </div>
                                                  </div>
                                                  <div className="space-y-2">
                                                      <Label>Gradient End Color</Label>
                                                      <div className="flex gap-2">
                                                          <input type="color" value={settings.hero.gradientEnd} onChange={(e) => updateHero("gradientEnd", e.target.value)} className="w-10 h-10 rounded cursor-pointer border" />
                                                          <Input value={settings.hero.gradientEnd} onChange={(e) => updateHero("gradientEnd", e.target.value)} className="flex-1" />
                                                      </div>
                                                  </div>
                                              </div>
                                          )}
                                          <Separator />
                                          <div className="flex items-center justify-between">
                                              <div>
                                                  <Label>Show Sparkle/Shimmer Animation</Label>
                                                  <p className="text-xs text-gray-500">Adds a subtle shimmer effect to the hero</p>
                                              </div>
                                              <Switch checked={settings.hero.showSparkle as boolean} onCheckedChange={(v) => updateHero("showSparkle", v)} />
                                          </div>
                                          <div className="space-y-2">
                                              <Label>Hero Layout</Label>
                                              <Select value={settings.hero.layout} onValueChange={(v) => updateHero("layout", v)}>
                                                  <SelectTrigger>
                                                      <SelectValue />
                                                  </SelectTrigger>
                                                  <SelectContent>
                                                      <SelectItem value="centered">Centered</SelectItem>
                                                      <SelectItem value="left-aligned">Left-aligned</SelectItem>
                                                      <SelectItem value="split">Split (text left, image right)</SelectItem>
                                                  </SelectContent>
                                              </Select>
                                          </div>
                                      </CardContent>
                                  </Card>
                              </TabsContent>

                              <TabsContent value="benefits" className="space-y-6">
                                  <Card>
                                      <CardHeader>
                                          <CardTitle className="text-lg flex items-center gap-2">
                                              <Award className="w-5 h-5" />
                                              Benefits Section
                                          </CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-4">
                                          <div className="space-y-2">
                                              <Label>Section Title</Label>
                                              <Input value={settings.benefits.title} onChange={(e) => updateBenefits("title", e.target.value)} />
                                          </div>
                                          <div className="space-y-2">
                                              <Label>Display Style</Label>
                                              <Select value={settings.benefits.displayStyle} onValueChange={(v) => updateBenefits("displayStyle", v)}>
                                                  <SelectTrigger>
                                                      <SelectValue />
                                                  </SelectTrigger>
                                                  <SelectContent>
                                                      <SelectItem value="grid">Grid Cards</SelectItem>
                                                      <SelectItem value="icon-list">Icon List</SelectItem>
                                                      <SelectItem value="alternating">Alternating Rows</SelectItem>
                                                  </SelectContent>
                                              </Select>
                                          </div>
                                          <div className="space-y-2">
                                              <Label>Number of Benefits to Show</Label>
                                              <Select value={settings.benefits.count} onValueChange={(v) => updateBenefits("count", v)}>
                                                  <SelectTrigger>
                                                      <SelectValue />
                                                  </SelectTrigger>
                                                  <SelectContent>
                                                      <SelectItem value="4">4</SelectItem>
                                                      <SelectItem value="6">6</SelectItem>
                                                      <SelectItem value="8">8</SelectItem>
                                                  </SelectContent>
                                              </Select>
                                          </div>
                                          <Separator />
                                          <div className="flex items-center justify-between">
                                              <div>
                                                  <Label>Show Benefit Icons</Label>
                                                  <p className="text-xs text-gray-500">Display icons alongside each benefit</p>
                                              </div>
                                              <Switch checked={settings.benefits.showIcons as boolean} onCheckedChange={(v) => updateBenefits("showIcons", v)} />
                                          </div>
                                          {settings.benefits.showIcons && (
                                              <div className="space-y-2">
                                                  <Label>Icon Style</Label>
                                                  <Select value={settings.benefits.iconStyle} onValueChange={(v) => updateBenefits("iconStyle", v)}>
                                                      <SelectTrigger>
                                                          <SelectValue />
                                                      </SelectTrigger>
                                                      <SelectContent>
                                                          <SelectItem value="outlined">Outlined</SelectItem>
                                                          <SelectItem value="filled">Filled</SelectItem>
                                                          <SelectItem value="gradient-circle">Gradient Circle</SelectItem>
                                                      </SelectContent>
                                                  </Select>
                                              </div>
                                          )}
                                          <div className="space-y-2">
                                              <Label>Benefit Card Background Color</Label>
                                              <div className="flex gap-2">
                                                  <input type="color" value={settings.benefits.cardBgColor} onChange={(e) => updateBenefits("cardBgColor", e.target.value)} className="w-10 h-10 rounded cursor-pointer border" />
                                                  <Input value={settings.benefits.cardBgColor} onChange={(e) => updateBenefits("cardBgColor", e.target.value)} className="flex-1" />
                                              </div>
                                          </div>
                                          <div className="flex items-center justify-between">
                                              <div>
                                                  <Label>Show Benefit Descriptions</Label>
                                                  <p className="text-xs text-gray-500">Show detailed descriptions under each benefit</p>
                                              </div>
                                              <Switch checked={settings.benefits.showDescriptions as boolean} onCheckedChange={(v) => updateBenefits("showDescriptions", v)} />
                                          </div>
                                      </CardContent>
                                  </Card>
                              </TabsContent>

                              <TabsContent value="pricing" className="space-y-6">
                                  <Card>
                                      <CardHeader>
                                          <CardTitle className="text-lg flex items-center gap-2">
                                              <CreditCard className="w-5 h-5" />
                                              Pricing Cards
                                          </CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-4">
                                          <div className="space-y-2">
                                              <Label>Section Title</Label>
                                              <Input value={settings.pricing.title} onChange={(e) => updatePricing("title", e.target.value)} />
                                          </div>
                                          <div className="space-y-2">
                                              <Label>Card Style</Label>
                                              <Select value={settings.pricing.cardStyle} onValueChange={(v) => updatePricing("cardStyle", v)}>
                                                  <SelectTrigger>
                                                      <SelectValue />
                                                  </SelectTrigger>
                                                  <SelectContent>
                                                      <SelectItem value="minimal">Minimal</SelectItem>
                                                      <SelectItem value="featured">Featured</SelectItem>
                                                      <SelectItem value="luxury">Luxury</SelectItem>
                                                      <SelectItem value="comparison">Comparison Table</SelectItem>
                                                  </SelectContent>
                                              </Select>
                                          </div>
                                          <Separator />
                                          <div className="flex items-center justify-between">
                                              <div>
                                                  <Label>Highlight "Most Popular" Plan</Label>
                                                  <p className="text-xs text-gray-500">Add a badge to the most popular plan</p>
                                              </div>
                                              <Switch checked={settings.pricing.highlightPopular as boolean} onCheckedChange={(v) => updatePricing("highlightPopular", v)} />
                                          </div>
                                          {settings.pricing.highlightPopular && (
                                              <div className="space-y-2">
                                                  <Label>Which Plan to Highlight</Label>
                                                  <Select value={settings.pricing.popularPlan} onValueChange={(v) => updatePricing("popularPlan", v)}>
                                                      <SelectTrigger>
                                                          <SelectValue />
                                                      </SelectTrigger>
                                                      <SelectContent>
                                                          <SelectItem value="silver">Silver</SelectItem>
                                                          <SelectItem value="gold">Gold</SelectItem>
                                                          <SelectItem value="platinum">Platinum</SelectItem>
                                                      </SelectContent>
                                                  </Select>
                                              </div>
                                          )}
                                          <div className="flex items-center justify-between">
                                              <div>
                                                  <Label>Show Original Price (Strikethrough)</Label>
                                                  <p className="text-xs text-gray-500">Display the original price crossed out</p>
                                              </div>
                                              <Switch checked={settings.pricing.showOriginalPrice as boolean} onCheckedChange={(v) => updatePricing("showOriginalPrice", v)} />
                                          </div>
                                          <Separator />
                                          <div className="space-y-3">
                                              <Label className="font-medium">CTA Button Text per Plan</Label>
                                              <div className="grid grid-cols-3 gap-3">
                                                  <div className="space-y-1">
                                                      <Label className="text-xs text-gray-500">Silver</Label>
                                                      <Input value={settings.pricing.ctaTextSilver} onChange={(e) => updatePricing("ctaTextSilver", e.target.value)} />
                                                  </div>
                                                  <div className="space-y-1">
                                                      <Label className="text-xs text-gray-500">Gold</Label>
                                                      <Input value={settings.pricing.ctaTextGold} onChange={(e) => updatePricing("ctaTextGold", e.target.value)} />
                                                  </div>
                                                  <div className="space-y-1">
                                                      <Label className="text-xs text-gray-500">Platinum</Label>
                                                      <Input value={settings.pricing.ctaTextPlatinum} onChange={(e) => updatePricing("ctaTextPlatinum", e.target.value)} />
                                                  </div>
                                              </div>
                                          </div>
                                          <div className="flex items-center justify-between">
                                              <div>
                                                  <Label>Show Feature Comparison Below Cards</Label>
                                                  <p className="text-xs text-gray-500">Display a detailed feature comparison table</p>
                                              </div>
                                              <Switch checked={settings.pricing.showComparison as boolean} onCheckedChange={(v) => updatePricing("showComparison", v)} />
                                          </div>
                                          <Separator />
                                          <div className="space-y-3">
                                              <Label className="font-medium">Card Border Color per Plan</Label>
                                              <div className="grid grid-cols-3 gap-3">
                                                  <div className="space-y-1">
                                                      <Label className="text-xs text-gray-500">Silver</Label>
                                                      <div className="flex gap-2">
                                                          <input type="color" value={settings.pricing.borderColorSilver} onChange={(e) => updatePricing("borderColorSilver", e.target.value)} className="w-8 h-8 rounded cursor-pointer border" />
                                                          <Input value={settings.pricing.borderColorSilver} onChange={(e) => updatePricing("borderColorSilver", e.target.value)} className="flex-1" />
                                                      </div>
                                                  </div>
                                                  <div className="space-y-1">
                                                      <Label className="text-xs text-gray-500">Gold</Label>
                                                      <div className="flex gap-2">
                                                          <input type="color" value={settings.pricing.borderColorGold} onChange={(e) => updatePricing("borderColorGold", e.target.value)} className="w-8 h-8 rounded cursor-pointer border" />
                                                          <Input value={settings.pricing.borderColorGold} onChange={(e) => updatePricing("borderColorGold", e.target.value)} className="flex-1" />
                                                      </div>
                                                  </div>
                                                  <div className="space-y-1">
                                                      <Label className="text-xs text-gray-500">Platinum</Label>
                                                      <div className="flex gap-2">
                                                          <input type="color" value={settings.pricing.borderColorPlatinum} onChange={(e) => updatePricing("borderColorPlatinum", e.target.value)} className="w-8 h-8 rounded cursor-pointer border" />
                                                          <Input value={settings.pricing.borderColorPlatinum} onChange={(e) => updatePricing("borderColorPlatinum", e.target.value)} className="flex-1" />
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>
                                          <div className="flex items-center justify-between">
                                              <div>
                                                  <Label>Show Member Count per Plan</Label>
                                                  <p className="text-xs text-gray-500">Display how many members are on each plan</p>
                                              </div>
                                              <Switch checked={settings.pricing.showMemberCount as boolean} onCheckedChange={(v) => updatePricing("showMemberCount", v)} />
                                          </div>
                                      </CardContent>
                                  </Card>
                              </TabsContent>

                              <TabsContent value="testimonials" className="space-y-6">
                                  <Card>
                                      <CardHeader>
                                          <CardTitle className="text-lg flex items-center gap-2">
                                              <Quote className="w-5 h-5" />
                                              Testimonials
                                          </CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-4">
                                          <div className="flex items-center justify-between">
                                              <div>
                                                  <Label>Show Testimonials Section</Label>
                                                  <p className="text-xs text-gray-500">Display member testimonials on the page</p>
                                              </div>
                                              <Switch checked={settings.testimonials.show as boolean} onCheckedChange={(v) => updateTestimonials("show", v)} />
                                          </div>
                                          {settings.testimonials.show && (
                                              <>
                                                  <div className="space-y-2">
                                                      <Label>Section Title</Label>
                                                      <Input value={settings.testimonials.title} onChange={(e) => updateTestimonials("title", e.target.value)} />
                                                  </div>
                                                  <div className="space-y-2">
                                                      <Label>Display Style</Label>
                                                      <Select value={settings.testimonials.displayStyle} onValueChange={(v) => updateTestimonials("displayStyle", v)}>
                                                          <SelectTrigger>
                                                              <SelectValue />
                                                          </SelectTrigger>
                                                          <SelectContent>
                                                              <SelectItem value="carousel">Carousel</SelectItem>
                                                              <SelectItem value="grid">Grid</SelectItem>
                                                              <SelectItem value="masonry">Masonry</SelectItem>
                                                          </SelectContent>
                                                      </Select>
                                                  </div>
                                                  <div className="space-y-2">
                                                      <Label>Number of Testimonials</Label>
                                                      <Select value={settings.testimonials.count} onValueChange={(v) => updateTestimonials("count", v)}>
                                                          <SelectTrigger>
                                                              <SelectValue />
                                                          </SelectTrigger>
                                                          <SelectContent>
                                                              <SelectItem value="3">3</SelectItem>
                                                              <SelectItem value="4">4</SelectItem>
                                                              <SelectItem value="6">6</SelectItem>
                                                          </SelectContent>
                                                      </Select>
                                                  </div>
                                                  <Separator />
                                                  <div className="flex items-center justify-between">
                                                      <div>
                                                          <Label>Show Star Ratings</Label>
                                                          <p className="text-xs text-gray-500">Display star ratings on testimonials</p>
                                                      </div>
                                                      <Switch checked={settings.testimonials.showRatings as boolean} onCheckedChange={(v) => updateTestimonials("showRatings", v)} />
                                                  </div>
                                                  <div className="flex items-center justify-between">
                                                      <div>
                                                          <Label>Show Member Plan Badge</Label>
                                                          <p className="text-xs text-gray-500">Show which plan the member belongs to</p>
                                                      </div>
                                                      <Switch checked={settings.testimonials.showTierBadge as boolean} onCheckedChange={(v) => updateTestimonials("showTierBadge", v)} />
                                                  </div>
                                                  <div className="space-y-2">
                                                      <Label>Background Color</Label>
                                                      <div className="flex gap-2">
                                                          <input type="color" value={settings.testimonials.bgColor} onChange={(e) => updateTestimonials("bgColor", e.target.value)} className="w-10 h-10 rounded cursor-pointer border" />
                                                          <Input value={settings.testimonials.bgColor} onChange={(e) => updateTestimonials("bgColor", e.target.value)} className="flex-1" />
                                                      </div>
                                                  </div>
                                              </>
                                          )}
                                      </CardContent>
                                  </Card>
                              </TabsContent>

                              <TabsContent value="faq" className="space-y-6">
                                  <Card>
                                      <CardHeader>
                                          <CardTitle className="text-lg flex items-center gap-2">
                                              <HelpCircle className="w-5 h-5" />
                                              FAQ Section
                                          </CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-4">
                                          <div className="flex items-center justify-between">
                                              <div>
                                                  <Label>Show FAQ Section</Label>
                                                  <p className="text-xs text-gray-500">Display frequently asked questions</p>
                                              </div>
                                              <Switch checked={settings.faq.show as boolean} onCheckedChange={(v) => updateFaq("show", v)} />
                                          </div>
                                          {settings.faq.show && (
                                              <>
                                                  <div className="space-y-2">
                                                      <Label>Section Title</Label>
                                                      <Input value={settings.faq.title} onChange={(e) => updateFaq("title", e.target.value)} />
                                                  </div>
                                                  <div className="space-y-2">
                                                      <Label>FAQ Style</Label>
                                                      <Select value={settings.faq.style} onValueChange={(v) => updateFaq("style", v)}>
                                                          <SelectTrigger>
                                                              <SelectValue />
                                                          </SelectTrigger>
                                                          <SelectContent>
                                                              <SelectItem value="accordion">Accordion</SelectItem>
                                                              <SelectItem value="card-grid">Card Grid</SelectItem>
                                                              <SelectItem value="two-column">Two Column</SelectItem>
                                                          </SelectContent>
                                                      </Select>
                                                  </div>
                                                  <div className="space-y-2">
                                                      <Label>Number of Visible FAQs</Label>
                                                      <Select value={settings.faq.visibleCount} onValueChange={(v) => updateFaq("visibleCount", v)}>
                                                          <SelectTrigger>
                                                              <SelectValue />
                                                          </SelectTrigger>
                                                          <SelectContent>
                                                              <SelectItem value="5">5</SelectItem>
                                                              <SelectItem value="8">8</SelectItem>
                                                              <SelectItem value="10">10</SelectItem>
                                                          </SelectContent>
                                                      </Select>
                                                  </div>
                                                  <div className="space-y-2">
                                                      <Label>FAQ Background Color</Label>
                                                      <div className="flex gap-2">
                                                          <input type="color" value={settings.faq.bgColor} onChange={(e) => updateFaq("bgColor", e.target.value)} className="w-10 h-10 rounded cursor-pointer border" />
                                                          <Input value={settings.faq.bgColor} onChange={(e) => updateFaq("bgColor", e.target.value)} className="flex-1" />
                                                      </div>
                                                  </div>
                                              </>
                                          )}
                                      </CardContent>
                                  </Card>
                              </TabsContent>

                              <TabsContent value="footer" className="space-y-6">
                                  <Card>
                                      <CardHeader>
                                          <CardTitle className="text-lg flex items-center gap-2">
                                              <Layout className="w-5 h-5" />
                                              Footer CTA Section
                                          </CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-4">
                                          <div className="flex items-center justify-between">
                                              <div>
                                                  <Label>Show CTA Footer Section</Label>
                                                  <p className="text-xs text-gray-500">Display a call-to-action in the footer</p>
                                              </div>
                                              <Switch checked={settings.footer.showCta as boolean} onCheckedChange={(v) => updateFooter("showCta", v)} />
                                          </div>
                                          {settings.footer.showCta && (
                                              <>
                                                  <div className="space-y-2">
                                                      <Label>Footer Headline</Label>
                                                      <Input value={settings.footer.headline} onChange={(e) => updateFooter("headline", e.target.value)} />
                                                  </div>
                                                  <div className="space-y-2">
                                                      <Label>Footer CTA Button Text</Label>
                                                      <Input value={settings.footer.ctaText} onChange={(e) => updateFooter("ctaText", e.target.value)} />
                                                  </div>
                                                  <div className="space-y-2">
                                                      <Label>Footer Background Style</Label>
                                                      <Select value={settings.footer.bgStyle} onValueChange={(v) => updateFooter("bgStyle", v)}>
                                                          <SelectTrigger>
                                                              <SelectValue />
                                                          </SelectTrigger>
                                                          <SelectContent>
                                                              <SelectItem value="gradient">Gradient</SelectItem>
                                                              <SelectItem value="solid">Solid</SelectItem>
                                                          </SelectContent>
                                                      </Select>
                                                  </div>
                                                  <Separator />
                                                  <div className="flex items-center justify-between">
                                                      <div>
                                                          <Label>Show "No Hidden Fees" Badge</Label>
                                                          <p className="text-xs text-gray-500">Displays a trust badge for no hidden fees</p>
                                                      </div>
                                                      <Switch checked={settings.footer.showNoFeesBadge as boolean} onCheckedChange={(v) => updateFooter("showNoFeesBadge", v)} />
                                                  </div>
                                                  <div className="flex items-center justify-between">
                                                      <div>
                                                          <Label>Show Trust Badges</Label>
                                                          <p className="text-xs text-gray-500">Secure payment, money-back guarantee, etc.</p>
                                                      </div>
                                                      <Switch checked={settings.footer.showTrustBadges as boolean} onCheckedChange={(v) => updateFooter("showTrustBadges", v)} />
                                                  </div>
                                              </>
                                          )}
                                      </CardContent>
                                  </Card>
                              </TabsContent>
                          </Tabs>
                      </div>

                      <div className="col-span-2">
                          <Card className="sticky top-6">
                              <CardHeader className="flex flex-row items-center justify-between pb-3">
                                  <CardTitle className="text-lg flex items-center gap-2">
                                      <Eye className="w-5 h-5" />
                                      Live Preview
                                  </CardTitle>
                                  <Link to="/customer-facing-membership">
                                      <Button variant="outline" size="sm" className="gap-1 text-xs">
                                          <ExternalLink className="w-3 h-3" />
                                          Full Page Preview
                                      </Button>
                                  </Link>
                              </CardHeader>
                              <CardContent>
                                  <div className="border rounded-lg overflow-hidden" style={{ height: "700px" }}>
                                      <div
                                          className="origin-top-left overflow-y-auto"
                                          style={{
                                              transform: "scale(0.48)",
                                              transformOrigin: "top left",
                                              width: "208.33%",
                                              height: "208.33%",
                                          }}
                                      >
                                          <div style={{ backgroundColor: settings.theme.bgColor, color: settings.theme.textColor, fontFamily: settings.theme.fontFamily === "playfair" ? "'Playfair Display', serif" : settings.theme.fontFamily === "inter" ? "'Inter', sans-serif" : settings.theme.fontFamily === "cormorant" ? "'Cormorant Garamond', serif" : "'Didot', serif" }}>
                                              <div
                                                  className="relative py-20 px-8"
                                                  style={{
                                                      background: settings.hero.bgStyle === "gradient"
                                                          ? `linear-gradient(135deg, ${settings.hero.gradientStart}, ${settings.hero.gradientEnd})`
                                                          : settings.theme.bgColor,
                                                      textAlign: settings.hero.layout === "centered" ? "center" : "left",
                                                  }}
                                              >
                                                  {settings.hero.showSparkle && (
                                                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                                          <Sparkles className="absolute top-8 right-16 w-6 h-6 opacity-30 animate-pulse" style={{ color: settings.theme.accentColor }} />
                                                          <Sparkles className="absolute bottom-12 left-20 w-4 h-4 opacity-20 animate-pulse" style={{ color: settings.theme.accentColor, animationDelay: "0.5s" }} />
                                                      </div>
                                                  )}
                                                  <div className={settings.hero.layout === "split" ? "flex items-center gap-8" : ""}>
                                                      <div className={settings.hero.layout === "split" ? "flex-1" : ""}>
                                                          <h1 className="text-4xl font-bold mb-4" style={{ color: settings.hero.bgStyle === "gradient" ? "#FFFFFF" : settings.theme.textColor }}>
                                                              {settings.hero.headline}
                                                          </h1>
                                                          <p className="text-xl mb-8 opacity-90" style={{ color: settings.hero.bgStyle === "gradient" ? "#FFFFFF" : settings.theme.textColor }}>
                                                              {settings.hero.subtitle}
                                                          </p>
                                                          <button
                                                              className="px-8 py-3 font-semibold text-lg transition-all hover:opacity-90"
                                                              style={{
                                                                  backgroundColor: settings.theme.ctaButtonColor,
                                                                  color: settings.theme.ctaButtonTextColor,
                                                                  borderRadius: getBorderRadiusValue(),
                                                                  border: "none",
                                                              }}
                                                          >
                                                              {settings.hero.ctaText}
                                                          </button>
                                                      </div>
                                                      {settings.hero.layout === "split" && (
                                                          <div className="flex-1 flex items-center justify-center">
                                                              <div className="w-48 h-48 rounded-full flex items-center justify-center" style={{ backgroundColor: settings.theme.accentColor + "20" }}>
                                                                  <Crown className="w-24 h-24" style={{ color: settings.theme.accentColor }} />
                                                              </div>
                                                          </div>
                                                      )}
                                                  </div>
                                              </div>

                                              <div className="py-16 px-8">
                                                  <h2 className="text-3xl font-bold text-center mb-10" style={{ color: settings.theme.textColor }}>
                                                      {settings.benefits.title}
                                                  </h2>
                                                  <div className={`grid gap-6 ${settings.benefits.displayStyle === "grid" ? "grid-cols-3" : settings.benefits.displayStyle === "icon-list" ? "grid-cols-1 max-w-xl mx-auto" : "grid-cols-1"}`}>
                                                      {[
                                                          { icon: <Crown className="w-6 h-6" />, title: "Exclusive Access", desc: "Early access to new collections and limited editions" },
                                                          { icon: <Star className="w-6 h-6" />, title: "Member Rewards", desc: "Earn points on every purchase and redeem for perks" },
                                                          { icon: <Award className="w-6 h-6" />, title: "VIP Events", desc: "Invitations to private events and product launches" },
                                                      ].slice(0, Math.min(3, parseInt(settings.benefits.count))).map((benefit, i) => (
                                                          <div
                                                              key={i}
                                                              className={`p-6 ${getCardStyleClasses()} ${settings.benefits.displayStyle === "alternating" && i % 2 !== 0 ? "flex-row-reverse" : ""}`}
                                                              style={{
                                                                  backgroundColor: settings.benefits.cardBgColor,
                                                                  borderRadius: getBorderRadiusValue(),
                                                                  borderColor: settings.theme.accentColor + "40",
                                                              }}
                                                          >
                                                              {settings.benefits.showIcons && (
                                                                  <div
                                                                      className={`mb-3 inline-flex items-center justify-center ${settings.benefits.iconStyle === "gradient-circle" ? "w-12 h-12 rounded-full" : settings.benefits.iconStyle === "filled" ? "w-10 h-10 rounded-lg" : ""
                                                                          }`}
                                                                      style={{
                                                                          backgroundColor: settings.benefits.iconStyle !== "outlined" ? settings.theme.accentColor + "20" : "transparent",
                                                                          color: settings.theme.accentColor,
                                                                      }}
                                                                  >
                                                                      {benefit.icon}
                                                                  </div>
                                                              )}
                                                              <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                                                              {settings.benefits.showDescriptions && <p className="text-sm opacity-70">{benefit.desc}</p>}
                                                          </div>
                                                      ))}
                                                  </div>
                                              </div>

                                              <div className="py-16 px-8" style={{ backgroundColor: settings.theme.bgColor }}>
                                                  <h2 className="text-3xl font-bold text-center mb-10" style={{ color: settings.theme.textColor }}>
                                                      {settings.pricing.title}
                                                  </h2>
                                                  <div className="grid grid-cols-3 gap-6">
                                                      {[
                                                          { name: "Silver", price: "$9.99", original: "$14.99", members: "1,284", border: settings.pricing.borderColorSilver, cta: settings.pricing.ctaTextSilver, key: "silver" },
                                                          { name: "Gold", price: "$19.99", original: "$29.99", members: "2,456", border: settings.pricing.borderColorGold, cta: settings.pricing.ctaTextGold, key: "gold" },
                                                          { name: "Platinum", price: "$39.99", original: "$59.99", members: "892", border: settings.pricing.borderColorPlatinum, cta: settings.pricing.ctaTextPlatinum, key: "platinum" },
                                                      ].map((tier) => (
                                                          <div
                                                              key={tier.key}
                                                              className={`p-6 relative ${getCardStyleClasses()}`}
                                                              style={{
                                                                  borderRadius: getBorderRadiusValue(),
                                                                  border: `2px solid ${tier.border}`,
                                                                  backgroundColor: settings.theme.bgColor,
                                                                  transform: settings.pricing.highlightPopular && settings.pricing.popularPlan === tier.key ? "scale(1.05)" : "scale(1)",
                                                              }}
                                                          >
                                                              {settings.pricing.highlightPopular && settings.pricing.popularPlan === tier.key && (
                                                                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                                                      <Badge style={{ backgroundColor: settings.theme.accentColor, color: settings.theme.ctaButtonTextColor }} className="text-xs px-3">
                                                                          Most Popular
                                                                      </Badge>
                                                                  </div>
                                                              )}
                                                              <h3 className="text-xl font-bold mb-2" style={{ color: tier.border }}>{tier.name}</h3>
                                                              <div className="mb-4">
                                                                  {settings.pricing.showOriginalPrice && (
                                                                      <span className="text-sm line-through opacity-50 mr-2">{tier.original}</span>
                                                                  )}
                                                                  <span className="text-3xl font-bold" style={{ color: settings.theme.textColor }}>{tier.price}</span>
                                                                  <span className="text-sm opacity-60">/mo</span>
                                                              </div>
                                                              {settings.pricing.showMemberCount && (
                                                                  <p className="text-xs opacity-50 mb-4 flex items-center gap-1">
                                                                      <Users className="w-3 h-3" /> {tier.members} members
                                                                  </p>
                                                              )}
                                                              <div className="space-y-2 mb-6">
                                                                  {["Feature 1", "Feature 2", "Feature 3"].map((f, i) => (
                                                                      <div key={i} className="flex items-center gap-2 text-sm">
                                                                          <CheckCircle className="w-4 h-4" style={{ color: settings.theme.accentColor }} />
                                                                          <span>{f}</span>
                                                                      </div>
                                                                  ))}
                                                              </div>
                                                              <button
                                                                  className="w-full py-2 font-semibold transition-all hover:opacity-90"
                                                                  style={{
                                                                      backgroundColor: settings.theme.ctaButtonColor,
                                                                      color: settings.theme.ctaButtonTextColor,
                                                                      borderRadius: getBorderRadiusValue(),
                                                                      border: "none",
                                                                  }}
                                                              >
                                                                  {tier.cta}
                                                              </button>
                                                          </div>
                                                      ))}
                                                  </div>
                                              </div>

                                              {settings.testimonials.show && (
                                                  <div className="py-16 px-8" style={{ backgroundColor: settings.testimonials.bgColor }}>
                                                      <h2 className="text-3xl font-bold text-center mb-10" style={{ color: settings.theme.textColor }}>
                                                          {settings.testimonials.title}
                                                      </h2>
                                                      <div className={`grid gap-6 ${settings.testimonials.displayStyle === "grid" || settings.testimonials.displayStyle === "masonry" ? "grid-cols-3" : "grid-cols-1 max-w-2xl mx-auto"}`}>
                                                          {[
                                                              { name: "Sarah M.", tier: "Gold", text: "The exclusive access to new collections is amazing. Worth every penny!", rating: 5 },
                                                              { name: "James K.", tier: "Platinum", text: "VIP events are incredible. I feel truly valued as a member.", rating: 5 },
                                                              { name: "Emily R.", tier: "Silver", text: "Great rewards program. Already earned back my membership cost!", rating: 4 },
                                                          ].slice(0, parseInt(settings.testimonials.count)).map((t, i) => (
                                                              <div
                                                                  key={i}
                                                                  className={`p-6 ${getCardStyleClasses()}`}
                                                                  style={{
                                                                      backgroundColor: settings.theme.bgColor,
                                                                      borderRadius: getBorderRadiusValue(),
                                                                      borderColor: settings.theme.accentColor + "30",
                                                                  }}
                                                              >
                                                                  {settings.testimonials.showRatings && (
                                                                      <div className="flex gap-1 mb-3">
                                                                          {Array.from({ length: t.rating }).map((_, si) => (
                                                                              <Star key={si} className="w-4 h-4 fill-current" style={{ color: settings.theme.accentColor }} />
                                                                          ))}
                                                                      </div>
                                                                  )}
                                                                  <p className="text-sm mb-4 italic opacity-80">"{t.text}"</p>
                                                                  <div className="flex items-center justify-between">
                                                                      <span className="font-semibold text-sm">{t.name}</span>
                                                                      {settings.testimonials.showTierBadge && (
                                                                          <Badge variant="outline" className="text-xs" style={{ borderColor: settings.theme.accentColor, color: settings.theme.accentColor }}>
                                                                              {t.tier}
                                                                          </Badge>
                                                                      )}
                                                                  </div>
                                                              </div>
                                                          ))}
                                                      </div>
                                                  </div>
                                              )}

                                              {settings.faq.show && (
                                                  <div className="py-16 px-8" style={{ backgroundColor: settings.faq.bgColor }}>
                                                      <h2 className="text-3xl font-bold text-center mb-10" style={{ color: settings.theme.textColor }}>
                                                          {settings.faq.title}
                                                      </h2>
                                                      <div className={`max-w-2xl mx-auto space-y-4 ${settings.faq.style === "two-column" ? "grid grid-cols-2 gap-4 space-y-0" : settings.faq.style === "card-grid" ? "grid grid-cols-2 gap-4 space-y-0" : ""}`}>
                                                          {[
                                                              { q: "How do I join?", a: "Simply choose a plan and complete the sign-up process." },
                                                              { q: "Can I cancel anytime?", a: "Yes, you can cancel your membership at any time." },
                                                              { q: "What payment methods are accepted?", a: "We accept all major credit cards and PayPal." },
                                                          ].slice(0, Math.min(3, parseInt(settings.faq.visibleCount))).map((faq, i) => (
                                                              <div
                                                                  key={i}
                                                                  className={`p-4 ${getCardStyleClasses()}`}
                                                                  style={{
                                                                      backgroundColor: settings.theme.bgColor,
                                                                      borderRadius: getBorderRadiusValue(),
                                                                      borderColor: settings.theme.accentColor + "20",
                                                                  }}
                                                              >
                                                                  <div className="flex items-center gap-2 mb-2">
                                                                      <HelpCircle className="w-4 h-4" style={{ color: settings.theme.accentColor }} />
                                                                      <span className="font-semibold text-sm">{faq.q}</span>
                                                                  </div>
                                                                  <p className="text-sm opacity-70 pl-6">{faq.a}</p>
                                                              </div>
                                                          ))}
                                                      </div>
                                                  </div>
                                              )}

                                              {settings.footer.showCta && (
                                                  <div
                                                      className="py-16 px-8 text-center"
                                                      style={{
                                                          background: settings.footer.bgStyle === "gradient"
                                                              ? `linear-gradient(135deg, ${settings.hero.gradientStart}, ${settings.hero.gradientEnd})`
                                                              : settings.theme.accentColor,
                                                      }}
                                                  >
                                                      <h2 className="text-3xl font-bold mb-6 text-white">{settings.footer.headline}</h2>
                                                      <button
                                                          className="px-10 py-4 font-semibold text-lg transition-all hover:opacity-90"
                                                          style={{
                                                              backgroundColor: settings.theme.ctaButtonColor,
                                                              color: settings.theme.ctaButtonTextColor,
                                                              borderRadius: getBorderRadiusValue(),
                                                              border: "none",
                                                          }}
                                                      >
                                                          {settings.footer.ctaText}
                                                      </button>
                                                      <div className="flex items-center justify-center gap-6 mt-8">
                                                          {settings.footer.showNoFeesBadge && (
                                                              <div className="flex items-center gap-2 text-white opacity-80">
                                                                  <CheckCircle className="w-4 h-4" />
                                                                  <span className="text-sm">No Hidden Fees</span>
                                                              </div>
                                                          )}
                                                          {settings.footer.showTrustBadges && (
                                                              <>
                                                                  <div className="flex items-center gap-2 text-white opacity-80">
                                                                      <Shield className="w-4 h-4" />
                                                                      <span className="text-sm">Secure Payment</span>
                                                                  </div>
                                                                  <div className="flex items-center gap-2 text-white opacity-80">
                                                                      <Award className="w-4 h-4" />
                                                                      <span className="text-sm">Money-Back Guarantee</span>
                                                                  </div>
                                                              </>
                                                          )}
                                                      </div>
                                                  </div>
                                              )}
                                          </div>
                                      </div>
                                  </div>
                              </CardContent>
                          </Card>
                      </div>
                  </div>
              </main>
          </div>
    </>
  );
}