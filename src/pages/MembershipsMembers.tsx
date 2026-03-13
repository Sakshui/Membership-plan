import { useState } from "react";
// import { Link } from "react-router-dom";
import {
  Users,
  UserPlus,
  TrendingUp,
  AlertTriangle,
  Search,
  Download,
  Plus,
  Eye,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  ArrowUpCircle,
  Mail,
  Ban,
  Trash2,
  Phone,
  Calendar,
  ShoppingBag,
  Gift,
  Star,
  Crown
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@src/components/ui/card";
import { Badge } from "@src/components/ui/badge";
import { Button } from "@src/components/ui/button";
import { Input } from "@src/components/ui/input";
import { Avatar, AvatarFallback } from "@src/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@src/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@src/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@src/components/ui/select";
import { useToast } from "@src/context/ToastContext";
import HeadingSection from "@src/components/layouts/HeadingSection";

const members = [
  { id: "MEM-001", name: "Sophia Laurent", email: "sophia@email.com", plan: "Haute", status: "Active", joined: "Jan 2024", totalSpent: "$4,892", points: "12,450 pts", lastActive: "2 hours ago", phone: "+1 (555) 100-0001", totalOrders: 38, benefitsUsed: 6, renewalDate: "Jan 2025", upgradeHistory: ["Switched to Atelier (Mar 2023)", "Switched to Maison (Sep 2023)", "Switched to Haute (Jan 2024)"], recentOrders: [{ id: "ORD-4521", date: "Feb 10, 2024", amount: "$342", status: "Delivered" }, { id: "ORD-4498", date: "Feb 3, 2024", amount: "$189", status: "Delivered" }, { id: "ORD-4456", date: "Jan 28, 2024", amount: "$567", status: "Delivered" }, { id: "ORD-4401", date: "Jan 15, 2024", amount: "$234", status: "Delivered" }, { id: "ORD-4380", date: "Jan 8, 2024", amount: "$445", status: "Delivered" }] },
  { id: "MEM-002", name: "Alexander Chen", email: "alex.chen@email.com", plan: "Maison", status: "Active", joined: "Mar 2024", totalSpent: "$2,340", points: "7,820 pts", lastActive: "1 day ago", phone: "+1 (555) 100-0002", totalOrders: 22, benefitsUsed: 4, renewalDate: "Mar 2025", upgradeHistory: ["Switched to Atelier (Jun 2023)", "Switched to Maison (Mar 2024)"], recentOrders: [{ id: "ORD-4510", date: "Feb 8, 2024", amount: "$210", status: "Delivered" }, { id: "ORD-4478", date: "Jan 30, 2024", amount: "$156", status: "Delivered" }, { id: "ORD-4445", date: "Jan 22, 2024", amount: "$89", status: "Delivered" }, { id: "ORD-4412", date: "Jan 12, 2024", amount: "$312", status: "Delivered" }, { id: "ORD-4390", date: "Jan 5, 2024", amount: "$178", status: "Delivered" }] },
  { id: "MEM-003", name: "Isabella Rodriguez", email: "isabella.r@email.com", plan: "Maison", status: "Active", joined: "Feb 2024", totalSpent: "$3,156", points: "9,234 pts", lastActive: "5 hours ago", phone: "+1 (555) 100-0003", totalOrders: 29, benefitsUsed: 5, renewalDate: "Feb 2025", upgradeHistory: ["Switched to Maison (Feb 2024)"], recentOrders: [{ id: "ORD-4515", date: "Feb 9, 2024", amount: "$278", status: "Shipped" }, { id: "ORD-4480", date: "Feb 1, 2024", amount: "$145", status: "Delivered" }, { id: "ORD-4450", date: "Jan 25, 2024", amount: "$390", status: "Delivered" }, { id: "ORD-4418", date: "Jan 14, 2024", amount: "$210", status: "Delivered" }, { id: "ORD-4395", date: "Jan 7, 2024", amount: "$167", status: "Delivered" }] },
  { id: "MEM-004", name: "James Mitchell", email: "j.mitchell@email.com", plan: "Atelier", status: "Active", joined: "Apr 2024", totalSpent: "$1,230", points: "3,680 pts", lastActive: "3 days ago", phone: "+1 (555) 100-0004", totalOrders: 15, benefitsUsed: 3, renewalDate: "Apr 2025", upgradeHistory: ["Switched to Atelier (Apr 2024)"], recentOrders: [{ id: "ORD-4505", date: "Feb 7, 2024", amount: "$134", status: "Delivered" }, { id: "ORD-4470", date: "Jan 28, 2024", amount: "$98", status: "Delivered" }, { id: "ORD-4440", date: "Jan 20, 2024", amount: "$210", status: "Delivered" }, { id: "ORD-4410", date: "Jan 10, 2024", amount: "$156", status: "Delivered" }, { id: "ORD-4385", date: "Jan 3, 2024", amount: "$89", status: "Delivered" }] },
  { id: "MEM-005", name: "Emma Thompson", email: "emma.t@email.com", plan: "Atelier", status: "Active", joined: "May 2024", totalSpent: "$987", points: "2,940 pts", lastActive: "1 day ago", phone: "+1 (555) 100-0005", totalOrders: 12, benefitsUsed: 2, renewalDate: "May 2025", upgradeHistory: ["Switched to Atelier (May 2024)"], recentOrders: [{ id: "ORD-4500", date: "Feb 6, 2024", amount: "$112", status: "Shipped" }, { id: "ORD-4465", date: "Jan 27, 2024", amount: "$78", status: "Delivered" }, { id: "ORD-4435", date: "Jan 18, 2024", amount: "$145", status: "Delivered" }, { id: "ORD-4405", date: "Jan 9, 2024", amount: "$190", status: "Delivered" }, { id: "ORD-4375", date: "Jan 2, 2024", amount: "$67", status: "Delivered" }] },
  { id: "MEM-006", name: "William Park", email: "w.park@email.com", plan: "Atelier", status: "Active", joined: "Jun 2024", totalSpent: "$756", points: "2,268 pts", lastActive: "6 hours ago", phone: "+1 (555) 100-0006", totalOrders: 10, benefitsUsed: 2, renewalDate: "Jun 2025", upgradeHistory: ["Switched to Atelier (Jun 2024)"], recentOrders: [{ id: "ORD-4495", date: "Feb 5, 2024", amount: "$89", status: "Delivered" }, { id: "ORD-4460", date: "Jan 26, 2024", amount: "$134", status: "Delivered" }, { id: "ORD-4430", date: "Jan 17, 2024", amount: "$67", status: "Delivered" }, { id: "ORD-4400", date: "Jan 8, 2024", amount: "$210", status: "Delivered" }, { id: "ORD-4370", date: "Jan 1, 2024", amount: "$56", status: "Delivered" }] },
  { id: "MEM-007", name: "Olivia Davis", email: "olivia.d@email.com", plan: "Connoisseur", status: "Active", joined: "Jul 2024", totalSpent: "$234", points: "702 pts", lastActive: "2 days ago", phone: "+1 (555) 100-0007", totalOrders: 5, benefitsUsed: 1, renewalDate: "Jul 2025", upgradeHistory: [], recentOrders: [{ id: "ORD-4490", date: "Feb 4, 2024", amount: "$56", status: "Delivered" }, { id: "ORD-4455", date: "Jan 24, 2024", amount: "$45", status: "Delivered" }, { id: "ORD-4425", date: "Jan 16, 2024", amount: "$78", status: "Delivered" }, { id: "ORD-4398", date: "Jan 7, 2024", amount: "$34", status: "Delivered" }, { id: "ORD-4365", date: "Dec 30, 2023", amount: "$21", status: "Delivered" }] },
  { id: "MEM-008", name: "Ethan Brown", email: "ethan.b@email.com", plan: "Connoisseur", status: "Active", joined: "Aug 2024", totalSpent: "$189", points: "567 pts", lastActive: "4 days ago", phone: "+1 (555) 100-0008", totalOrders: 4, benefitsUsed: 1, renewalDate: "Aug 2025", upgradeHistory: [], recentOrders: [{ id: "ORD-4485", date: "Feb 2, 2024", amount: "$45", status: "Delivered" }, { id: "ORD-4448", date: "Jan 23, 2024", amount: "$67", status: "Delivered" }, { id: "ORD-4420", date: "Jan 15, 2024", amount: "$34", status: "Delivered" }, { id: "ORD-4393", date: "Jan 6, 2024", amount: "$43", status: "Delivered" }] },
  { id: "MEM-009", name: "Charlotte Wilson", email: "charlotte.w@email.com", plan: "Maison", status: "Inactive", joined: "Jan 2024", totalSpent: "$1,890", points: "5,670 pts", lastActive: "30 days ago", phone: "+1 (555) 100-0009", totalOrders: 18, benefitsUsed: 0, renewalDate: "Jan 2025", upgradeHistory: ["Switched to Maison (Jan 2024)"], recentOrders: [{ id: "ORD-4350", date: "Jan 12, 2024", amount: "$234", status: "Delivered" }, { id: "ORD-4320", date: "Dec 28, 2023", amount: "$178", status: "Delivered" }, { id: "ORD-4290", date: "Dec 15, 2023", amount: "$312", status: "Delivered" }, { id: "ORD-4260", date: "Dec 5, 2023", amount: "$145", status: "Delivered" }, { id: "ORD-4230", date: "Nov 25, 2023", amount: "$89", status: "Delivered" }] },
  { id: "MEM-010", name: "Daniel Lee", email: "daniel.l@email.com", plan: "Atelier", status: "Expired", joined: "Dec 2023", totalSpent: "$890", points: "2,670 pts", lastActive: "45 days ago", phone: "+1 (555) 100-0010", totalOrders: 11, benefitsUsed: 0, renewalDate: "Dec 2024", upgradeHistory: ["Switched to Atelier (Dec 2023)"], recentOrders: [{ id: "ORD-4300", date: "Dec 20, 2023", amount: "$156", status: "Delivered" }, { id: "ORD-4270", date: "Dec 10, 2023", amount: "$89", status: "Delivered" }, { id: "ORD-4240", date: "Nov 28, 2023", amount: "$210", status: "Delivered" }, { id: "ORD-4210", date: "Nov 18, 2023", amount: "$134", status: "Delivered" }, { id: "ORD-4180", date: "Nov 8, 2023", amount: "$67", status: "Delivered" }] },
  { id: "MEM-011", name: "Ava Martinez", email: "ava.m@email.com", plan: "Connoisseur", status: "Active", joined: "Sep 2024", totalSpent: "$56", points: "168 pts", lastActive: "12 hours ago", phone: "+1 (555) 100-0011", totalOrders: 2, benefitsUsed: 0, renewalDate: "Sep 2025", upgradeHistory: [], recentOrders: [{ id: "ORD-4525", date: "Feb 11, 2024", amount: "$34", status: "Shipped" }, { id: "ORD-4488", date: "Feb 3, 2024", amount: "$22", status: "Delivered" }] },
  { id: "MEM-012", name: "Lucas Garcia", email: "lucas.g@email.com", plan: "Haute", status: "Active", joined: "Nov 2023", totalSpent: "$7,234", points: "21,702 pts", lastActive: "1 hour ago", phone: "+1 (555) 100-0012", totalOrders: 52, benefitsUsed: 8, renewalDate: "Nov 2024", upgradeHistory: ["Switched to Atelier (Feb 2023)", "Switched to Maison (Jun 2023)", "Switched to Haute (Nov 2023)"], recentOrders: [{ id: "ORD-4530", date: "Feb 12, 2024", amount: "$456", status: "Processing" }, { id: "ORD-4518", date: "Feb 9, 2024", amount: "$312", status: "Delivered" }, { id: "ORD-4502", date: "Feb 6, 2024", amount: "$189", status: "Delivered" }, { id: "ORD-4485", date: "Feb 1, 2024", amount: "$278", status: "Delivered" }, { id: "ORD-4468", date: "Jan 27, 2024", amount: "$534", status: "Delivered" }] },
];

const planColors: Record<string, string> = {
  Connoisseur: "bg-gray-100 text-gray-700 border-gray-300",
  Atelier: "bg-blue-100 text-blue-700 border-blue-300",
  Maison: "bg-purple-100 text-purple-700 border-purple-300",
  Haute: "bg-amber-100 text-amber-700 border-amber-300",
};

const statusColors: Record<string, string> = {
  Active: "bg-green-100 text-green-700",
  Inactive: "bg-gray-100 text-gray-600",
  Expired: "bg-red-100 text-red-700",
  Suspended: "bg-orange-100 text-orange-700",
};

interface MembershipsMembersProps {
    children?: React.ReactElement | React.ReactElement[]; // typed as element(s)
}

export default function MembershipsMembers({ children }: MembershipsMembersProps) {
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [planFilter, setPlanFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [selectedMember, setSelectedMember] = useState<typeof members[0] | null>(null);

  const filteredMembers = members.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlan = planFilter === "all" || m.plan === planFilter;
    const matchesStatus = statusFilter === "all" || m.status === statusFilter;
    return matchesSearch && matchesPlan && matchesStatus;
  });

  return (
    <>
      <div className="axentraos-page-container">
        {/* <div className="flex items-center text-sm text-muted-foreground mb-2">
          <Link to="/memberships">
            <span className="hover:text-foreground cursor-pointer">Memberships</span>
          </Link>
          <ChevronRight className="h-4 w-4 mx-1" />
          <span className="text-foreground font-medium">Members</span>
        </div> */}

        <HeadingSection 
        heading="Members"
        subheading="View and manage your membership base."
        props={children}
        >
          <>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => showToast("Export Members", "Member data export has been initiated.", "info")}>
              <Download className="h-4 w-4 mr-2" />
              Export Members
            </Button>
            <Button onClick={() => showToast("Add New Member", "Member creation form coming soon", "info")}>
              <Plus className="h-4 w-4 mr-2" />
              Add Member
            </Button>
          </div>
          </>

        </HeadingSection>

        {/* <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Users className="h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold">Members</h1>
            </div>
            <p className="text-muted-foreground mt-1">View and manage your membership base</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => showToast("Export Members", "Member data export has been initiated.", "info")}>
              <Download className="h-4 w-4 mr-2" />
              Export Members
            </Button>
            <Button onClick={() => showToast("Add New Member", "Member creation form coming soon", "info")}>
              <Plus className="h-4 w-4 mr-2" />
              Add Member
            </Button>
          </div>
        </div> */}

        <main className="axentraos-main-container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Members</p>
                  <p className="text-xl font-bold">2,847</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <UserPlus className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">New This Month</p>
                  <p className="text-xl font-bold">187</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Plan Changes This Month</p>
                  <p className="text-xl font-bold">43</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">At-Risk Members</p>
                  <p className="text-xl font-bold">24</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, email, member ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={planFilter} onValueChange={setPlanFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="All Plans" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Plans</SelectItem>
                    <SelectItem value="Connoisseur">Connoisseur</SelectItem>
                    <SelectItem value="Atelier">Atelier</SelectItem>
                    <SelectItem value="Maison">Maison</SelectItem>
                    <SelectItem value="Haute">Haute</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                    <SelectItem value="Expired">Expired</SelectItem>
                    <SelectItem value="Suspended">Suspended</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Joined" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All time</SelectItem>
                    <SelectItem value="7">Last 7 days</SelectItem>
                    <SelectItem value="30">Last 30 days</SelectItem>
                    <SelectItem value="90">Last 90 days</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Most Recent</SelectItem>
                    <SelectItem value="oldest">Oldest</SelectItem>
                    <SelectItem value="tier">Plan</SelectItem>
                    <SelectItem value="active">Most Active</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-left">Member</TableHead>
                    <TableHead>Plan</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead>Total Spent</TableHead>
                    <TableHead>Points Balance</TableHead>
                    <TableHead>Last Active</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMembers.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell className="text-left">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarFallback className="text-xs font-medium">
                              {member.name.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">{member.name}</p>
                            <p className="text-xs text-muted-foreground">{member.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant="outline" className={planColors[member.plan]}>
                          {member.plan}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className={statusColors[member.status]}>
                          {member.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-center">{member.joined}</TableCell>
                      <TableCell className="text-sm text-center font-medium">{member.totalSpent}</TableCell>
                      <TableCell className="text-sm text-center">{member.points}</TableCell>
                      <TableCell className="text-sm text-center text-muted-foreground">{member.lastActive}</TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedMember(selectedMember?.id === member.id ? null : member)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => showToast("Change Plan", `Initiating plan change for ${member.name}.`, "info")}>
                                <ArrowUpCircle className="h-4 w-4 mr-2" />
                                Change Plan
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => showToast("Send Message", `Opening message composer for ${member.name}.`, "info")}>
                                <Mail className="h-4 w-4 mr-2" />
                                Send Message
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => showToast("Suspend Member", `${member.name} has been suspended.`, "error")}>
                                <Ban className="h-4 w-4 mr-2" />
                                Suspend
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600" onClick={() => showToast("Remove Member", `${member.name} has been removed.`, "error")}>
                                <Trash2 className="h-4 w-4 mr-2" />
                                Remove
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Showing 1-12 of 2,847 members</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>
              <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">1</Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">3</Button>
              <span className="text-sm text-muted-foreground">...</span>
              <Button variant="outline" size="sm">238</Button>
              <Button variant="outline" size="sm">
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>

          {selectedMember && (
            <Card className="border-primary/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-5 w-5 text-primary" />
                    Member Details
                  </CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedMember(null)}>✕</Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-14 w-14">
                        <AvatarFallback className="text-lg font-medium">
                          {selectedMember.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-lg">{selectedMember.name}</h3>
                        <p className="text-sm text-muted-foreground">{selectedMember.id}</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span>{selectedMember.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{selectedMember.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>Joined {selectedMember.joined}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-1">Current Plan</p>
                      <Badge variant="outline" className={planColors[selectedMember.plan]}>
                        {selectedMember.plan}
                      </Badge>
                      {selectedMember.upgradeHistory.length > 0 && (
                        <div className="mt-2 space-y-1">
                          <p className="text-xs text-muted-foreground font-medium">Plan History</p>
                          {selectedMember.upgradeHistory.map((h, i) => (
                            <p key={i} className="text-xs text-muted-foreground">• {h}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <p className="text-xs text-muted-foreground">Total Orders</p>
                        <p className="text-lg font-bold flex items-center gap-1">
                          <ShoppingBag className="h-4 w-4 text-blue-500" />
                          {selectedMember.totalOrders}
                        </p>
                      </div>
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <p className="text-xs text-muted-foreground">Total Spent</p>
                        <p className="text-lg font-bold">{selectedMember.totalSpent}</p>
                      </div>
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <p className="text-xs text-muted-foreground">Points Balance</p>
                        <p className="text-lg font-bold flex items-center gap-1">
                          <Star className="h-4 w-4 text-amber-500" />
                          {selectedMember.points}
                        </p>
                      </div>
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <p className="text-xs text-muted-foreground">Benefits Used</p>
                        <p className="text-lg font-bold flex items-center gap-1">
                          <Gift className="h-4 w-4 text-purple-500" />
                          {selectedMember.benefitsUsed} this month
                        </p>
                      </div>
                    </div>
                    <div className="bg-muted/50 p-3 rounded-lg">
                      <p className="text-xs text-muted-foreground">Membership Renewal Date</p>
                      <p className="text-sm font-semibold">{selectedMember.renewalDate}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-sm font-medium">Last 5 Orders</p>
                    <div className="space-y-2">
                      {selectedMember.recentOrders.map((order) => (
                        <div key={order.id} className="flex items-center justify-between text-sm bg-muted/50 p-2 rounded">
                          <div>
                            <span className="font-medium">{order.id}</span>
                            <span className="text-muted-foreground ml-2">{order.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{order.amount}</span>
                            <Badge variant="outline" className="text-xs">{order.status}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 pt-2">
                      <Button size="sm" onClick={() => showToast("Change Plan", `Initiating plan change for ${selectedMember.name}.`, "info")}>
                        <ArrowUpCircle className="h-4 w-4 mr-1" />
                        Change Plan
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => showToast("Reward Sent", `Reward sent to ${selectedMember.name}.`, "success")}>
                        <Gift className="h-4 w-4 mr-1" />
                        Send Reward
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => showToast("Full Profile", `Opening full profile for ${selectedMember.name}.`, "info")}>
                        <Eye className="h-4 w-4 mr-1" />
                        View Full Profile
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </>
  );
}