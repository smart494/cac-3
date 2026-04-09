import { 
  Users, 
  Globe, 
  Heart, 
  Sparkles, 
  ShieldCheck, 
  Shield,
  LayoutDashboard,
  Library,
  Calendar,
  MessageSquare,
  FileText,
  Inbox
} from "lucide-react";

export type MinistryStatus = "ACTIVE" | "HIGH IMPACT" | "COMMUNITY" | "CRITICAL" | "GROWTH" | "ENGAGEMENT";
export type MinistryDetail = {
  id: number;
  name: string;
  description: string;
  icon: any;
  status: MinistryStatus;
  metrics: { label: string; value: string };
  leader: { name: string; avatar: string; roleLabel: string };
  budget: number;
  footerText: string;
  footerAction: string;
  color: string;
};

export type SermonType = "Video" | "Audio";
export type SermonRow = {
  id: number;
  title: string;
  type: SermonType;
  series: string;
  preacher: string;
  date: string;
  views: number;
  thumbUrl?: string;
  preacherAvatarUrl?: string;
};

export type PrayerStatus = "Urgent" | "In Progress" | "Praise Report";
export type PrayerRequest = {
  id: number;
  user: string;
  avatar?: string;
  time: string;
  status: PrayerStatus;
  category: string;
  text: string;
  intercessors: number;
  isPraiseReport?: boolean;
};

export const attendanceData = [
  { name: "JAN", value: 400 },
  { name: "FEB", value: 600 },
  { name: "MAR", value: 500 },
  { name: "APR", value: 1200 },
  { name: "MAY", value: 800 },
  { name: "JUN", value: 2000 },
];

export const givingData = [
  { name: "MON", tithes: 60, project: 40 },
  { name: "TUE", tithes: 45, project: 55 },
  { name: "WED", tithes: 100, project: 20 },
  { name: "THU", tithes: 55, project: 45 },
  { name: "FRI", tithes: 80, project: 20 },
  { name: "SAT", tithes: 95, project: 5 },
];

export const staffMembers = [
  { id: 1, name: "Pastor David Mensah", role: "Head Pastor", dept: "Leadership", avatar: "https://i.pravatar.cc/150?u=1", status: "ACTIVE", email: "david.m@church.org", phone: "+233 24 123 4567", joined: "2018" },
  { id: 2, name: "Elder Sarah Boateng", role: "Financial Secretary", dept: "Administration", avatar: "https://i.pravatar.cc/150?u=2", status: "ACTIVE", email: "sarah.b@church.org", phone: "+233 20 987 6543", joined: "2015" },
  { id: 3, name: "Deacon John Tetteh", role: "Facilities Manager", dept: "Operations", avatar: "https://i.pravatar.cc/150?u=3", status: "AWAY", email: "john.t@church.org", phone: "+233 55 456 7890", joined: "2020" },
  { id: 4, name: "Sister Mary Addo", role: "Youth Lead", dept: "Youth Ministry", avatar: "https://i.pravatar.cc/150?u=4", status: "ACTIVE", email: "mary.a@church.org", phone: "+233 26 543 2109", joined: "2021" },
  { id: 5, name: "Brother Kofi Appiah", role: "Tech Director", dept: "Media", avatar: "https://i.pravatar.cc/150?u=5", status: "ACTIVE", email: "kofi.a@church.org", phone: "+233 50 111 2222", joined: "2019" },
];

export const prayerRequests = [
  { id: 1, user: "Abigail Owusu", request: "Praying for quick recovery for my mother who is undergoing surgery tomorrow morning.", category: "Health", status: "Urgency", intercessors: 12, time: "2h ago", avatar: "https://i.pravatar.cc/150?u=a1" },
  { id: 2, user: "Samuel Mensah", request: "I'm starting a new business venture. Please pray for wisdom and providential doors to open.", category: "Guidance", status: "Praise", intercessors: 8, time: "5h ago", avatar: "https://i.pravatar.cc/150?u=a2" },
  { id: 3, user: "Grace Kojo", request: "Seeking prayer for peace in our family during a difficult transition period. God's grace is sufficient.", category: "Family", status: "Answered", intercessors: 24, time: "1d ago", avatar: "https://i.pravatar.cc/150?u=a3" },
];

