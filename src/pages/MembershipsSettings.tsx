import { useState } from "react";
// import { Link } from "react-router-dom";
import { useToast } from "@src/context/ToastContext";
import { Card, CardContent, CardHeader, CardTitle } from "@src/components/ui/card";
import { Button } from "@src/components/ui/button";
import { Badge } from "@src/components/ui/badge";
import { Input } from "@src/components/ui/input";
import { Textarea } from "@src/components/ui/textarea";
import { Switch } from "@src/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@src/components/ui/select";
import { Separator } from "@src/components/ui/separator";
import { Label } from "@src/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@src/components/ui/tabs";
import HeadingSection from "@src/components/layouts/HeadingSection";
import {
    Save,
    RotateCcw,
    CreditCard,
    Users,
    Globe,
    Bell,
    Mail,
    Smartphone,
    Shield,
    Database,
    Code,
    Download,
    Upload,
    Copy,
    CheckCircle,
    Eye,
    EyeOff,
    Zap,
    FlaskConical,
    Plus,
    RefreshCw} from "lucide-react";
import { Checkbox } from "@src/components/ui/checkbox";

interface MembershipsSettingsProps {
    children?: React.ReactElement | React.ReactElement[]; // typed as element(s)
}

export default function MembershipsSettings({ children }: MembershipsSettingsProps) {
    const { showToast } = useToast();
    const [activeTab, setActiveTab] = useState("general");
    const [showApiKey, setShowApiKey] = useState(false);

    const [programInfo, setProgramInfo] = useState({
        name: "Premium Membership Program",
        description: "Exclusive membership program offering tiered benefits, rewards, and special access to our valued customers.",
        isActive: true,
        currency: "USD",
        timezone: "America/New_York",
    });

    const [billing, setBilling] = useState({
        autoRenewal: true,
        gracePeriod: "7",
        proration: true,
        taxHandling: "exclusive",
        refundPolicy: "prorated",
    });

    const [memberLimits, setMemberLimits] = useState({
        maxPerTier: "",
        waitlist: true,
        minCommitment: "none",
    });

    const [customerFacing, setCustomerFacing] = useState({
        showPage: true,
        urlSlug: "membership",
        metaTitle: "Join Our Membership Program",
        metaDescription: "Unlock exclusive benefits, rewards, and special access with our premium membership plans.",
        showPricing: true,
        showComparison: true,
        showTestimonials: true,
        showFaq: true,
    });

    const [promoDisplay, setPromoDisplay] = useState({
        showOnHomepage: true,
        showBadgeOnProducts: true,
        bannerText: "Become a member and save up to 25% on every order!",
        ctaText: "Join Now",
        popularPlan: "gold",
        showMemberCount: true,
    });

    const [memberPortal, setMemberPortal] = useState({
        selfServiceTierChange: true,
        showBenefitsDashboard: true,
        allowPause: true,
        showPointsBalance: true,
        allowGifting: false,
    });

    const [emailNotifications, setEmailNotifications] = useState({
        welcome: true,
        renewalReminder: "7",
        paymentConfirmation: true,
        tierUpgrade: true,
        benefitsReminder: "monthly",
        expirationWarning: true,
        winBack: true,
    });

    const [smsNotifications, setSmsNotifications] = useState({
        enabled: false,
        welcome: false,
        renewalReminder: false,
        specialOffers: false,
    });

    const [inAppNotifications, setInAppNotifications] = useState({
        newBenefit: true,
        pointsMilestone: true,
        tierUpgrade: true,
    });

    const [integrations, setIntegrations] = useState({
        emailMarketing: true,
        smsMarketing: false,
        loyaltySync: true,
        whatsapp: false,
        crmSync: true,
    });

    const [webhooks, setWebhooks] = useState({
        url: "https://api.yourstore.com/webhooks/membership",
        events: {
            memberCreated: true,
            memberUpgraded: true,
            memberCancelled: true,
            paymentCompleted: true,
            benefitRedeemed: false,
        },
    });

    const [dataSync, setDataSync] = useState({
        frequency: "realtime",
        lastSync: "2026-02-16T10:34:00Z",
    });

    const [advanced, setAdvanced] = useState({
        dataRetention: "2years",
        gdprCompliance: true,
        duplicateDetection: true,
        suspiciousAlerts: true,
        abuseThreshold: "5",
        ipRestrictions: false,
        abTesting: false,
        resultsTracking: false,
    });

    const apiKey = "mbr_live_sk_1a2b3c4d5e6f7g8h9i0j";

    const handleSave = () => {
        showToast("Settings saved", "Your membership settings have been updated successfully.", "success");
    };

    const handleReset = () => {
        showToast("Settings reset", "All settings have been restored to their default values.", "info");
    };

    const handleCopyApiKey = () => {
        navigator.clipboard.writeText(apiKey);
        showToast("Copied", "API key copied to clipboard.", "success");
    };

    const handleTestWebhook = () => {
        showToast("Webhook test sent", "A test event has been sent to your webhook URL.", "info");
    };

    const handleForceSync = () => {
        showToast("Sync initiated", "Data synchronization has been started.", "info");
    };

    return (
        <>
            <div className="axentraos-page-container">
                <HeadingSection heading="Settings" subheading="Configure your membership program settings and preferences." props={children} >
                    <>
                        <div className="flex items-center gap-3">
                            <Button variant="outline" onClick={handleReset}>
                                <RotateCcw className="h-4 w-4 mr-2" />
                                Reset to Defaults
                            </Button>
                            <Button onClick={handleSave}>
                                <Save className="h-4 w-4 mr-2" />
                                Save Changes
                            </Button>
                        </div></>
                </HeadingSection>

                {/* <div className="flex items-center text-sm text-gray-500 mb-1">
          <Link to="/memberships/setup" className="hover:text-gray-700">Memberships</Link>
          <ChevronRight className="h-4 w-4 mx-1" />
          <span className="text-gray-900 font-medium">Settings</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Settings className="h-6 w-6 text-gray-700" />
              <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
            </div>
            <p className="text-gray-600 mt-1">Configure your membership program settings and preferences</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={handleReset}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset to Defaults
            </Button>
            <Button onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div> */}

                <main className="axentraos-main-container">
                    <Tabs value={activeTab} onValueChange={setActiveTab}>
                        <TabsList className="grid w-full grid-cols-5">
                            <TabsTrigger value="general">General</TabsTrigger>
                            <TabsTrigger value="customer-facing">Customer-Facing</TabsTrigger>
                            <TabsTrigger value="notifications">Notifications</TabsTrigger>
                            <TabsTrigger value="integrations">Integrations</TabsTrigger>
                            <TabsTrigger value="advanced">Advanced</TabsTrigger>
                        </TabsList>

                        <TabsContent value="general" className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 py-4">
                                        <Globe className="h-5 w-5 text-blue-600" />
                                        Program Information
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="space-y-2">
                                        <Label>Program Name</Label>
                                        <Input
                                            value={programInfo.name}
                                            onChange={(e) => setProgramInfo({ ...programInfo, name: e.target.value })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Program Description</Label>
                                        <Textarea
                                            value={programInfo.description}
                                            onChange={(e) => setProgramInfo({ ...programInfo, description: e.target.value })}
                                            rows={3}
                                        />
                                    </div>

                                    <Separator />

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Program Status</Label>
                                            <p className="text-sm text-gray-500">
                                                {programInfo.isActive
                                                    ? "Your membership program is live and accepting new members"
                                                    : "Your membership program is currently inactive and hidden from customers"}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Badge variant={programInfo.isActive ? "default" : "secondary"}>
                                                {programInfo.isActive ? "Active" : "Inactive"}
                                            </Badge>
                                            <Switch
                                                checked={programInfo.isActive}
                                                onCheckedChange={(checked) => setProgramInfo({ ...programInfo, isActive: checked })}
                                            />
                                        </div>
                                    </div>

                                    <Separator />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label>Currency</Label>
                                            <Select value={programInfo.currency} onValueChange={(v) => setProgramInfo({ ...programInfo, currency: v })}>
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="USD">USD - US Dollar</SelectItem>
                                                    <SelectItem value="EUR">EUR - Euro</SelectItem>
                                                    <SelectItem value="GBP">GBP - British Pound</SelectItem>
                                                    <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                                                    <SelectItem value="AUD">AUD - Australian Dollar</SelectItem>
                                                    <SelectItem value="INR">INR - Indian Rupee</SelectItem>
                                                    <SelectItem value="JPY">JPY - Japanese Yen</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        <div className="space-y-2">
                                            <Label>Timezone</Label>
                                            <Select value={programInfo.timezone} onValueChange={(v) => setProgramInfo({ ...programInfo, timezone: v })}>
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                                                    <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                                                    <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                                                    <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                                                    <SelectItem value="Europe/London">Greenwich Mean Time (GMT)</SelectItem>
                                                    <SelectItem value="Europe/Paris">Central European Time (CET)</SelectItem>
                                                    <SelectItem value="Asia/Tokyo">Japan Standard Time (JST)</SelectItem>
                                                    <SelectItem value="Asia/Kolkata">India Standard Time (IST)</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 py-4">
                                        <CreditCard className="h-5 w-5 text-green-600" />
                                        Billing & Payments
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <CheckCircle className="h-5 w-5 text-green-600" />
                                            <div>
                                                <p className="font-semibold">Stripe</p>
                                                <p className="text-sm text-gray-600">Payment gateway connected and active</p>
                                            </div>
                                        </div>
                                        <Badge className="bg-green-600">Connected</Badge>
                                    </div>

                                    <Separator />

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Auto-Renewal</Label>
                                            <p className="text-sm text-gray-500">Automatically renew memberships at the end of each billing period</p>
                                        </div>
                                        <Switch
                                            checked={billing.autoRenewal}
                                            onCheckedChange={(checked) => setBilling({ ...billing, autoRenewal: checked })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Grace Period for Failed Payments</Label>
                                        <Select value={billing.gracePeriod} onValueChange={(v) => setBilling({ ...billing, gracePeriod: v })}>
                                            <SelectTrigger className="w-full md:w-[300px]">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="1">1 day</SelectItem>
                                                <SelectItem value="3">3 days</SelectItem>
                                                <SelectItem value="7">7 days</SelectItem>
                                                <SelectItem value="14">14 days</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <p className="text-sm text-gray-500">How long to keep membership active after a failed payment</p>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Proration on Plan Changes</Label>
                                            <p className="text-sm text-gray-500">Adjust charges proportionally when members upgrade or downgrade mid-cycle</p>
                                        </div>
                                        <Switch
                                            checked={billing.proration}
                                            onCheckedChange={(checked) => setBilling({ ...billing, proration: checked })}
                                        />
                                    </div>

                                    <Separator />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label>Tax Handling</Label>
                                            <Select value={billing.taxHandling} onValueChange={(v) => setBilling({ ...billing, taxHandling: v })}>
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="inclusive">Inclusive (tax included in price)</SelectItem>
                                                    <SelectItem value="exclusive">Exclusive (tax added at checkout)</SelectItem>
                                                    <SelectItem value="none">Not applicable</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        <div className="space-y-2">
                                            <Label>Refund Policy</Label>
                                            <Select value={billing.refundPolicy} onValueChange={(v) => setBilling({ ...billing, refundPolicy: v })}>
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="full">Full refund</SelectItem>
                                                    <SelectItem value="prorated">Prorated refund</SelectItem>
                                                    <SelectItem value="none">No refund</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 py-4">
                                        <Users className="h-5 w-5 text-purple-600" />
                                        Member Limits
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="space-y-2">
                                        <Label>Maximum Members per Plan</Label>
                                        <Input
                                            value={memberLimits.maxPerTier}
                                            onChange={(e) => setMemberLimits({ ...memberLimits, maxPerTier: e.target.value })}
                                            placeholder="Leave empty for unlimited"
                                        />
                                        <p className="text-sm text-gray-500">Set a cap on how many members can join each plan, or leave blank for unlimited</p>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Waitlist for Full Plans</Label>
                                            <p className="text-sm text-gray-500">Allow customers to join a waitlist when a plan reaches its member limit</p>
                                        </div>
                                        <Switch
                                            checked={memberLimits.waitlist}
                                            onCheckedChange={(checked) => setMemberLimits({ ...memberLimits, waitlist: checked })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Minimum Commitment Period</Label>
                                        <Select value={memberLimits.minCommitment} onValueChange={(v) => setMemberLimits({ ...memberLimits, minCommitment: v })}>
                                            <SelectTrigger className="w-full md:w-[300px]">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="none">None</SelectItem>
                                                <SelectItem value="3months">3 months</SelectItem>
                                                <SelectItem value="6months">6 months</SelectItem>
                                                <SelectItem value="1year">1 year</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="customer-facing" className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 py-4">
                                        <Globe className="h-5 w-5 text-blue-600" />
                                        Membership Page Settings
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Show Membership Page</Label>
                                            <p className="text-sm text-gray-500">Make the membership page visible to customers</p>
                                        </div>
                                        <Switch
                                            checked={customerFacing.showPage}
                                            onCheckedChange={(checked) => setCustomerFacing({ ...customerFacing, showPage: checked })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Page URL Slug</Label>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm text-gray-500">yourstore.com/</span>
                                            <Input
                                                value={customerFacing.urlSlug}
                                                onChange={(e) => setCustomerFacing({ ...customerFacing, urlSlug: e.target.value })}
                                                className="flex-1"
                                            />
                                        </div>
                                    </div>

                                    <Separator />

                                    <div className="space-y-2">
                                        <Label>Meta Title</Label>
                                        <Input
                                            value={customerFacing.metaTitle}
                                            onChange={(e) => setCustomerFacing({ ...customerFacing, metaTitle: e.target.value })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Meta Description</Label>
                                        <Textarea
                                            value={customerFacing.metaDescription}
                                            onChange={(e) => setCustomerFacing({ ...customerFacing, metaDescription: e.target.value })}
                                            rows={2}
                                        />
                                    </div>

                                    <Separator />

                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <Label className="text-base font-medium">Show Pricing</Label>
                                                <p className="text-sm text-gray-500">Display pricing information on the membership page</p>
                                            </div>
                                            <Switch
                                                checked={customerFacing.showPricing}
                                                onCheckedChange={(checked) => setCustomerFacing({ ...customerFacing, showPricing: checked })}
                                            />
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div>
                                                <Label className="text-base font-medium">Show Plan Comparison</Label>
                                                <p className="text-sm text-gray-500">Display a comparison table of all membership plans</p>
                                            </div>
                                            <Switch
                                                checked={customerFacing.showComparison}
                                                onCheckedChange={(checked) => setCustomerFacing({ ...customerFacing, showComparison: checked })}
                                            />
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div>
                                                <Label className="text-base font-medium">Show Testimonials</Label>
                                                <p className="text-sm text-gray-500">Display member testimonials on the membership page</p>
                                            </div>
                                            <Switch
                                                checked={customerFacing.showTestimonials}
                                                onCheckedChange={(checked) => setCustomerFacing({ ...customerFacing, showTestimonials: checked })}
                                            />
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div>
                                                <Label className="text-base font-medium">Show FAQ</Label>
                                                <p className="text-sm text-gray-500">Display frequently asked questions section</p>
                                            </div>
                                            <Switch
                                                checked={customerFacing.showFaq}
                                                onCheckedChange={(checked) => setCustomerFacing({ ...customerFacing, showFaq: checked })}
                                            />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 py-4">
                                        <Zap className="h-5 w-5 text-orange-600" />
                                        Promotional Display
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Show Membership Promotion on Homepage</Label>
                                            <p className="text-sm text-gray-500">Display a membership promotion banner on your store homepage</p>
                                        </div>
                                        <Switch
                                            checked={promoDisplay.showOnHomepage}
                                            onCheckedChange={(checked) => setPromoDisplay({ ...promoDisplay, showOnHomepage: checked })}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Show Membership Badge on Product Pages</Label>
                                            <p className="text-sm text-gray-500">Display a "Members save X%" badge on product pages</p>
                                        </div>
                                        <Switch
                                            checked={promoDisplay.showBadgeOnProducts}
                                            onCheckedChange={(checked) => setPromoDisplay({ ...promoDisplay, showBadgeOnProducts: checked })}
                                        />
                                    </div>

                                    <Separator />

                                    <div className="space-y-2">
                                        <Label>Promotion Banner Text</Label>
                                        <Input
                                            value={promoDisplay.bannerText}
                                            onChange={(e) => setPromoDisplay({ ...promoDisplay, bannerText: e.target.value })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label>CTA Button Text</Label>
                                        <Input
                                            value={promoDisplay.ctaText}
                                            onChange={(e) => setPromoDisplay({ ...promoDisplay, ctaText: e.target.value })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Highlight "Most Popular" Plan</Label>
                                        <Select value={promoDisplay.popularPlan} onValueChange={(v) => setPromoDisplay({ ...promoDisplay, popularPlan: v })}>
                                            <SelectTrigger className="w-full md:w-[300px]">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="silver">Silver</SelectItem>
                                                <SelectItem value="gold">Gold</SelectItem>
                                                <SelectItem value="platinum">Platinum</SelectItem>
                                                <SelectItem value="none">None</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Show Member Count</Label>
                                            <p className="text-sm text-gray-500">Display "Join 2,847+ members" on the membership page</p>
                                        </div>
                                        <Switch
                                            checked={promoDisplay.showMemberCount}
                                            onCheckedChange={(checked) => setPromoDisplay({ ...promoDisplay, showMemberCount: checked })}
                                        />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 py-4">
                                        <Users className="h-5 w-5 text-indigo-600" />
                                        Member Portal
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Allow Self-Service Plan Changes</Label>
                                            <p className="text-sm text-gray-500">Let members switch their plan from the portal</p>
                                        </div>
                                        <Switch
                                            checked={memberPortal.selfServiceTierChange}
                                            onCheckedChange={(checked) => setMemberPortal({ ...memberPortal, selfServiceTierChange: checked })}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Show Benefits Usage Dashboard</Label>
                                            <p className="text-sm text-gray-500">Display a dashboard showing members their benefit usage</p>
                                        </div>
                                        <Switch
                                            checked={memberPortal.showBenefitsDashboard}
                                            onCheckedChange={(checked) => setMemberPortal({ ...memberPortal, showBenefitsDashboard: checked })}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Allow Members to Pause Membership</Label>
                                            <p className="text-sm text-gray-500">Enable members to temporarily pause their membership</p>
                                        </div>
                                        <Switch
                                            checked={memberPortal.allowPause}
                                            onCheckedChange={(checked) => setMemberPortal({ ...memberPortal, allowPause: checked })}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Show Points Balance</Label>
                                            <p className="text-sm text-gray-500">Display loyalty points balance in the member portal</p>
                                        </div>
                                        <Switch
                                            checked={memberPortal.showPointsBalance}
                                            onCheckedChange={(checked) => setMemberPortal({ ...memberPortal, showPointsBalance: checked })}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Allow Members to Gift Membership</Label>
                                            <p className="text-sm text-gray-500">Let members purchase and gift memberships to others</p>
                                        </div>
                                        <Switch
                                            checked={memberPortal.allowGifting}
                                            onCheckedChange={(checked) => setMemberPortal({ ...memberPortal, allowGifting: checked })}
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="notifications" className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 py-4">
                                        <Mail className="h-5 w-5 text-blue-600" />
                                        Email Notifications
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex-1">
                                            <Label className="text-base font-medium">Welcome Email</Label>
                                            <p className="text-sm text-gray-500">Send a welcome email when a new member joins</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Button variant="ghost" size="sm" className="text-blue-600">
                                                <Eye className="h-4 w-4 mr-1" />
                                                Preview
                                            </Button>
                                            <Switch
                                                checked={emailNotifications.welcome}
                                                onCheckedChange={(checked) => setEmailNotifications({ ...emailNotifications, welcome: checked })}
                                            />
                                        </div>
                                    </div>

                                    <Separator />

                                    <div className="space-y-2">
                                        <Label>Renewal Reminder</Label>
                                        <p className="text-sm text-gray-500">Send reminder before membership renewal</p>
                                        <Select value={emailNotifications.renewalReminder} onValueChange={(v) => setEmailNotifications({ ...emailNotifications, renewalReminder: v })}>
                                            <SelectTrigger className="w-full md:w-[300px]">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="7">7 days before</SelectItem>
                                                <SelectItem value="14">14 days before</SelectItem>
                                                <SelectItem value="30">30 days before</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <Separator />

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Payment Confirmation</Label>
                                            <p className="text-sm text-gray-500">Send confirmation after successful payment</p>
                                        </div>
                                        <Switch
                                            checked={emailNotifications.paymentConfirmation}
                                            onCheckedChange={(checked) => setEmailNotifications({ ...emailNotifications, paymentConfirmation: checked })}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Plan Change Confirmation</Label>
                                            <p className="text-sm text-gray-500">Notify members when they have switched to a new plan</p>
                                        </div>
                                        <Switch
                                            checked={emailNotifications.tierUpgrade}
                                            onCheckedChange={(checked) => setEmailNotifications({ ...emailNotifications, tierUpgrade: checked })}
                                        />
                                    </div>

                                    <Separator />

                                    <div className="space-y-2">
                                        <Label>Benefits Reminder</Label>
                                        <p className="text-sm text-gray-500">Remind members about unused benefits</p>
                                        <Select value={emailNotifications.benefitsReminder} onValueChange={(v) => setEmailNotifications({ ...emailNotifications, benefitsReminder: v })}>
                                            <SelectTrigger className="w-full md:w-[300px]">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="weekly">Weekly</SelectItem>
                                                <SelectItem value="monthly">Monthly</SelectItem>
                                                <SelectItem value="never">Never</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <Separator />

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Expiration Warning</Label>
                                            <p className="text-sm text-gray-500">Warn members when their membership is about to expire</p>
                                        </div>
                                        <Switch
                                            checked={emailNotifications.expirationWarning}
                                            onCheckedChange={(checked) => setEmailNotifications({ ...emailNotifications, expirationWarning: checked })}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Win-Back Email</Label>
                                            <p className="text-sm text-gray-500">Send re-engagement emails to churned members</p>
                                        </div>
                                        <Switch
                                            checked={emailNotifications.winBack}
                                            onCheckedChange={(checked) => setEmailNotifications({ ...emailNotifications, winBack: checked })}
                                        />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 py-4">
                                        <Smartphone className="h-5 w-5 text-green-600" />
                                        SMS Notifications
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">SMS Notifications Enabled</Label>
                                            <p className="text-sm text-gray-500">Enable SMS notifications for membership events</p>
                                        </div>
                                        <Switch
                                            checked={smsNotifications.enabled}
                                            onCheckedChange={(checked) => setSmsNotifications({ ...smsNotifications, enabled: checked })}
                                        />
                                    </div>

                                    {smsNotifications.enabled && (
                                        <>
                                            <Separator />
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <Label className="text-base font-medium">Welcome SMS</Label>
                                                    <p className="text-sm text-gray-500">Send welcome SMS to new members</p>
                                                </div>
                                                <Switch
                                                    checked={smsNotifications.welcome}
                                                    onCheckedChange={(checked) => setSmsNotifications({ ...smsNotifications, welcome: checked })}
                                                />
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <Label className="text-base font-medium">Renewal Reminder SMS</Label>
                                                    <p className="text-sm text-gray-500">SMS reminder before membership renewal</p>
                                                </div>
                                                <Switch
                                                    checked={smsNotifications.renewalReminder}
                                                    onCheckedChange={(checked) => setSmsNotifications({ ...smsNotifications, renewalReminder: checked })}
                                                />
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <Label className="text-base font-medium">Special Offers SMS</Label>
                                                    <p className="text-sm text-gray-500">Send special member-only offers via SMS</p>
                                                </div>
                                                <Switch
                                                    checked={smsNotifications.specialOffers}
                                                    onCheckedChange={(checked) => setSmsNotifications({ ...smsNotifications, specialOffers: checked })}
                                                />
                                            </div>
                                        </>
                                    )}
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 py-4">
                                        <Bell className="h-5 w-5 text-purple-600" />
                                        In-App Notifications
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">New Benefit Available</Label>
                                            <p className="text-sm text-gray-500">Notify when a new benefit becomes available</p>
                                        </div>
                                        <Switch
                                            checked={inAppNotifications.newBenefit}
                                            onCheckedChange={(checked) => setInAppNotifications({ ...inAppNotifications, newBenefit: checked })}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Points Milestone Reached</Label>
                                            <p className="text-sm text-gray-500">Notify when members reach a points milestone</p>
                                        </div>
                                        <Switch
                                            checked={inAppNotifications.pointsMilestone}
                                            onCheckedChange={(checked) => setInAppNotifications({ ...inAppNotifications, pointsMilestone: checked })}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Plan Switch Available</Label>
                                            <p className="text-sm text-gray-500">Notify when a member qualifies for a plan switch</p>
                                        </div>
                                        <Switch
                                            checked={inAppNotifications.tierUpgrade}
                                            onCheckedChange={(checked) => setInAppNotifications({ ...inAppNotifications, tierUpgrade: checked })}
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="integrations" className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 py-4">
                                        <Zap className="h-5 w-5 text-blue-600" />
                                        Connected Platforms
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <CheckCircle className="h-5 w-5 text-green-600" />
                                            <div>
                                                <p className="font-semibold">Shopify</p>
                                                <p className="text-sm text-gray-600">E-commerce platform integration</p>
                                            </div>
                                        </div>
                                        <Badge className="bg-green-600">Connected</Badge>
                                    </div>

                                    <Separator />

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Email Marketing (EmailPro)</Label>
                                            <p className="text-sm text-gray-500">Sync member data with EmailPro for targeted campaigns</p>
                                        </div>
                                        <Switch
                                            checked={integrations.emailMarketing}
                                            onCheckedChange={(checked) => setIntegrations({ ...integrations, emailMarketing: checked })}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">SMS Marketing (SMSPro)</Label>
                                            <p className="text-sm text-gray-500">Sync member data with SMSPro for SMS campaigns</p>
                                        </div>
                                        <Switch
                                            checked={integrations.smsMarketing}
                                            onCheckedChange={(checked) => setIntegrations({ ...integrations, smsMarketing: checked })}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Loyalty Program Sync</Label>
                                            <p className="text-sm text-gray-500">Sync membership plans with loyalty program points</p>
                                        </div>
                                        <Switch
                                            checked={integrations.loyaltySync}
                                            onCheckedChange={(checked) => setIntegrations({ ...integrations, loyaltySync: checked })}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">WhatsApp Pro Notifications</Label>
                                            <p className="text-sm text-gray-500">Send membership notifications via WhatsApp</p>
                                        </div>
                                        <Switch
                                            checked={integrations.whatsapp}
                                            onCheckedChange={(checked) => setIntegrations({ ...integrations, whatsapp: checked })}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">CRM Sync</Label>
                                            <p className="text-sm text-gray-500">Sync member profiles with your CRM system</p>
                                        </div>
                                        <Switch
                                            checked={integrations.crmSync}
                                            onCheckedChange={(checked) => setIntegrations({ ...integrations, crmSync: checked })}
                                        />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 py-4">
                                        <Code className="h-5 w-5 text-gray-700" />
                                        API & Webhooks
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="space-y-2">
                                        <Label>API Key</Label>
                                        <div className="flex items-center gap-2">
                                            <Input
                                                value={showApiKey ? apiKey : "••••••••••••••••••••••••••••"}
                                                readOnly
                                                className="font-mono"
                                            />
                                            <Button variant="ghost" size="icon" onClick={() => setShowApiKey(!showApiKey)}>
                                                {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={handleCopyApiKey}>
                                                <Copy className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>

                                    <Separator />

                                    <div className="space-y-2">
                                        <Label>Webhook URL</Label>
                                        <Input
                                            value={webhooks.url}
                                            onChange={(e) => setWebhooks({ ...webhooks, url: e.target.value })}
                                            placeholder="https://your-domain.com/webhooks/membership"
                                        />
                                    </div>

                                    <div className="space-y-3">
                                        <Label>Webhook Events</Label>
                                        <div className="space-y-3">
                                            {[
                                                { key: "memberCreated", label: "member.created" },
                                                { key: "memberUpgraded", label: "member.upgraded" },
                                                { key: "memberCancelled", label: "member.cancelled" },
                                                { key: "paymentCompleted", label: "payment.completed" },
                                                { key: "benefitRedeemed", label: "benefit.redeemed" },
                                            ].map((event) => (
                                                <div key={event.key} className="flex items-center gap-2">
                                                    <Checkbox
                                                        checked={(webhooks.events as any)[event.key]}
                                                        onCheckedChange={(checked) =>
                                                            setWebhooks({
                                                                ...webhooks,
                                                                events: { ...webhooks.events, [event.key]: checked },
                                                            })
                                                        }
                                                    />
                                                    <Label className="font-mono text-sm">{event.label}</Label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <Button variant="outline" onClick={handleTestWebhook}>
                                        <Zap className="h-4 w-4 mr-2" />
                                        Test Webhook
                                    </Button>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 py-4">
                                        <Database className="h-5 w-5 text-teal-600" />
                                        Data Sync
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="space-y-2">
                                        <Label>Sync Frequency</Label>
                                        <Select value={dataSync.frequency} onValueChange={(v) => setDataSync({ ...dataSync, frequency: v })}>
                                            <SelectTrigger className="w-full md:w-[300px]">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="realtime">Real-time</SelectItem>
                                                <SelectItem value="hourly">Hourly</SelectItem>
                                                <SelectItem value="daily">Daily</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div>
                                            <p className="text-sm font-medium">Last Sync</p>
                                            <p className="text-sm text-gray-500">February 16, 2026 at 10:34 AM</p>
                                        </div>
                                        <Badge variant="secondary">Synced</Badge>
                                    </div>

                                    <Button variant="outline" onClick={handleForceSync}>
                                        <RefreshCw className="h-4 w-4 mr-2" />
                                        Force Sync Now
                                    </Button>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="advanced" className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 py-4">
                                        <Database className="h-5 w-5 text-blue-600" />
                                        Data Management
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="flex items-center gap-3">
                                        <Button variant="outline">
                                            <Download className="h-4 w-4 mr-2" />
                                            Export All Member Data
                                        </Button>
                                        <Button variant="outline">
                                            <Upload className="h-4 w-4 mr-2" />
                                            Import Members from CSV
                                        </Button>
                                    </div>

                                    {/* <Separator /> */}

                                    <div className="space-y-2">
                                        <Label>Data Retention Period</Label>
                                        <Select value={advanced.dataRetention} onValueChange={(v) => setAdvanced({ ...advanced, dataRetention: v })}>
                                            <SelectTrigger className="w-full md:w-[300px]">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="1year">1 year</SelectItem>
                                                <SelectItem value="2years">2 years</SelectItem>
                                                <SelectItem value="5years">5 years</SelectItem>
                                                <SelectItem value="forever">Forever</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">GDPR Compliance</Label>
                                            <p className="text-sm text-gray-500">Enable GDPR-compliant data handling and right-to-erasure support</p>
                                        </div>
                                        <Switch
                                            checked={advanced.gdprCompliance}
                                            onCheckedChange={(checked) => setAdvanced({ ...advanced, gdprCompliance: checked })}
                                        />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 py-4">
                                        <Shield className="h-5 w-5 text-red-600" />
                                        Fraud Prevention
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Duplicate Account Detection</Label>
                                            <p className="text-sm text-gray-500">Automatically detect and flag duplicate member accounts</p>
                                        </div>
                                        <Switch
                                            checked={advanced.duplicateDetection}
                                            onCheckedChange={(checked) => setAdvanced({ ...advanced, duplicateDetection: checked })}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Suspicious Activity Alerts</Label>
                                            <p className="text-sm text-gray-500">Get alerts for unusual membership activity patterns</p>
                                        </div>
                                        <Switch
                                            checked={advanced.suspiciousAlerts}
                                            onCheckedChange={(checked) => setAdvanced({ ...advanced, suspiciousAlerts: checked })}
                                        />
                                    </div>

                                    <Separator />

                                    <div className="space-y-2">
                                        <Label>Benefit Abuse Threshold</Label>
                                        <Input
                                            type="number"
                                            value={advanced.abuseThreshold}
                                            onChange={(e) => setAdvanced({ ...advanced, abuseThreshold: e.target.value })}
                                            className="w-full md:w-[300px]"
                                        />
                                        <p className="text-sm text-gray-500">Maximum number of benefit redemptions per day before flagging</p>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">IP-Based Restrictions</Label>
                                            <p className="text-sm text-gray-500">Block signups from suspicious or blacklisted IP addresses</p>
                                        </div>
                                        <Switch
                                            checked={advanced.ipRestrictions}
                                            onCheckedChange={(checked) => setAdvanced({ ...advanced, ipRestrictions: checked })}
                                        />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 py-4">
                                        <FlaskConical className="h-5 w-5 text-violet-600" />
                                        A/B Testing
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base font-medium">Enable A/B Testing</Label>
                                            <p className="text-sm text-gray-500">Run experiments on membership page layouts, pricing, and messaging</p>
                                        </div>
                                        <Switch
                                            checked={advanced.abTesting}
                                            onCheckedChange={(checked) => setAdvanced({ ...advanced, abTesting: checked })}
                                        />
                                    </div>

                                    {advanced.abTesting && (
                                        <>
                                            <Separator />

                                            <div className="space-y-3">
                                                <Label className="text-base font-medium">Active Experiments</Label>
                                                <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center">
                                                    <FlaskConical className="h-10 w-10 text-gray-300 mx-auto mb-3" />
                                                    <p className="text-gray-500 mb-3">No active experiments</p>
                                                    <Button variant="outline">
                                                        <Plus className="h-4 w-4 mr-2" />
                                                        Create Experiment
                                                    </Button>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <Label className="text-base font-medium">Results Tracking</Label>
                                                    <p className="text-sm text-gray-500">Track conversion rates and engagement metrics for experiments</p>
                                                </div>
                                                <Switch
                                                    checked={advanced.resultsTracking}
                                                    onCheckedChange={(checked) => setAdvanced({ ...advanced, resultsTracking: checked })}
                                                />
                                            </div>
                                        </>
                                    )}
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </main>
            </div>
        </>
    );
}