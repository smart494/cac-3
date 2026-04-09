import { useState } from "react";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Users, 
  Library, 
  Calendar, 
  ShieldCheck, 
  MessageSquare, 
  Settings, 
  LifeBuoy, 
  Search, 
  Moon, 
  Plus,
  ArrowUpRight,
  Clock,
  User,
  Mail,
  Phone,
  MoreVertical,
  ChevronRight,
  FileText,
  Inbox,
  Upload,
  SlidersHorizontal,
  Eye,
  ListPlus,
  Mic,
  Video,
  Sparkles,
  Share2,
  Heart,
  Waves,
  CheckCircle2,
  Zap,
  Quote,
  TrendingUp,
  Globe,
  Shield,
  Send,
  Trash2,
  FilePenLine,
  Star,
  Reply,
  MoreHorizontal,
  Paperclip,
  Smile,
  Bold,
  History,
  ExternalLink,
  ChevronLeft,
  Filter,
  BarChart3,
  BookOpen,
  Bell
} from "lucide-react";

import { 
  attendanceData, 
  givingData, 
  staffMembers, 
  staffDepartments,
  navigation,
  prayerRequests, 
  oversightMinistries, 
  globalUpdates, 
  recentGiving,
  answeredPrayers,
  blogPosts, 
  messages,
  upcomingEvents,
  sermonArchiveRows,
  dashboardPrayerRequests
} from "@/components/admin/DashboardData";

const adminLogs = [
  { id: 1, action: "Backup Completed", details: "Automated daily backup of sanctuary records", icon: CheckCircle2 },
  { id: 2, action: "User Roles Updated", details: "3 members promoted to Ministry Lead", icon: Users },
  { id: 3, action: "New Event Published", details: "Harvest Thanksgiving Night scheduled", icon: Calendar }
];

import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import churchLogo from "/a059542ad7c3b522cceee8f4e710a798-removebg-preview.png";






function formatCompact(n: number) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'm';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
  return n.toString();
}