export const oversightMinistries: MinistryDetail[] = [
  {
    id: 1,
    name: "Youth Ministry",
    description: "Empowering the next generation through faith and community.",
    icon: Users,
    status: "ACTIVE",
    metrics: { label: "Membership", value: "248 Teens" },
    leader: { name: "Marcus Thorne", roleLabel: "Lead Pastor", avatar: "https://i.pravatar.cc/150?u=m1" },
    budget: 72,
    footerText: "Next Event: Friday Night Live",
    footerAction: "Manage",
    color: "#0ea5e9"
  },
  {
    id: 2,
    name: "Outreach & Missions",
    description: "Extending the sanctuary beyond the four walls of the church.",
    icon: Globe,
    status: "HIGH IMPACT",
    metrics: { label: "Active Projects", value: "12 Global / 4 Local" },
    leader: { name: "Sarah Jenkins", roleLabel: "Director", avatar: "https://i.pravatar.cc/150?u=m2" },
    budget: 94,
    footerText: "Recent activity: 500 meals delivered",
    footerAction: "Details",
    color: "#e11d48"
  },
  {
    id: 3,
    name: "Congregational Care",
    description: "Nurturing the spiritual and emotional well-being of our members.",
    icon: Heart,
    status: "COMMUNITY",
    metrics: { label: "Support Groups", value: "8 Regular / 2 Crisis" },
    leader: { name: "Dr. Elias Vance", roleLabel: "Coordinator", avatar: "https://i.pravatar.cc/150?u=m3" },
    budget: 45,
    footerText: "Upcoming: Marriage Seminar",
    footerAction: "Connect",
    color: "#9333ea"
  }
];

export const globalUpdates = [
  { id: 1, activity: "New Van Purchase Approval", details: "For missionary travel in Northern Sector", dept: "Outreach", auth: "Finance Comm.", status: "PROCESSED", date: "Oct 24, 2023" },
  { id: 2, activity: "Sanctuary Sound System Upgrade", details: "Installation of completely new line array", dept: "Media", auth: "Elder Board", status: "COMPLETED", date: "Oct 20, 2023" },
  { id: 3, activity: "Youth Ministry Budget Increase", details: "Additional funding for Q4 upcoming crusade", dept: "Youth Ministry", auth: "Finance Comm.", status: "PENDING", date: "Oct 15, 2023" },
  { id: 4, activity: "New Cell Group Launched", details: "McCarthy Hill sector officially opened", dept: "Leadership", auth: "Head Pastor", status: "PROCESSED", date: "Oct 10, 2023" }
];

export const blogPosts = [
  {
    id: 1,
    title: "The Architecture of Stillness: Finding Peace i...",
    category: "THEOLOGY",
    status: "PUBLISHED",
    author: { name: "Marcus Thorne", avatar: "https://i.pravatar.cc/150?u=b1" },
    date: "OCT 12, 2023",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "Restoring the Digital Hearth: Online Fellowshi...",
    category: "COMMUNITY",
    status: "SCHEDULED",
    author: { name: "Elena Vance", avatar: "https://i.pravatar.cc/150?u=b2" },
    date: "OCT 14, 2023",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Seasonal Reflections: Preparing the...",
    category: "MINISTRY NEWS",
    status: "DRAFT",
    author: { name: "Julian Saint", avatar: "https://i.pravatar.cc/150?u=b3" },
    date: "IN PROGRESS",
    image: "https://images.unsplash.com/photo-1438233123528-dc8714191300?auto=format&fit=crop&w=600&q=80"
  }
];

export const messages = [
  { id: 1, sender: "James Wilson", subject: "Inquiry about Baptism", preview: "Hi, I'm interested in finding out more about your next baptism class...", time: "Oct 24", isUnread: true },
  { id: 2, sender: "Sarah Jenkins", subject: "Wedding Hall Booking", preview: "Good afternoon, we're looking to book the main hall for our wedding in December...", time: "Oct 24", isUnread: true },
  { id: 3, sender: "Peter Parker", subject: "Volunteer Opportunities", preview: "I'd like to get involved with the youth ministry. Is there a meeting soon?", time: "Oct 23", isUnread: false },
  { id: 4, sender: "Mary Jane", subject: "Prayer Request", preview: "Please pray for my family as we go through a difficult time...", time: "Oct 23", isUnread: false },
  { id: 5, sender: "Community Center", subject: "Volunteer Drive Results", preview: "Over 50 new members have signed up for the weekend soup kitchen program. See the full list below.", time: "Oct 23", isUnread: true }
];

export const staffDepartments = ["All Personnel", "Leadership", "Administration", "Operations", "Youth Ministry", "Media", "Music"];

export const navigation = [
  { name: "DASHBOARD HOME", icon: LayoutDashboard },
  { name: "STAFF MANAGEMENT", icon: Users },
  { name: "SERMON ARCHIVE", icon: Library },
  { name: "EVENT CALENDAR", icon: Calendar },
  { name: "BLOG CMS", icon: FileText },
  { name: "CONTACT INBOX", icon: Inbox },
  { name: "PRAYER REQUESTS", icon: MessageSquare },
  { name: "MINISTRY OVERSIGHT", icon: ShieldCheck },
];

