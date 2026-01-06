/**
 * Site Configuration
 * 
 * Central configuration for branding, navigation, and site metadata.
 * Update this file when deploying to different environments.
 */

export const siteConfig = {
  name: "Tigray Tutor AI",
  shortName: "Tigray Tutor",
  description: "AI-powered learning platform for Tigrinya students. Offline-ready, curriculum-aligned education for Tigray.",
  organization: "Ternafit",
  
  // URLs - update for production
  url: process.env.NEXT_PUBLIC_APP_URL || "https://tutor.ternafit.org",
  
  // Branding
  tagline: "መምህር ትግራይ - AI-Powered Learning",
  taglineTigrinya: "ንህዝቢ ትግራይ ትምህርቲ",
  
  // Contact
  supportEmail: "support@ternafit.org",
  
  // Social
  social: {
    github: "https://github.com/yosephdev/tigray-tutor-ai",
    twitter: "https://twitter.com/ternafit",
  },
  
  // Navigation
  mainNav: [
    { title: "Dashboard", href: "/dashboard" },
    { title: "Chat", href: "/chat" },
    { title: "Lessons", href: "/lessons" },
    { title: "Exercises", href: "/exercises" },
    { title: "Progress", href: "/progress" },
  ],
  
  sidebarNav: [
    {
      title: "Learning",
      items: [
        { title: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
        { title: "Chat Tutor", href: "/chat", icon: "MessageSquare" },
        { title: "Lessons", href: "/lessons", icon: "BookOpen" },
        { title: "Exercises", href: "/exercises", icon: "ClipboardList" },
        { title: "Progress", href: "/progress", icon: "TrendingUp" },
      ],
    },
    {
      title: "Content",
      items: [
        { title: "Uploads", href: "/uploads", icon: "Upload" },
        { title: "Saved", href: "/saved", icon: "Bookmark" },
      ],
    },
    {
      title: "Account",
      items: [
        { title: "Profile", href: "/profile", icon: "User" },
        { title: "Settings", href: "/settings", icon: "Settings" },
      ],
    },
  ],
  
  // Subjects (Tigray curriculum)
  subjects: [
    { id: "mathematics", name: "Mathematics", nameTi: "ሒሳብ", icon: "Calculator" },
    { id: "english", name: "English", nameTi: "እንግሊዝኛ", icon: "Languages" },
    { id: "tigrinya", name: "Tigrinya", nameTi: "ትግርኛ", icon: "BookText" },
    { id: "science", name: "Science", nameTi: "ሳይንስ", icon: "FlaskConical" },
    { id: "social-studies", name: "Social Studies", nameTi: "ማሕበራዊ ፍልጠት", icon: "Globe" },
    { id: "civics", name: "Civics", nameTi: "ዜግነት", icon: "Scale" },
  ],
  
  // Grade levels
  grades: [
    { id: 1, name: "Grade 1", nameTi: "1ይ ክፍሊ" },
    { id: 2, name: "Grade 2", nameTi: "2ይ ክፍሊ" },
    { id: 3, name: "Grade 3", nameTi: "3ይ ክፍሊ" },
    { id: 4, name: "Grade 4", nameTi: "4ይ ክፍሊ" },
    { id: 5, name: "Grade 5", nameTi: "5ይ ክፍሊ" },
    { id: 6, name: "Grade 6", nameTi: "6ይ ክፍሊ" },
    { id: 7, name: "Grade 7", nameTi: "7ይ ክፍሊ" },
    { id: 8, name: "Grade 8", nameTi: "8ይ ክፍሊ" },
    { id: 9, name: "Grade 9", nameTi: "9ይ ክፍሊ" },
    { id: 10, name: "Grade 10", nameTi: "10ይ ክፍሊ" },
    { id: 11, name: "Grade 11", nameTi: "11ይ ክፍሊ" },
    { id: 12, name: "Grade 12", nameTi: "12ይ ክፍሊ" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