export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("DASHBOARD HOME");
  const [staffFilter, setStaffFilter] = useState("All Personnel");
  const [staffSearch, setStaffSearch] = useState("");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const filteredStaff = staffMembers.filter(member => {
    const matchesTab = staffFilter === "All Personnel" || member.dept === staffFilter;
    const matchesSearch = member.name.toLowerCase().includes(staffSearch.toLowerCase()) || 
                         member.role.toLowerCase().includes(staffSearch.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="flex h-screen bg-[#09090b] text-white font-sans overflow-hidden">
      {/* Sidebar */}
      <aside 
        className="w-[90px] bg-[#121214] border-r border-white/5 flex flex-col shrink-0 relative z-20"
      >
        <div className="px-4 py-8 flex flex-col items-center gap-4 w-full">
          <div className="w-16 h-16 flex items-center justify-center shrink-0">
            <img src={churchLogo} alt="Logo" className="w-14 h-14 object-contain drop-shadow-2xl" />
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center rounded-xl text-[11px] font-bold tracking-widest transition-all duration-200 group relative justify-center px-0 py-4 ${
                activeTab === item.name 
                ? "bg-white/5 text-white border-l-2 border-[#c2410c]" 
                : "text-white/40 hover:text-white hover:bg-white/[0.02]"
              }`}
            >
              <item.icon className={`w-5 h-5 shrink-0 transition-colors ${activeTab === item.name ? "text-[#c2410c]" : "text-white/20 group-hover:text-white/40"}`} />
              
              {activeTab === item.name && (
                <motion.div 
                  layoutId="collapsedActive"
                  className="absolute left-0 w-[4px] h-6 bg-[#c2410c] rounded-r-full"
                />
              )}
              
              <div className="absolute left-[calc(100%+12px)] px-3 py-2.5 bg-[#202024] text-white text-[10px] tracking-widest font-bold rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 border border-white/10 shadow-2xl shadow-black/50">
                {item.name}
              </div>
            </button>
          ))}
        </nav>

        <div className="mt-auto" />
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-[#09090b]">
        {/* Header */}
        <header className="h-16 border-b border-white/5 px-10 flex items-center justify-between sticky top-0 bg-[#09090b]/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-6">
            <h2 className="text-sm font-bold tracking-tight uppercase whitespace-nowrap text-white/60">
              {activeTab === "DASHBOARD HOME" 
                ? "Dashboard" 
                : activeTab === "STAFF MANAGEMENT" || activeTab === "SERMON ARCHIVE" || activeTab === "PRAYER REQUESTS" || activeTab === "MINISTRY OVERSIGHT"
                  ? "The Digital Sanctuary" 
                  : "Sanctuary Admin"}
            </h2>
            <div className="relative w-96 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-[#c2410c] transition-colors" />
              <Input 
                placeholder={
                  activeTab === "STAFF MANAGEMENT" 
                    ? "Search staff, elders, or departments..." 
                    : activeTab === "SERMON ARCHIVE"
                      ? "Search sermons by keyword, series, or preacher..."
                      : "Search the sanctuary..."
                }
                className="bg-white/5 border-none pl-11 h-9 text-xs rounded-lg focus-visible:ring-1 focus-visible:ring-[#c2410c]/50 placeholder:text-white/20"
                value={activeTab === "STAFF MANAGEMENT" ? staffSearch : ""}
                onChange={(e) => activeTab === "STAFF MANAGEMENT" ? setStaffSearch(e.target.value) : null}
              />
            </div>
          </div>

          <div className="flex items-center gap-8">
            <button className="text-white/40 hover:text-white transition-colors">
              <Moon className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-4 pl-4 border-l border-white/10">
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-4 hover:opacity-80 transition-opacity outline-none">
                  <div className="text-right">
                    <p className="text-[12px] font-bold tracking-tight">Admin Profile</p>
                    <p className="text-[10px] text-white/40 font-medium font-sans">Ministry Lead</p>
                  </div>
                  <Avatar className="h-10 w-10 border-2 border-white/5">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>AD</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-[#121214] border-white/10 text-white">
                  <DropdownMenuLabel className="font-serif text-sm">Account & Actions</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-white/5" />
                  <DropdownMenuItem className="focus:bg-white/5 focus:text-white cursor-pointer py-3">
                    <Button size="sm" className="w-full bg-[#c2410c] hover:bg-[#9a3412] text-white font-bold tracking-widest text-[10px] h-9">
                      QUICK GIVE
                    </Button>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-white/5" />
                  <DropdownMenuItem className="focus:bg-white/5 focus:text-white cursor-pointer py-3 gap-3">
                    <Settings className="w-4 h-4 text-white/40" />
                    <span className="text-xs font-bold tracking-widest uppercase">Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="focus:bg-white/5 focus:text-white cursor-pointer py-3 gap-3">
                    <LifeBuoy className="w-4 h-4 text-white/40" />
                    <span className="text-xs font-bold tracking-widest uppercase">Support</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-[1600px] mx-auto space-y-8">
          {activeTab === "DASHBOARD HOME" ? (
            <>
              <div>
                <h2 className="text-3xl font-serif font-bold tracking-tight mb-1">👋 Welcome, Sanctuary Admin</h2>
                <p className="text-white/40 text-base max-w-2xl leading-relaxed">
                  Welcome to your administrative sanctuary. Manage your congregation, oversee ministries, and track the spiritual growth of Bubiashie Central with reverence and precision.
                </p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Total Members */}
                <div className="bg-[#121214] border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-[#c2410c]/10 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-[#c2410c]" />
                    </div>
                    <span className="text-xs font-bold text-[#22c55e] bg-[#22c55e]/10 px-3 py-1 rounded-full">+12% this month</span>
                  </div>
                  <p className="text-white/40 text-xs font-bold tracking-[0.2em] mb-2 uppercase">TOTAL MEMBERS</p>
                  <h3 className="text-5xl font-serif font-bold">2,842</h3>
                  <div className="mt-4 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "85%" }}
                      className="h-full bg-[#22c55e]"
                    />
                  </div>
                </div>

                {/* Monthly Tithes */}
                <div className="bg-[#121214] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-[#c2410c]/10 rounded-xl flex items-center justify-center">
                      <ArrowUpRight className="w-6 h-6 text-[#c2410c]" />
                    </div>
                    <span className="text-xs font-bold text-[#c2410c]/60">Goal: 95%</span>
                  </div>
                  <p className="text-white/40 text-xs font-bold tracking-[0.2em] mb-2 uppercase">MONTHLY TITHES</p>
                  <h3 className="text-5xl font-serif font-bold">₵45.2k</h3>
                  <div className="mt-4 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "75%" }}
                      className="h-full bg-[#c2410c]"
                    />
                  </div>
                </div>

                {/* Prayer Requests */}
                <div 
                  onClick={() => setActiveTab("PRAYER REQUESTS")}
                  className="bg-[#121214] border border-white/5 rounded-2xl p-6 relative overflow-hidden cursor-pointer hover:bg-white/[0.02] transition-colors group"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">
                      <MessageSquare className="w-6 h-6 text-white/60" />
                    </div>
                    <span className="text-xs font-bold text-red-500 bg-red-500/10 px-3 py-1 rounded-full uppercase tracking-tighter">URGENT</span>
                  </div>
                  <p className="text-white/40 text-xs font-bold tracking-[0.2em] mb-2 uppercase">PRAYER REQUESTS</p>
                  <h3 className="text-5xl font-serif font-bold">18 <span className="text-2xl text-white/40 font-serif lowercase">Pending</span></h3>
                  <div className="mt-4 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "40%" }}
                      className="h-full bg-red-500"
                    />
                  </div>
                </div>
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Member Attendance Chart */}
                <div className="lg:col-span-2 bg-[#121214] border border-white/5 rounded-2xl p-6">
                  <div className="flex justify-between items-center mb-8">
                    <div>
                      <h4 className="text-lg font-bold font-serif mb-1">Member Attendance</h4>
                      <p className="text-white/40 text-xs text-sans">Weekly engagement metrics for the last 6 months</p>
                    </div>
                    <div className="flex bg-white/5 rounded-lg p-1">
                      <button className="px-3 py-1 text-[10px] font-bold rounded-md bg-white/10 text-white">Weekly</button>
                      <button className="px-3 py-1 text-[10px] font-bold rounded-md text-white/40 hover:text-white transition-colors">Monthly</button>
                    </div>
                  </div>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={attendanceData}>
                        <defs>
                          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#c2410c" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#c2410c" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                        <XAxis 
                          dataKey="name" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#ffffff20', fontSize: 10, fontWeight: 700 }}
                          dy={20}
                        />
                        <YAxis hide />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#121214', border: '1px solid #ffffff10', borderRadius: '12px' }}
                          itemStyle={{ color: '#fff', fontSize: '12px' }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="value" 
                          stroke="#c2410c" 
                          strokeWidth={3}
                          fillOpacity={1} 
                          fill="url(#colorValue)" 
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Upcoming Events */}
                <div className="bg-[#121214] border border-white/5 rounded-2xl p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h4 className="text-lg font-bold font-serif">Upcoming Events</h4>
                    <button className="text-[10px] font-bold text-[#c2410c] hover:underline tracking-widest">VIEW ALL</button>
                  </div>
                  <div className="space-y-4">
                    {upcomingEvents.map((event) => (
                      <div key={event.id} className="flex gap-4 group cursor-pointer p-1.5 rounded-xl hover:bg-white/[0.02] transition-colors">
                        <div className="w-12 h-14 bg-white/5 border border-white/5 rounded-xl flex flex-col items-center justify-center shrink-0">
                          <span className="text-[9px] text-white/40 font-bold tracking-tighter">{event.month}</span>
                          <span className="text-lg font-bold font-serif leading-none mt-1">{event.day}</span>
                        </div>
                        <div className="flex-1">
                          <h5 className="text-sm font-bold group-hover:text-[#c2410c] transition-colors mb-0.5">{event.title}</h5>
                          <p className="text-[11px] text-white/40 line-clamp-2 leading-tight">{event.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-6 py-3 bg-white/5 border border-white/5 rounded-xl flex items-center justify-center gap-2 text-[11px] font-bold hover:bg-white/10 transition-all">
                    <Plus className="w-3.5 h-3.5" /> Add New Event
                  </button>
                </div>
              </div>

              {/* Recent Giving Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-[#121214] border border-white/5 rounded-2xl p-6">
                  <div className="mb-8">
                    <h4 className="text-lg font-bold font-serif mb-1">Recent Sanctuary Giving</h4>
                    <p className="text-white/40 text-xs">Real-time donation stream and weekly trend</p>
                  </div>
                  <div className="space-y-6">
                    {recentGiving.map((giving) => (
                      <div key={giving.id} className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 bg-white/5 border border-white/5">
                          <AvatarFallback className="bg-transparent text-white/20">
                            <User className="w-4 h-4" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h5 className="text-sm font-bold">{giving.user}</h5>
                          <div className="flex items-center gap-2 text-[9px] font-bold text-white/40 tracking-widest uppercase mt-0.5 font-sans">
                            <span>{giving.type}</span>
                            <span className="w-1 h-1 bg-white/10 rounded-full" />
                            <span className="flex items-center gap-1 font-sans"><Clock className="w-2.5 h-2.5" /> {giving.time}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[14px] font-bold text-[#c2410c]">{giving.amount}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#121214] border border-white/5 rounded-2xl p-6 relative min-h-[300px]">
                  <div className="absolute top-6 right-6 flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#c2410c]" />
                      <span className="text-[9px] font-bold text-white/40 tracking-widest uppercase font-sans">TITHES</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-white/20" />
                      <span className="text-[9px] font-bold text-white/40 tracking-widest uppercase font-sans">PROJECT FUND</span>
                    </div>
                  </div>
                  <div className="h-full pt-12">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={givingData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                        <XAxis 
                          dataKey="name" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#ffffff20', fontSize: 10, fontWeight: 700 }}
                          dy={15}
                        />
                        <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ display: 'none' }} />
                        <Bar dataKey="tithes" stackId="a" radius={[4, 4, 0, 0]} barSize={40}>
                          {givingData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index % 2 === 0 ? "#c2410c" : "#9a3412"} />
                          ))}
                        </Bar>
                        <Bar dataKey="project" stackId="a" fill="#ffffff10" radius={[4, 4, 0, 0]} barSize={40} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          ) : activeTab === "STAFF MANAGEMENT" ? (
            <div className="space-y-8 animate-fade-in">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-3xl font-serif font-bold tracking-tight mb-1">Staff & Leadership</h2>
                  <p className="text-white/40 text-base leading-relaxed">
                    Manage the hearts and hands of Bubiashie Central.
                  </p>
                </div>
                <Button className="bg-[#c2410c] hover:bg-[#9a3412] text-white font-bold tracking-widest text-[11px] py-5 px-6 rounded-xl shadow-lg ring-offset-[#09090b] focus:ring-2 focus:ring-[#c2410c]">
                  <Plus className="w-4 h-4 mr-2" /> ADD NEW STAFF
                </Button>
              </div>

              {/* Staff Tabs */}
              <div className="flex border-b border-white/5 gap-8 overflow-x-auto pb-px">
                {staffDepartments.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setStaffFilter(tab)}
                    className={`pb-4 text-xs font-bold tracking-widest transition-all relative ${
                      staffFilter === tab ? "text-white" : "text-white/40 hover:text-white/60"
                    }`}
                  >
                    {tab.toUpperCase()}
                    {staffFilter === tab && (
                      <motion.div 
                        layoutId="tabUnderline"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#c2410c]" 
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Staff Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredStaff.map((member) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-[#121214] border border-white/5 rounded-2xl p-6 relative group hover:border-white/10 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-6">
                      <Avatar className="h-16 w-16 border-2 border-white/5 rounded-2xl">
                        <AvatarImage src={member.avatar} className="object-cover" />
                        <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className={`text-[9px] font-bold px-3 py-1 rounded-full tracking-widest transition-colors ${
                        member.status === "ACTIVE" ? "bg-[#22c55e]/10 text-[#22c55e]" : "bg-[#c2410c]/10 text-[#c2410c]"
                      }`}>
                        {member.status}
                      </span>
                    </div>

                    <div className="space-y-1 mb-6">
                      <h4 className="text-lg font-bold font-serif leading-tight group-hover:text-[#c2410c] transition-colors">{member.name}</h4>
                      <p className="text-[10px] text-[#c2410c] font-bold tracking-widest uppercase">{member.role}</p>
                    </div>

                    <div className="space-y-3 pt-6 border-t border-white/5">
                      <div className="flex items-center gap-3 text-white/40 group-hover:text-white/60 transition-colors">
                        <Mail className="w-4 h-4" />
                        <span className="text-xs font-medium">{member.email}</span>
                      </div>
                      <div className="flex items-center gap-3 text-white/40 group-hover:text-white/60 transition-colors">
                        <Phone className="w-4 h-4" />
                        <span className="text-xs font-medium">{member.phone}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-8 pt-6 border-t border-white/5">
                      <span className="text-[10px] text-white/20 font-bold tracking-widest uppercase">JOINED {member.joined}</span>
                      <button className="text-white/20 hover:text-white transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Recent Actions List */}
              <div className="bg-[#121214] border border-white/5 rounded-2xl p-8">
                <div className="flex justify-between items-center mb-8">
                  <h4 className="text-xl font-bold font-serif">Recent Administrative Actions</h4>
                  <button className="text-[10px] font-bold text-[#c2410c] hover:underline tracking-widest">VIEW ALL LOGS</button>
                </div>
                <div className="space-y-4">
                  {adminLogs.map((log) => (
                    <div key={log.id} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/[0.02] transition-colors group cursor-pointer border border-transparent hover:border-white/5">
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-[#c2410c]/10 transition-colors">
                          <log.icon className="w-5 h-5 text-white/40 group-hover:text-[#c2410c] transition-colors" />
                        </div>
                        <div>
                          <h5 className="font-bold text-[15px]">{log.action}</h5>
                          <p className="text-[10px] text-white/30 font-bold tracking-widest uppercase mt-0.5">{log.details}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-white/10 group-hover:text-white/30 transition-colors" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : activeTab === "SERMON ARCHIVE" ? (
            <div className="space-y-8 animate-fade-in pb-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-[32px] font-sans font-bold tracking-tight mb-2">Sermon Archive</h2>
                  <p className="text-white/70 text-[15px] leading-relaxed max-w-2xl">
                    Curate and manage the spiritual library of Christ Apostolic Church.
                  </p>
                </div>
                <Button className="bg-[#e14f43] hover:bg-[#c93f35] text-white font-medium text-sm py-5 px-5 rounded-xl border-none">
                  <Upload className="w-[18px] h-[18px] mr-2" /> Upload New Sermon
                </Button>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Archive Growth */}
                <div className="bg-[#18181b] border border-white/5 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
                  <p className="text-white/60 text-[11px] tracking-[0.1em] mb-6 uppercase font-medium">Archive Growth</p>
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-[44px] font-sans font-bold leading-none mb-2">1,284</h3>
                      <span className="text-[13px] font-medium text-[#f0857a]">+12 this month</span>
                    </div>
                    <div className="flex items-end gap-[5px] h-14">
                      <div className="w-2.5 rounded-t-[3px] bg-[#3a1a1a]" style={{ height: '35%' }} />
                      <div className="w-2.5 rounded-t-[3px] bg-[#612220]" style={{ height: '50%' }} />
                      <div className="w-2.5 rounded-t-[3px] bg-[#8d2a26]" style={{ height: '65%' }} />
                      <div className="w-2.5 rounded-t-[3px] bg-[#c43c36]" style={{ height: '80%' }} />
                      <div className="w-2.5 rounded-[3px] bg-[#e14f43]" style={{ height: '100%' }} />
                    </div>
                  </div>
                </div>

                {/* Active Series */}
                <div className="bg-[#18181b] border border-white/5 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
                  <p className="text-white/60 text-[11px] tracking-[0.1em] mb-6 uppercase font-medium">Active Series</p>
                  <div>
                    <h3 className="text-[44px] font-sans font-bold leading-none mb-3">8</h3>
                    <div className="flex items-center">
                      <span className="flex items-center justify-center w-[28px] h-[28px] text-[10px] font-medium text-white bg-[#0e8eb8] rounded-full z-10">YR</span>
                      <span className="flex items-center justify-center w-[28px] h-[28px] text-[10px] font-medium text-white bg-[#e14f43] rounded-full ring-[3px] ring-[#18181b] -ml-2 z-20">LW</span>
                      <span className="flex items-center justify-center w-[28px] h-[28px] text-[10px] font-medium text-white/50 bg-[#3f3f46] rounded-full ring-[3px] ring-[#18181b] -ml-2 z-30">SF</span>
                    </div>
                  </div>
                </div>

                {/* Global Reach */}
                <div className="bg-[#18181b] border border-white/5 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
                  <p className="text-white/60 text-[11px] tracking-[0.1em] mb-6 uppercase font-medium">Global Reach</p>
                  <div>
                    <h3 className="text-[44px] font-sans font-bold leading-none mb-3">45.2k</h3>
                    <p className="text-white/50 text-[13px] font-medium">Total Views</p>
                  </div>
                </div>
              </div>

              {/* Recent Uploads Table */}
              <div className="bg-[#1c1c21] border border-white/5 rounded-2xl p-6 pb-4 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h4 className="text-[17px] font-bold font-sans">Recent Uploads</h4>
                  <div className="flex items-center gap-3">
                    <button className="w-9 h-9 rounded-lg bg-[#2e2e34] hover:bg-[#383840] transition-colors flex items-center justify-center border-none">
                      <SlidersHorizontal className="w-[18px] h-[18px] text-white/80" />
                    </button>
                    <button className="w-9 h-9 rounded-lg bg-[#2e2e34] hover:bg-[#383840] transition-colors flex items-center justify-center border-none">
                      <ListPlus className="w-[18px] h-[18px] text-white/80" />
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto pb-4">
                  <table className="w-full min-w-[700px] border-collapse">
                    <thead>
                      <tr>
                        <th className="text-left pb-4 text-[12px] font-medium text-white/60 uppercase tracking-widest px-2">Sermon</th>
                        <th className="text-left pb-4 text-[12px] font-medium text-white/60 uppercase tracking-widest px-2">Series</th>
                        <th className="text-left pb-4 text-[12px] font-medium text-white/60 uppercase tracking-widest px-2 w-[120px]">Preacher</th>
                        <th className="text-left pb-4 text-[12px] font-medium text-white/60 uppercase tracking-widest px-2 w-[100px]">Date</th>
                        <th className="text-left pb-4 text-[12px] font-medium text-white/60 uppercase tracking-widest px-2">Views</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y-0">
                      {sermonArchiveRows.map((row) => (
                        <tr key={row.id} className="group hover:bg-white/[0.03] transition-colors rounded-xl">
                          <td className="py-5 px-2">
                            <div className="flex items-center gap-5">
                              <div className="relative w-[110px] h-[62px] rounded-lg overflow-hidden shrink-0 bg-white/5 border border-white/10 shadow-sm">
                                {row.thumbUrl && <img src={row.thumbUrl} className="w-full h-full object-cover opacity-80" alt="" />}
                                <div className="absolute inset-0 flex items-center justify-center">
                                  {row.type === "Video" ? (
                                    <div className="w-[26px] h-[26px] rounded-full bg-white flex items-center justify-center shadow-md">
                                      <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[7px] border-l-black border-b-[5px] border-b-transparent ml-0.5" />
                                    </div>
                                  ) : (
                                    <div className="flex items-center justify-center text-white">
                                      <Mic className="w-4 h-4 drop-shadow-md" />
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div>
                                <h5 className="text-[15px] font-semibold text-white mb-2 leading-none">{row.title}</h5>
                                <div className="flex items-center gap-1.5 text-[11px] text-white/50 font-medium">
                                  {row.type === "Video" ? <Video className="w-3.5 h-3.5" /> : <FileText className="w-3 h-3" />}
                                  <span>{row.type === "Video" ? "HD Video Available" : "Audio Podcast"}</span>
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-5 px-2">
                            <span className="inline-block px-[14px] py-[6px] rounded-full bg-white/[0.08] text-[11.5px] font-medium text-white/90">
                              {row.series}
                            </span>
                          </td>
                          <td className="py-5 px-2">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8 rounded-full border border-white/10 shrink-0">
                                <AvatarImage src={row.preacherAvatarUrl} className="rounded-full object-cover" />
                                <AvatarFallback className="bg-[#2a2a30] text-[10px] text-white/70">P</AvatarFallback>
                              </Avatar>
                              <div className="text-[14px] text-white font-medium max-w-[80px] leading-[1.2]">
                                {row.preacher}
                              </div>
                            </div>
                          </td>
                          <td className="py-5 px-2">
                            <div className="text-[14px] text-white/80 max-w-[50px] leading-[1.2]">
                              {row.date.split(" ").map((str, i) => (
                                <div key={i}>{str}</div>
                              ))}
                            </div>
                          </td>
                          <td className="py-5 px-2">
                            <div className="flex items-center gap-2 text-[14px] text-white/90 font-medium">
                              <Eye className="w-4 h-4 text-[#e14f43]" /> {formatCompact(row.views)}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-2 pt-6 border-t border-white/5">
                  <span className="text-[13px] text-white/50 font-medium">Showing 1-10 of 1,284 sermons</span>
                  <div className="flex items-center gap-3">
                    <Button variant="secondary" className="bg-[#2e2e34] hover:bg-[#383840] text-white/80 hover:text-white font-medium text-[13px] h-[34px] px-5 rounded-lg border-none shadow-sm transition-colors">Previous</Button>
                    <Button variant="secondary" className="bg-[#2e2e34] hover:bg-[#383840] text-white/80 hover:text-white font-medium text-[13px] h-[34px] px-5 rounded-lg border-none shadow-sm transition-colors">Next</Button>
                  </div>
                </div>
              </div>

              {/* Quick Actions / New Modules */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                <div className="bg-[#1c1c21] border border-white/5 rounded-2xl p-6 flex items-center gap-[18px] relative overflow-hidden group hover:bg-[#25252a] transition-all duration-300 cursor-pointer shadow-sm">
                  <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-gradient-to-b from-[#e14f43] to-[#b91c1c]" />
                  <div className="w-[46px] h-[46px] rounded-xl bg-[#351d1c]/80 flex items-center justify-center shrink-0">
                    <ListPlus className="w-5 h-5 text-[#f87171]" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-[15px] text-white mb-1">New Series</h5>
                    <p className="text-[12px] text-white/50 font-medium">Create a thematic grouping</p>
                  </div>
                </div>
                
                <div className="bg-[#1c1c21] border border-white/5 rounded-2xl p-6 flex items-center gap-[18px] relative overflow-hidden group hover:bg-[#25252a] transition-all duration-300 cursor-pointer shadow-sm">
                  <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-gradient-to-b from-[#0ea5e9] to-[#0369a1]" />
                  <div className="w-[46px] h-[46px] rounded-xl bg-[#1d2d38] flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-[#38bdf8]" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-[15px] text-white mb-1">AI Transcription</h5>
                    <p className="text-[12px] text-white/50 font-medium">Convert audio to text</p>
                  </div>
                </div>
                
                <div className="bg-[#1c1c21] border border-white/5 rounded-2xl p-6 flex items-center gap-[18px] group hover:bg-[#25252a] transition-all duration-300 cursor-pointer shadow-sm">
                  <div className="w-[46px] h-[46px] rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center shrink-0">
                    <Share2 className="w-5 h-5 text-white/50" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-[15px] text-white mb-1">Distribution</h5>
                    <p className="text-[12px] text-white/50 font-medium">Push to mobile app & TV</p>
                  </div>
                </div>
              </div>

            </div>
          ) : activeTab === "PRAYER REQUESTS" ? (
            <div key="prayer-requests-page" className="space-y-8 animate-fade-in pb-10">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <h2 className="text-[34px] font-sans font-bold tracking-tight mb-2">Sanctuary Intercessions</h2>
                  <p className="text-white/60 text-[16px] leading-relaxed max-w-2xl">
                    Managing the collective spiritual heartbeat of the community.
                  </p>
                </div>
                <div className="flex gap-4">
                  <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 text-white/80 font-medium text-sm py-5 px-6 rounded-xl transition-all">
                    Export Ledger
                  </Button>
                  <Button className="bg-[#e14f43] hover:bg-[#c93f35] text-white font-medium text-sm py-5 px-6 rounded-xl border-none shadow-lg">
                    <Plus className="w-[18px] h-[18px] mr-2" /> New Request
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Prayer Column */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Stats Row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-[#18181b] border border-white/5 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between h-[120px] shadow-sm">
                      <p className="text-white/40 text-[10px] tracking-[0.15em] uppercase font-bold">Active Now</p>
                      <div className="flex items-center justify-between">
                        <h3 className="text-[32px] font-sans font-bold leading-none">42</h3>
                        <Waves className="w-6 h-6 text-[#e14f43]/40" />
                      </div>
                    </div>
                    <div className="bg-[#18181b] border border-white/5 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between h-[120px] shadow-sm">
                      <p className="text-white/40 text-[10px] tracking-[0.15em] uppercase font-bold">Total Intercessions</p>
                      <div className="flex items-center justify-between">
                        <h3 className="text-[32px] font-sans font-bold leading-none">1,208</h3>
                        <Heart className="w-6 h-6 text-[#0ea5e9]/40" />
                      </div>
                    </div>
                    <div className="bg-[#18181b] border border-white/5 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between h-[120px] shadow-sm">
                      <p className="text-white/40 text-[10px] tracking-[0.15em] uppercase font-bold">Answered This Week</p>
                      <div className="flex items-center justify-between">
                        <h3 className="text-[32px] font-sans font-bold leading-none">14</h3>
                        <CheckCircle2 className="w-6 h-6 text-[#22c55e]/40" />
                      </div>
                    </div>
                  </div>

                  {/* Prayer Feed */}
                  <div className="space-y-4">
                    {dashboardPrayerRequests.map((request) => (
                      <div 
                        key={request.id} 
                        className={`relative bg-[#1c1c21] border-l-[3px] rounded-2xl p-7 shadow-lg transition-all hover:bg-[#212126] ${
                          request.isPraiseReport ? 'border-l-[#22c55e]' : 
                          request.status === 'Urgent' ? 'border-l-[#e14f43]' : 'border-l-[#0ea5e9]'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-6">
                          <div className="flex gap-4">
                            <Avatar className="h-12 w-12 rounded-full border border-white/10 ring-2 ring-white/5">
                              <AvatarImage src={request.avatar} className="object-cover" />
                              <AvatarFallback>{request.user[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <h4 className="text-[17px] font-bold text-white mb-1">{request.user}</h4>
                              <p className="text-[13px] text-white/50 font-medium">
                                Posted {request.time} • <span className={`${
                                  request.status === 'Urgent' ? 'text-[#e14f43]' : 
                                  request.status === 'Praise Report' ? 'text-[#22c55e]' : 'text-[#0ea5e9]'
                                }`}>{request.status}</span>
                              </p>
                            </div>
                          </div>
                          <span className="px-3 py-1.5 bg-white/[0.03] border border-white/5 rounded-full text-[10px] font-bold tracking-widest text-white/40 uppercase">
                            {request.category}
                          </span>
                        </div>

                        <div className="relative mb-8">
                          <Quote className="absolute -left-2 -top-2 w-8 h-8 text-white/[0.02] rotate-180" />
                          <p className="text-[15px] leading-relaxed text-white/80 font-medium italic relative z-10 px-2">
                            "{request.text}"
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-6 border-t border-white/5">
                          <div className="flex items-center gap-4">
                            <div className="flex -space-x-2">
                              {[1, 2, 3].map((i) => (
                                <div key={i} className="w-7 h-7 rounded-full bg-[#2a2a30] border-2 border-[#1c1c21] flex items-center justify-center text-[9px] font-bold text-white/40">
                                  {['JD', 'ML', '+8'][i-1]}
                                </div>
                              ))}
                            </div>
                            <span className="text-[11px] font-bold tracking-widest text-white/20 uppercase">Interceding Now</span>
                          </div>
                          
                          {request.isPraiseReport ? (
                            <button className="flex items-center gap-2 text-[11px] font-bold text-[#22c55e] hover:underline uppercase tracking-widest transition-all">
                              Read Full Testimony <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <Button size="sm" className="bg-[#e14f43] hover:bg-[#c93f35] text-[11px] font-bold uppercase tracking-widest px-6 h-9 rounded-xl border-none">
                              <Zap className="w-3.5 h-3.5 mr-2" /> Pray
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sidebar Column */}
                <div className="space-y-8">
                  {/* Community Pulse */}
                  <div className="bg-[#1c1c21] border border-white/5 rounded-3xl p-7 shadow-xl">
                    <h4 className="text-[11px] font-bold tracking-[0.2em] text-white/20 uppercase mb-6">Community Pulse</h4>
                    <div className="space-y-8">
                      <div>
                        <div className="flex justify-between items-end mb-3">
                          <span className="text-[13px] font-bold text-white/80">Weekly Goal: 5,000 Prayers</span>
                          <span className="text-[13px] font-bold text-[#e14f43]">82%</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: "82%" }} className="h-full bg-[#e14f43] rounded-full" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-[#24242a] rounded-2xl p-5 border border-white/5">
                          <p className="text-[10px] font-bold tracking-widest text-white/20 uppercase mb-2">Intercessors</p>
                          <h5 className="text-2xl font-bold">342</h5>
                        </div>
                        <div className="bg-[#24242a] rounded-2xl p-5 border border-white/5">
                          <p className="text-[10px] font-bold tracking-widest text-white/20 uppercase mb-2">Response Time</p>
                          <h5 className="text-2xl font-bold">14m</h5>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Recent Answers */}
                  <div className="bg-[#1c1c21] border border-white/5 rounded-3xl p-7 shadow-xl">
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="text-[11px] font-bold tracking-[0.2em] text-white/20 uppercase">Recent Answers</h4>
                      <TrendingUp className="w-4 h-4 text-white/10" />
                    </div>
                    <div className="space-y-6 relative">
                      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/5" />
                      {answeredPrayers.map((report, i) => (
                        <div key={i} className="pl-6 relative">
                          <div className="absolute left-0 top-[6px] w-[15px] h-[15px] rounded-full bg-[#1c1c21] border-2 border-[#0ea5e9] flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9]" />
                          </div>
                          <h6 className="text-[14px] font-bold text-white mb-1">{report.title}</h6>
                          <p className="text-[12px] text-white/40 leading-relaxed font-medium">{report.description}</p>
                        </div>
                      ))}
                    </div>
                    <Button variant="ghost" className="w-full mt-8 py-6 text-white/40 hover:text-white/60 text-[11px] font-bold uppercase tracking-[0.15em] hover:bg-white/[0.02] border border-white/5 rounded-2xl">
                      View All Testimonies
                    </Button>
                  </div>

                  {/* Request Flux */}
                  <div className="bg-[#1c1c21] border border-white/5 rounded-3xl p-7 shadow-xl">
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="text-[11px] font-bold tracking-[0.2em] text-white/20 uppercase">Request Flux</h4>
                      <History className="w-4 h-4 text-white/10" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['GRIEF', 'HEALING (URGENT)', 'FINANCIAL', 'RELATIONSHIPS', 'YOUTH', 'GLOBAL MISSION'].map((tag) => (
                        <span key={tag} className="px-3 py-2 bg-[#2a2a30] hover:bg-[#32323a] transition-colors rounded-lg text-[9px] font-bold tracking-widest text-white/60 cursor-pointer">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : activeTab === "MINISTRY OVERSIGHT" ? (
            <div className="space-y-12 animate-fade-in pb-10">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <h2 className="text-[34px] font-sans font-bold tracking-tight mb-2">Portfolio Overview</h2>
                  <p className="text-white/60 text-[16px] leading-relaxed max-w-2xl">
                    Managing 12 Active Ministries & 42 Volunteer Leaders
                  </p>
                </div>
                <div className="flex gap-4">
                  <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 text-white/80 font-medium text-sm py-5 px-6 rounded-xl transition-all">
                    <SlidersHorizontal className="w-[18px] h-[18px] mr-2" /> Filter
                  </Button>
                  <Button className="bg-[#e14f43] hover:bg-[#c93f35] text-white font-medium text-sm py-5 px-6 rounded-xl border-none shadow-lg">
                    <Plus className="w-[18px] h-[18px] mr-2" /> Add New Ministry
                  </Button>
                </div>
              </div>

              {/* Grid of Ministries */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {oversightMinistries.map((ministry) => (
                  <div 
                    key={ministry.id} 
                    className="bg-[#1c1c21] border border-white/5 rounded-[24px] p-7 transition-all hover:bg-[#222228] group relative flex flex-col h-full"
                  >
                    <div className="flex justify-between items-start mb-8">
                      <div className={`p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 text-white/60 group-hover:text-white group-hover:bg-white/[0.06] transition-all`}>
                        <ministry.icon className="w-6 h-6" style={{ color: ministry.color }} />
                      </div>
                      <span className="px-2.5 py-1 bg-white/[0.03] border border-white/5 rounded-lg text-[9px] font-bold tracking-widest text-white/40 uppercase">
                        {ministry.status}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">{ministry.name}</h3>
                    <p className="text-[13px] text-white/40 leading-relaxed font-medium mb-8">
                      {ministry.description}
                    </p>

                    <div className="space-y-4 mb-8">
                      <div className="flex justify-between items-center">
                        <span className="text-[12px] text-white/30 font-medium">{ministry.metrics.label}</span>
                        <span className="text-[12px] text-white/90 font-bold">{ministry.metrics.value}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[12px] text-white/30 font-medium">{ministry.leader.roleLabel}</span>
                        <div className="flex items-center gap-2">
                          <Avatar className="w-5 h-5">
                            <AvatarImage src={ministry.leader.avatar} />
                            <AvatarFallback>{ministry.leader.name[0]}</AvatarFallback>
                          </Avatar>
                          <span className="text-[12px] text-white/90 font-bold">{ministry.leader.name}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-auto space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold tracking-widest text-white/20 uppercase">Budget Utilization</span>
                        <span className="text-[10px] font-bold text-white/60">{ministry.budget}%</span>
                      </div>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all duration-1000" 
                          style={{ width: `${ministry.budget}%`, backgroundColor: ministry.color }} 
                        />
                      </div>
                      
                      <div className="pt-6 mt-4 border-t border-white/5 flex justify-between items-center">
                        <span className="text-[11px] font-medium text-white/30 truncate max-w-[150px]">{ministry.footerText}</span>
                        <button className="text-[11px] font-bold text-white/80 hover:text-white flex items-center gap-1.5 transition-all">
                          {ministry.footerAction} <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Global Updates Table */}
              <div className="mt-16 space-y-6">
                <h3 className="text-xl font-bold">Recent Global Updates</h3>
                <div className="bg-[#141417]/50 rounded-[28px] border border-white/5 overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-white/[0.02] border-b border-white/5">
                        <th className="px-8 py-5 text-[10px] font-bold tracking-widest uppercase text-white/20">Activity</th>
                        <th className="px-8 py-5 text-[10px] font-bold tracking-widest uppercase text-white/20">Department</th>
                        <th className="px-8 py-5 text-[10px] font-bold tracking-widest uppercase text-white/20">Authorized By</th>
                        <th className="px-8 py-5 text-[10px] font-bold tracking-widest uppercase text-white/20 text-center">Status</th>
                        <th className="px-8 py-5 text-[10px] font-bold tracking-widest uppercase text-white/20 text-right">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {globalUpdates.map((update, i) => (
                        <tr key={i} className="border-b border-white/5 hover:bg-white/[0.01] transition-all group">
                          <td className="px-8 py-6">
                            <div className="flex flex-col gap-1">
                              <span className="text-[14px] font-bold text-white/90 group-hover:text-white transition-colors">{update.activity}</span>
                              <span className="text-[12px] text-white/30">{update.details}</span>
                            </div>
                          </td>
                          <td className="px-8 py-6">
                            <span className="text-[11px] font-bold text-[#0ea5e9] opacity-80">{update.dept}</span>
                          </td>
                          <td className="px-8 py-6">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10" />
                              <span className="text-[13px] font-medium text-white/60">{update.auth}</span>
                            </div>
                          </td>
                          <td className="px-8 py-6 text-center">
                            <span className={`px-2.5 py-1 text-[9px] font-bold tracking-widest rounded-md border text-white/60 ${
                              update.status === 'PROCESSED' ? 'border-[#0ea5e9]/20 bg-[#0ea5e9]/5' : 
                              update.status === 'COMPLETED' ? 'border-[#22c55e]/20 bg-[#22c55e]/5' : 'border-white/10 bg-white/5'
                            }`}>
                              {update.status}
                            </span>
                          </td>
                          <td className="px-8 py-6 text-right">
                            <span className="text-[13px] font-medium text-white/40">{update.date}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : activeTab === "CONTACT INBOX" ? (
            <div className="h-[calc(100vh-120px)] flex -m-10 overflow-hidden animate-fade-in font-sans">
              {/* Inbox Sidebar Navigation */}
              <div className="w-[200px] border-r border-white/5 bg-[#0d0d0f] flex flex-col p-6 gap-8">
                <Button className="bg-[#e14f43] hover:bg-[#c93f35] text-white font-bold text-[11px] uppercase tracking-widest py-6 rounded-xl border-none shadow-lg">
                  <Plus className="w-4 h-4 mr-2" /> New Message
                </Button>
                
                <div className="space-y-1">
                  {[
                    { name: 'Inbox', icon: Inbox, active: true, count: 12 },
                    { name: 'Sent', icon: Send },
                    { name: 'Drafts', icon: FilePenLine },
                    { name: 'Trash', icon: Trash2 },
                  ].map((item) => (
                    <button 
                      key={item.name}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                        item.active ? 'bg-white/5 text-white' : 'text-white/40 hover:text-white hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className={`w-4 h-4 ${item.active ? 'text-[#e14f43]' : ''}`} />
                        <span className="text-[11px] font-bold uppercase tracking-widest">{item.name}</span>
                      </div>
                      {item.count && (
                        <span className="text-[10px] font-bold text-white/20">{item.count}</span>
                      )}
                    </button>
                  ))}
                </div>

                <div className="mt-auto space-y-4">
                  <button className="flex items-center gap-3 text-white/40 hover:text-white transition-all px-4 py-2">
                    <LifeBuoy className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Ministry Help</span>
                  </button>
                </div>
              </div>

              {/* Message List Column */}
              <div className="w-[380px] border-r border-white/5 bg-[#121214] flex flex-col">
                <div className="p-7">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-bold">Inbox</h3>
                    <span className="px-2.5 py-1 bg-white/[0.03] border border-white/5 rounded-lg text-[9px] font-bold tracking-widest text-white/40 uppercase">12 New</span>
                  </div>
                  <div className="flex gap-2 mb-2">
                    {['ALL', 'UNREAD', 'STARRED'].map((f) => (
                      <button 
                        key={f}
                        className={`px-3 py-1.5 rounded-full text-[9px] font-bold tracking-widest transition-all ${
                          f === 'ALL' ? 'bg-[#e14f43] text-white' : 'bg-white/5 text-white/30 hover:text-white'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar">
                  {messages.map((msg) => (
                    <div 
                      key={msg.id}
                      className={`p-7 border-b border-white/5 cursor-pointer transition-all relative ${
                        msg.id === 1 ? 'bg-white/[0.01] border-l-2 border-l-[#e14f43]' : 'hover:bg-white/[0.01]'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-[13px] font-bold text-white/90 truncate pr-4">{msg.sender}</span>
                        <span className="text-[11px] text-white/30 font-medium shrink-0">{msg.time}</span>
                      </div>
                      <h4 className="text-[12px] font-bold text-[#e14f43] mb-2 truncate group-hover:text-white transition-colors">{msg.subject}</h4>
                      <p className="text-[12px] text-white/30 leading-relaxed line-clamp-2">{msg.preview}</p>
                      {msg.isUnread && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#e14f43]" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Message Detail View */}
              <div className="flex-1 bg-[#0d0d0f] flex flex-col overflow-hidden">
                <div className="p-10 flex-1 overflow-y-auto custom-scrollbar">
                  <div className="flex items-start justify-between mb-12">
                    <div className="flex gap-5">
                      <Avatar className="h-14 w-14 rounded-2xl border border-white/10 shadow-2xl">
                        <AvatarImage src="https://i.pravatar.cc/150?u=inbox_main" className="object-cover" />
                        <AvatarFallback>M</AvatarFallback>
                      </Avatar>
                      <div>
                        <h2 className="text-[28px] font-bold mb-1">Sunday Service Coordination</h2>
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] text-white/30 font-medium">From: Ministry Outreach Team</span>
                        </div>
                        <span className="text-[13px] text-white/20 font-medium tracking-tight"> outreach@thesanctum.org</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <button className="text-white/20 hover:text-[#fde047] transition-all"><Star className="w-5 h-5" /></button>
                      <button className="text-white/20 hover:text-white transition-all"><Reply className="w-5 h-5" /></button>
                      <button className="text-white/20 hover:text-white transition-all"><MoreHorizontal className="w-5 h-5" /></button>
                    </div>
                  </div>

                  <div className="max-w-3xl">
                    <div className="flex items-center gap-4 mb-10">
                      <div className="h-px flex-1 bg-white/5" />
                      <span className="text-[10px] font-bold tracking-[0.2em] text-white/20 uppercase whitespace-nowrap">Conversation Started Oct 25, 2023</span>
                      <div className="h-px flex-1 bg-white/5" />
                    </div>

                    <div className="space-y-6 text-[16px] text-white/80 leading-[1.8] font-medium">
                      <p>Dear Admin,</p>
                      <p>I hope this message finds you well. As we approach our final service of the month, I wanted to provide a detailed update on the logistics for the upcoming baptismal ceremony.</p>
                      
                      <div className="bg-[#18181b] border border-[#e14f43]/20 rounded-2xl p-8 my-8 relative overflow-hidden">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#e14f43]" />
                        <h5 className="text-[11px] font-bold tracking-[0.2em] text-[#e14f43] uppercase mb-5">Key Requirements:</h5>
                        <ul className="space-y-4">
                          {[
                            'Audiovisual test scheduled for 7:30 AM',
                            'Vestry preparations for 12 candidates',
                            'Livestream link needs verification by Saturday'
                          ].map((item, i) => (
                            <li key={i} className="flex items-center gap-4 text-[14px]">
                              <div className="w-1.5 h-1.5 rounded-full bg-[#e14f43]" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p>We've coordinated with the choir, and they have prepared the special arrangement for the processional. Please let us know if there are any further updates from the ministerial board.</p>
                    </div>
                  </div>
                </div>

                {/* Reply Box at the bottom */}
                <div className="p-8 border-t border-white/5 bg-[#0d0d0f]/50 backdrop-blur-xl">
                  <div className="bg-[#141417] border border-white/5 rounded-2xl overflow-hidden focus-within:border-[#e14f43]/50 transition-all shadow-2xl">
                    <div className="px-6 py-4 flex items-center justify-between border-b border-white/[0.03]">
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-[#e14f43]/10 text-[#e14f43] text-[9px] font-bold rounded-lg uppercase tracking-widest">Reply</span>
                        <span className="text-[11px] text-white/30 font-medium italic">Replying to outreach@thesanctum.org</span>
                      </div>
                    </div>
                    <textarea 
                      placeholder="Type your response here..." 
                      className="w-full bg-transparent border-none focus:ring-0 p-8 text-[15px] text-white h-[140px] resize-none placeholder:text-white/10 font-medium"
                    />
                    <div className="px-6 py-6 border-t border-white/[0.03] flex items-center justify-between">
                      <div className="flex items-center gap-8 text-white/20">
                        <button className="hover:text-white transition-all"><Paperclip className="w-5 h-5" /></button>
                        <button className="hover:text-white transition-all"><Smile className="w-5 h-5" /></button>
                        <button className="hover:text-white transition-all"><Bold className="w-5 h-5" /></button>
                      </div>
                      <Button className="bg-[#e14f43] hover:bg-[#c93f35] text-white font-bold text-[11px] uppercase tracking-widest h-11 px-8 rounded-xl border-none">
                        Send Reply <Send className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : activeTab === "BLOG CMS" ? (
            <div className="space-y-10 animate-fade-in pb-10 font-sans">
              {/* Internal CMS Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-8 -mt-4">
                <div className="flex items-center gap-12">
                  <h3 className="text-xl font-bold">The Sanctum</h3>
                  <div className="flex gap-8">
                    {['Drafts', 'Scheduled', 'Published'].map((tab) => (
                      <button 
                        key={tab}
                        className={`text-[13px] font-bold tracking-tight transition-all relative pb-2 ${
                          tab === 'Published' ? 'text-white' : 'text-white/40 hover:text-white'
                        }`}
                      >
                        {tab}
                        {tab === 'Published' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#e14f43]" />}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-4 text-white/40">
                    <button className="hover:text-white transition-all"><Bell className="w-5 h-5" /></button>
                    <button className="hover:text-white transition-all"><Settings className="w-5 h-5" /></button>
                  </div>
                  <Button className="bg-[#e14f43] hover:bg-[#c93f35] text-white font-bold text-[11px] uppercase tracking-widest py-6 px-8 rounded-xl border-none shadow-lg">
                    New Post
                  </Button>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-2 bg-[#1c1c21] border border-white/5 rounded-[28px] p-8 relative overflow-hidden group">
                  <div className="relative z-10 h-full flex flex-col justify-between">
                    <p className="text-white/40 text-[10px] tracking-[0.2em] font-bold uppercase mb-4">Total Reader Engagement</p>
                    <div>
                      <h3 className="text-6xl font-sans font-bold tracking-tighter mb-4">124.8k</h3>
                      <div className="flex items-center gap-2 text-[#22c55e] text-[13px] font-bold">
                        <TrendingUp className="w-4 h-4" /> +14% from last period
                      </div>
                    </div>
                  </div>
                  <div className="absolute right-0 bottom-0 left-0 h-[100px] bg-gradient-to-t from-[#e14f43]/10 to-transparent">
                    <svg viewBox="0 0 400 100" className="w-full h-full preserve-3d">
                      <path d="M0 80 Q 100 20 200 60 T 400 40 L 400 100 L 0 100 Z" fill="rgba(225, 79, 67, 0.1)" />
                    </svg>
                  </div>
                </div>

                <div className="bg-[#1c1c21] border border-white/5 rounded-[28px] p-8 flex flex-col justify-between">
                  <div>
                    <p className="text-white/40 text-[10px] tracking-[0.2em] font-bold uppercase mb-4">Engagement Rate</p>
                    <h3 className="text-[44px] font-sans font-bold tracking-tight">68.2%</h3>
                  </div>
                  <div className="mt-8 space-y-3">
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-[#e14f43] rounded-full w-[68%]" />
                    </div>
                  </div>
                </div>

                <div className="bg-[#1c1c21] border border-white/5 rounded-[28px] p-8 flex flex-col justify-between">
                  <div>
                    <p className="text-white/40 text-[10px] tracking-[0.2em] font-bold uppercase mb-4">Top Category</p>
                    <h3 className="text-[40px] font-sans font-bold tracking-tight mb-2">Theology</h3>
                  </div>
                  <div className="flex gap-2">
                    <span className="px-3 py-1.5 bg-[#0ea5e9]/10 text-[#0ea5e9] text-[9px] font-bold rounded-lg uppercase tracking-widest">Refined</span>
                    <span className="px-3 py-1.5 bg-white/5 text-white/40 text-[9px] font-bold rounded-lg uppercase tracking-widest">+12 New</span>
                  </div>
                </div>
              </div>

              {/* Filters & Search */}
              <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between">
                <div className="bg-[#121214] p-1.5 rounded-2xl border border-white/5 flex gap-2">
                  {['ALL POSTS', 'THEOLOGY', 'COMMUNITY', 'NEWS'].map((cat) => (
                    <button 
                      key={cat}
                      className={`px-6 py-3 rounded-xl text-[10px] font-bold tracking-widest transition-all ${
                        cat === 'ALL POSTS' ? 'bg-[#1c1c21] text-white' : 'text-white/20 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-4 flex-1 max-w-md">
                   <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <Input 
                      placeholder="Search archive..." 
                      className="bg-[#1c1c21] border-white/5 pl-11 h-12 text-sm rounded-2xl"
                    />
                  </div>
                  <button className="w-12 h-12 bg-[#1c1c21] border border-white/5 rounded-2xl flex items-center justify-center text-white/40 hover:text-white transition-all">
                    <Filter className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Publication Grid */}
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-[22px] font-bold">Recent Publications</h3>
                  <span className="text-[10px] font-bold text-white/20 tracking-widest uppercase">Showing 24 of 142 posts</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {blogPosts.map((post) => (
                    <div key={post.id} className="bg-[#1c1c21] border border-white/5 rounded-[32px] overflow-hidden group hover:bg-[#222228] transition-all flex flex-col h-full shadow-2xl">
                      <div className="relative h-64 overflow-hidden">
                        <img src={post.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c21] to-transparent" />
                        <span className={`absolute top-6 right-6 px-3 py-1.5 text-[9px] font-bold tracking-widest rounded-lg ${
                            post.status === 'PUBLISHED' ? 'bg-[#22c55e]/10 text-[#22c55e]' : 
                            post.status === 'SCHEDULED' ? 'bg-[#eab308]/10 text-[#eab308]' : 'bg-white/10 text-white/40'
                          }`}>
                            {post.status}
                        </span>
                        <div className="absolute bottom-6 left-8">
                          <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{post.category}</span>
                        </div>
                      </div>
                      <div className="p-8 pt-4 flex-1 flex flex-col">
                        <h4 className="text-xl font-bold mb-8 leading-relaxed group-hover:text-white transition-colors">{post.title}</h4>
                        <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <Avatar className="h-10 w-10 border border-white/10">
                              <AvatarImage src={post.author.avatar} />
                              <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                              <span className="text-[13px] font-bold text-white/80">{post.author.name}</span>
                              <span className="text-[11px] font-medium text-white/20">{post.date}</span>
                            </div>
                          </div>
                          <button className="text-white/20 hover:text-white transition-all"><MoreHorizontal className="w-5 h-5" /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center gap-2 pt-10">
                <button className="w-10 h-10 rounded-xl bg-white/5 text-white/40 flex items-center justify-center hover:bg-white/10 transition-all"><ChevronLeft className="w-5 h-5" /></button>
                <button className="w-10 h-10 rounded-xl bg-[#e14f43] text-white flex items-center justify-center font-bold text-[13px]">1</button>
                <button className="w-10 h-10 rounded-xl bg-white/5 text-white/60 flex items-center justify-center hover:bg-white/10 transition-all font-bold text-[13px]">2</button>
                <button className="w-10 h-10 rounded-xl bg-white/5 text-white/60 flex items-center justify-center hover:bg-white/10 transition-all font-bold text-[13px]">3</button>
                <span className="px-2 text-white/20">...</span>
                <button className="w-10 h-10 rounded-xl bg-white/5 text-white/60 flex items-center justify-center hover:bg-white/10 transition-all font-bold text-[13px]">12</button>
                <button className="w-10 h-10 rounded-xl bg-white/5 text-white/40 flex items-center justify-center hover:bg-white/10 transition-all"><ChevronRight className="w-5 h-5" /></button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-40">
              <h3 className="text-2xl font-serif font-bold text-white/20 tracking-widest uppercase">Content Coming Soon</h3>
              <p className="text-white/10 text-sm mt-2">The {activeTab} module is under development.</p>
            </div>
          )}
        </div>
      </main>

      {/* Floating Action Button */}
      <button className="fixed bottom-10 right-10 w-16 h-16 bg-white text-black rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all z-20">
        <Plus className="w-8 h-8" />
      </button>
    </div>
  );
}
