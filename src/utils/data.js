export const campaigns = [
  {
    id: "1",
    title: "Sunrise Classrooms",
    category: "Education",
    location: "Lucknow, Uttar Pradesh",
    description:
      "Building three new classrooms and a library corner for 180 children in a government school lacking basic infrastructure.",
    raised: 482000,
    goal: 650000,
    volunteers: 24,
    deadline: "2026-09-30",
    image:
      "https://images.unsplash.com/photo-1497486751825-1233686d5d80?q=80&w=1200&auto=format&fit=crop",
    updates: [
      { date: "2026-05-12", text: "Foundation work completed for two classrooms." },
      { date: "2026-04-02", text: "Local masons hired; material procurement started." },
    ],
  },
  {
    id: "2",
    title: "MobileMed Vans",
    category: "Health",
    location: "Barabanki District",
    description:
      "Equipping two mobile health vans to bring free check-ups, medicines, and maternal care to 12 remote villages monthly.",
    raised: 915000,
    goal: 1200000,
    volunteers: 41,
    deadline: "2026-08-15",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop",
    updates: [
      { date: "2026-05-20", text: "Second van fully fitted with diagnostic equipment." },
      { date: "2026-03-18", text: "First van completed 30 village visits." },
    ],
  },
  {
    id: "3",
    title: "Nutrition for Anganwadis",
    category: "Food",
    location: "Sitapur, Uttar Pradesh",
    description:
      "Daily nutritious meals and growth monitoring for 600 children under six across 14 anganwadi centres.",
    raised: 310000,
    goal: 500000,
    volunteers: 18,
    deadline: "2026-10-01",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop",
    updates: [
      { date: "2026-05-01", text: "Kitchen renovation finished at 6 centres." },
    ],
  },
  {
    id: "4",
    title: "Skill Bridge for Youth",
    category: "Livelihood",
    location: "Lucknow, Uttar Pradesh",
    description:
      "Vocational training in tailoring, electronics repair and computer literacy for 150 young adults seeking employment.",
    raised: 198000,
    goal: 400000,
    volunteers: 12,
    deadline: "2026-11-20",
    image:
      "https://images.unsplash.com/photo-1556761175-129418cb2dfe?q=80&w=1200&auto=format&fit=crop",
    updates: [
      { date: "2026-04-28", text: "First batch of 30 trainees enrolled." },
    ],
  },
  {
    id: "5",
    title: "Clean Water Wells",
    category: "Water",
    location: "Unnao District",
    description:
      "Drilling and maintaining 8 borewells with hand pumps to provide safe drinking water to 2,400 residents.",
    raised: 640000,
    goal: 700000,
    volunteers: 9,
    deadline: "2026-07-31",
    image:
      "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?q=80&w=1200&auto=format&fit=crop",
    updates: [
      { date: "2026-05-15", text: "6 of 8 borewells operational." },
    ],
  },
  {
    id: "6",
    title: "Girls' Sports League",
    category: "Education",
    location: "Hardoi, Uttar Pradesh",
    description:
      "Coaching, kits and tournaments in kabaddi and badminton for 220 girls across 5 schools, building confidence and teamwork.",
    raised: 88000,
    goal: 250000,
    volunteers: 15,
    deadline: "2026-12-05",
    image:
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?q=80&w=1200&auto=format&fit=crop",
    updates: [
      { date: "2026-05-10", text: "Equipment kits distributed to first 3 schools." },
    ],
  },
];

export const testimonials = [
  {
    name: "Meena Devi",
    role: "Parent, Sunrise Classrooms",
    quote:
      "My daughter now has a proper desk and light to study by. She wants to be a teacher one day.",
    image:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Ramesh Yadav",
    role: "Farmer, Unnao District",
    quote:
      "The new hand pump means my children no longer walk two kilometres for water before school.",
    image:
      "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Saira Khatoon",
    role: "Trainee, Skill Bridge",
    quote:
      "I learned tailoring and now take small orders from my neighbourhood. It changed how my family sees me.",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=400&auto=format&fit=crop",
  },
];

export const monthlyDonations = [
  { month: "Jan", amount: 142000 },
  { month: "Feb", amount: 168000 },
  { month: "Mar", amount: 195000 },
  { month: "Apr", amount: 221000 },
  { month: "May", amount: 268000 },
  { month: "Jun", amount: 304000 },
];

export const volunteerActivity = [
  { month: "Jan", hours: 320 },
  { month: "Feb", hours: 410 },
  { month: "Mar", hours: 380 },
  { month: "Apr", hours: 490 },
  { month: "May", hours: 560 },
  { month: "Jun", hours: 610 },
];

export const recentActivity = [
  { id: 1, type: "donation", text: "Anita S. donated ₹5,000 to MobileMed Vans", time: "2 hours ago" },
  { id: 2, type: "volunteer", text: "Rohit K. logged 6 hours at Sunrise Classrooms", time: "5 hours ago" },
  { id: 3, type: "donation", text: "Anonymous donated ₹1,200 to Clean Water Wells", time: "1 day ago" },
  { id: 4, type: "campaign", text: "Nutrition for Anganwadis posted a new update", time: "1 day ago" },
  { id: 5, type: "volunteer", text: "Priya M. registered for Girls' Sports League", time: "2 days ago" },
];

export const events = [
  { id: 1, title: "Classroom Painting Drive", date: "2026-06-20", location: "Sunrise Classrooms, Lucknow", spots: 12 },
  { id: 2, title: "Mobile Health Camp", date: "2026-06-25", location: "Barabanki District", spots: 5 },
  { id: 3, title: "Kit Distribution Day", date: "2026-07-02", location: "Hardoi Schools", spots: 20 },
];

export const adminDonations = [
  { id: "D-1042", donor: "Anita Sharma", campaign: "MobileMed Vans", amount: 5000, date: "2026-06-12", status: "Completed" },
  { id: "D-1041", donor: "Anonymous", campaign: "Clean Water Wells", amount: 1200, date: "2026-06-11", status: "Completed" },
  { id: "D-1040", donor: "Vikram Singh", campaign: "Sunrise Classrooms", amount: 10000, date: "2026-06-10", status: "Completed" },
  { id: "D-1039", donor: "Fatima Noor", campaign: "Skill Bridge for Youth", amount: 2500, date: "2026-06-09", status: "Pending" },
  { id: "D-1038", donor: "Arjun Mehta", campaign: "Nutrition for Anganwadis", amount: 7500, date: "2026-06-08", status: "Completed" },
  { id: "D-1037", donor: "Sunita Rao", campaign: "Girls' Sports League", amount: 1000, date: "2026-06-07", status: "Refunded" },
];

export const adminVolunteers = [
  { id: "V-201", name: "Rohit Kumar", area: "Lucknow", hours: 86, status: "Active" },
  { id: "V-202", name: "Priya Malhotra", area: "Sitapur", hours: 54, status: "Active" },
  { id: "V-203", name: "Imran Ali", area: "Barabanki", hours: 120, status: "Active" },
  { id: "V-204", name: "Kavita Joshi", area: "Hardoi", hours: 12, status: "Onboarding" },
  { id: "V-205", name: "Deepak Verma", area: "Unnao", hours: 0, status: "Inactive" },
];