export const recentGiving = [
  { id: 1, user: "Kojo Thompson", amount: "GHS 500.00", type: "Tithe", time: "15 mins ago", avatar: "https://i.pravatar.cc/150?u=g1" },
  { id: 2, user: "Akosua Addae", amount: "GHS 1,200.00", type: "Project", time: "1 hour ago", avatar: "https://i.pravatar.cc/150?u=g2" },
  { id: 3, user: "Yaw Asante", amount: "GHS 50.00", type: "Offering", time: "2 hours ago", avatar: "https://i.pravatar.cc/150?u=g3" },
  { id: 4, user: "Efua Mensah", amount: "GHS 250.00", type: "Tithe", time: "4 hours ago", avatar: "https://i.pravatar.cc/150?u=g4" },
];

export const answeredPrayers = [
  { title: "Miraculous Healing", description: "Sister Martha's surgery was a complete success after the congregation's unified prayer.", time: "Oct 12" },
  { title: "New Sanctuary Lights", description: "The fundraising goal for the sanctuary lighting was met in just one week.", time: "Oct 10" },
  { title: "Youth Outreach Success", description: "Over 40 new youths joined our fellowship after the recent 'Solid Foundation' hike.", time: "Oct 08" },
];

export type BlogStatus = "PUBLISHED" | "SCHEDULED" | "DRAFT";
export type BlogPost = {
  id: number;
  title: string;
  category: string;
  status: BlogStatus;
  author: { name: string; avatar: string };
  date: string;
  image: string;
};

export const upcomingEvents = [
  { id: 1, day: "14", month: "OCT", title: "Mid-Week Revival Service", desc: "A night of spiritual awakening..." },
  { id: 2, day: "18", month: "OCT", title: "Welfare Community Reach", desc: "Providing essential supplies..." },
  { id: 3, day: "24", month: "OCT", title: "Harvest Thanksgiving Night", desc: "Annual celebration of the harvest..." },
];

export const sermonArchiveRows = [
  {
    id: 1,
    title: "The Power of Prayer",
    type: "Video",
    series: "Walking by Spirit",
    preacher: "Rev. Samuel Osei",
    date: "Oct 24, 2023",
    views: 12400,
    thumbUrl: "https://images.unsplash.com/photo-1520697830682-bbb6e85e2b0d?auto=format&fit=crop&w=200&h=120&q=70",
    preacherAvatarUrl: "https://i.pravatar.cc/150?u=sermon1",
  },
  {
    id: 2,
    title: "Finding Peace in Christ",
    type: "Audio",
    series: "Life Foundations",
    preacher: "Evang. Grace Mensah",
    date: "Oct 20, 2023",
    views: 8100,
    thumbUrl: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=200&h=120&q=70",
    preacherAvatarUrl: "https://i.pravatar.cc/150?u=sermon2",
  },
  {
    id: 3,
    title: "The Year of Divine Favor",
    type: "Video",
    series: "Prophetic Word",
    preacher: "Rev. Samuel Osei",
    date: "Oct 17, 2023",
    views: 15900,
    thumbUrl: "https://images.unsplash.com/photo-1519682577862-22b62b24e493?auto=format&fit=crop&w=200&h=120&q=70",
    preacherAvatarUrl: "https://i.pravatar.cc/150?u=sermon3",
  },
];

export const dashboardPrayerRequests = [
  {
    id: 1,
    user: "Elias Thorne",
    avatar: "https://i.pravatar.cc/150?u=elias",
    time: "2 hours ago",
    status: "Urgent",
    category: "HEALTH & HEALING",
    text: "Requesting prayers for my father's upcoming cardiovascular surgery on Tuesday morning. We are leaning on faith for a steady hand for the surgeons and peace for our family.",
    intercessors: 11,
  },
  {
    id: 2,
    user: "Sarah Jenkins",
    avatar: "https://i.pravatar.cc/150?u=sarah",
    time: "5 hours ago",
    status: "In Progress",
    category: "CAREER & PROVISION",
    text: "I have reached the final round of interviews for a role that would allow me to serve the community more directly. Praying for clarity and that the Lord's will be done.",
    intercessors: 12,
  },
  {
    id: 3,
    user: "The Thompson Family",
    avatar: "https://i.pravatar.cc/150?u=thompson",
    time: "Yesterday",
    status: "Praise Report",
    category: "FINANCIAL PEACE",
    text: "The housing situation we were praying for has been resolved! A neighbor offered their guest house at a rate we can afford. God is faithful.",
    intercessors: 45,
    isPraiseReport: true,
  },
];
