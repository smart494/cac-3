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
  Inbox
} from "lucide-react";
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

const attendanceData = [
  { name: "JAN", value: 400 },
  { name: "FEB", value: 600 },
  { name: "MAR", value: 500 },
  { name: "APR", value: 1200 },
  { name: "MAY", value: 800 },
  { name: "JUN", value: 2000 },
];

const givingData = [
  { name: "MON", tithes: 60, project: 40 },
  { name: "TUE", tithes: 45, project: 55 },
  { name: "WED", tithes: 100, project: 20 },
  { name: "THU", tithes: 55, project: 45 },
  { name: "FRI", tithes: 80, project: 20 },
  { name: "SAT", tithes: 95, project: 5 },
];

const navigation = [
  { name: "DASHBOARD HOME", icon: LayoutDashboard },
  { name: "STAFF MANAGEMENT", icon: Users },
  { name: "SERMON ARCHIVE", icon: Library },
  { name: "EVENT CALENDAR", icon: Calendar },
  { name: "MINISTRY OVERSIGHT", icon: ShieldCheck },
  { name: "PRAYER REQUESTS", icon: MessageSquare },
  { name: "BLOG CMS", icon: FileText },
  { name: "CONTACT INBOX", icon: Inbox },
];

const staffMembers = [
  { 
    id: 1, 
    name: "Elder Emmanuel Forson", 
    role: "ELDERS COUNCIL CHAIR", 
    email: "e.forson@cac.org", 
    phone: "+233 24 456 7890", 
    joined: "OCT 2018", 
    status: "ACTIVE",
    dept: "Elders Council",
    avatar: "https://i.pravatar.cc/150?u=1"
  },
  { 
    id: 2, 
    name: "Samuel Appiah", 
    role: "YOUTH MINISTRY COORDINATOR", 
    email: "s.appiah@cac.org", 
    phone: "+233 50 123 4567", 
    joined: "JAN 2021", 
    status: "ACTIVE",
    dept: "Youth Ministry",
    avatar: "https://i.pravatar.cc/150?u=2"
  },
  { 
    id: 3, 
    name: "Deaconess Mary Osei", 
    role: "WOMEN'S MINISTRY LEAD", 
    email: "m.osei@cac.org", 
    phone: "+233 20 987 6543", 
    joined: "MAY 2015", 
    status: "ON LEAVE",
    dept: "Women's Ministry",
    avatar: "https://i.pravatar.cc/150?u=3"
  },
  { 
    id: 4, 
    name: "Kofi Asante", 
    role: "MEDIA & IT DIRECTOR", 
    email: "k.asante@cac.org", 
    phone: "+233 55 222 3344", 
    joined: "MAR 2022", 
    status: "ACTIVE",
    dept: "Choir & Media",
    avatar: "https://i.pravatar.cc/150?u=4"
  },
  { 
    id: 5, 
    name: "Rev. Timothy Boakye", 
    role: "HEAD PASTOR", 
    email: "t.boakye@cac.org", 
    phone: "+233 24 111 0000", 
    joined: "SEP 2012", 
    status: "ACTIVE",
    dept: "All Personnel",
    avatar: "https://i.pravatar.cc/150?u=5"
  },
  { 
    id: 6, 
    name: "Grace Mensah", 
    role: "MUSIC DIRECTOR", 
    email: "g.mensah@cac.org", 
    phone: "+233 27 555 6677", 
    joined: "NOV 2019", 
    status: "ACTIVE",
    dept: "Choir & Media",
    avatar: "https://i.pravatar.cc/150?u=6"
  },
];

const adminLogs = [
  { id: 1, action: "Samuel Appiah was added to Youth Ministry", details: "BY ADMIN • 2 HOURS AGO", icon: Users },
  { id: 2, action: "Role updated for Deaconess Mary Osei", details: "BY ADMIN • 1 DAY AGO", icon: FileText },
];

const staffTabs = ["All Personnel", "Youth Ministry", "Women's Ministry", "Elders Council", "Choir & Media", "Maintenance"];

const recentGiving = [
  { id: 1, name: "Elder Samuel Amponsah", type: "Tithes & Offerings", time: "2 hours ago", amount: "+₵1,200.00" },
  { id: 2, name: "Anonymous Giver", type: "New Building Fund", time: "5 hours ago", amount: "+₵5,000.00" },
  { id: 3, name: "Sister Martha Boateng", type: "Monthly Pledge", time: "Yesterday", amount: "+₵450.00" },
];

const upcomingEvents = [
  { id: 1, day: "14", month: "OCT", title: "Mid-Week Revival Service", desc: "A night of spiritual awakening..." },
  { id: 2, day: "18", month: "OCT", title: "Welfare Community Reach", desc: "Providing essential supplies..." },
  { id: 3, day: "24", month: "OCT", title: "Harvest Thanksgiving Night", desc: "Annual celebration of the harvest..." },
];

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
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarCollapsed ? 90 : 288 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="bg-[#121214] border-r border-white/5 flex flex-col shrink-0 overflow-hidden relative"
      >
        <button 
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className={`px-4 py-8 flex flex-col items-center gap-4 w-full hover:bg-white/[0.02] transition-colors outline-none group`}
        >
          <div className="w-16 h-16 flex items-center justify-center shrink-0">
            <img src={churchLogo} alt="Logo" className="w-14 h-14 object-contain drop-shadow-2xl" />
          </div>
          {!isSidebarCollapsed && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center"
            >
              <h1 className="font-bold text-base leading-tight tracking-[0.2em] uppercase">CAC</h1>
              <h2 className="text-[10px] text-white/40 tracking-[0.3em] font-medium uppercase font-sans mt-1">International</h2>
              <p className="text-[9px] text-white/30 tracking-widest font-sans mt-0.5 uppercase">Bubiashie Central</p>
            </motion.div>
          )}
        </button>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center rounded-xl text-[11px] font-bold tracking-widest transition-all duration-200 group relative ${
                isSidebarCollapsed ? "justify-center px-0 py-4" : "px-4 py-3.5 gap-4"
              } ${
                activeTab === item.name 
                ? "bg-white/5 text-white border-l-2 border-[#c2410c]" 
                : "text-white/40 hover:text-white hover:bg-white/[0.02]"
              }`}
            >
              <item.icon className={`w-5 h-5 shrink-0 transition-colors ${activeTab === item.name ? "text-[#c2410c]" : "text-white/20 group-hover:text-white/40"}`} />
              {!isSidebarCollapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="whitespace-nowrap"
                >
                  {item.name}
                </motion.span>
              )}
              
              {isSidebarCollapsed && activeTab === item.name && (
                <motion.div 
                  layoutId="collapsedActive"
                  className="absolute left-0 w-1 h-6 bg-[#c2410c] rounded-r-full"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto" />
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-[#09090b]">
        {/* Header */}
        <header className="h-16 border-b border-white/5 px-10 flex items-center justify-between sticky top-0 bg-[#09090b]/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-6">
            <h2 className="text-sm font-bold tracking-tight uppercase whitespace-nowrap text-white/60">
              {activeTab === "STAFF MANAGEMENT" ? "The Digital Sanctuary" : "Sanctuary Admin"}
            </h2>
            <div className="relative w-96 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-[#c2410c] transition-colors" />
              <Input 
                placeholder={activeTab === "STAFF MANAGEMENT" ? "Search staff, elders, or departments..." : "Search the sanctuary..."}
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
                <div className="bg-[#121214] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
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
                          <h5 className="text-sm font-bold">{giving.name}</h5>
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
                {staffTabs.map((tab) => (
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
