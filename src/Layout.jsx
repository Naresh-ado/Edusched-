import React from "react";
import { Link, useLocation } from "react-router-dom";
import { AppProvider, useAppContext } from "./components/AppContext";
import { createPageUrl } from "@/utils";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
    Calendar,
    Users,
    Building2,
    BookOpen,
    BarChart3,
    UserPlus,
    Sparkles,
    Brain,
    GraduationCap,
    PieChart
} from "lucide-react";

const navigationItems = [
    {
        title: "Dashboard",
        url: createPageUrl("Dashboard"),
        icon: BarChart3,
        color: "bg-blue-100 text-blue-700"
    },
    {
        title: "AI Generator",
        url: createPageUrl("ScheduleGenerator"),
        icon: Brain,
        color: "bg-purple-100 text-purple-700"
    },
    {
        title: "Faculty",
        url: createPageUrl("Faculty"),
        icon: Users,
        color: "bg-green-100 text-green-700"
    },
    {
        title: "Classrooms",
        url: createPageUrl("Classrooms"),
        icon: Building2,
        color: "bg-orange-100 text-orange-700"
    },
    {
        title: "Subjects",
        url: createPageUrl("Subjects"),
        icon: BookOpen,
        color: "bg-pink-100 text-pink-700"
    },
    {
        title: "Students",
        url: createPageUrl("Students"),
        icon: GraduationCap,
        color: "bg-teal-100 text-teal-700"
    },
    {
        title: "Timetable",
        url: createPageUrl("Timetable"),
        icon: Calendar,
        color: "bg-indigo-100 text-indigo-700"
    },
    {
        title: "Substitutions",
        url: createPageUrl("Substitutions"),
        icon: UserPlus,
        color: "bg-red-100 text-red-700"
    },
    {
        title: "Workload Viewer",
        url: createPageUrl("WorkloadViewer"),
        icon: PieChart,
        color: "bg-cyan-100 text-cyan-700"
    }
];

const departmentOptions = ["Computer Science", "Mathematics", "Physics", "Chemistry", "Biology", "English", "History", "Economics", "Psychology", "Engineering"];
const semesterOptions = ["Semester 1", "Semester 2", "Semester 3", "Semester 4", "Semester 5", "Semester 6", "Semester 7", "Semester 8"];
const sectionOptions = ["A", "B", "C", "D"];

const MainLayout = ({ children }) => {
    const location = useLocation();
    const {
        selectedDepartment, setSelectedDepartment,
        selectedSemester, setSelectedSemester,
        selectedSection, setSelectedSection
    } = useAppContext();

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-green-50">
            <style>{`
        .clay-card {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          box-shadow: 
            0 8px 32px 0 rgba(31, 38, 135, 0.25),
            inset 0 2px 8px 0 rgba(255, 255, 255, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .clay-button {
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.9), rgba(240, 240, 255, 0.8));
          border-radius: 16px;
          box-shadow: 
            0 4px 15px 0 rgba(31, 38, 135, 0.2),
            inset 0 2px 6px 0 rgba(255, 255, 255, 0.7),
            inset 0 -2px 6px 0 rgba(0, 0, 0, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.3);
          transition: all 0.3s ease;
          color: inherit;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 500;
        }
        
        .clay-button:hover {
          transform: translateY(-2px);
          box-shadow: 
            0 8px 25px 0 rgba(31, 38, 135, 0.3),
            inset 0 2px 8px 0 rgba(255, 255, 255, 0.8),
            inset 0 -2px 8px 0 rgba(0, 0, 0, 0.08);
          color: inherit;
        }

        .clay-button:active {
          transform: translateY(0px);
          box-shadow: 
            0 4px 15px 0 rgba(31, 38, 135, 0.2),
            inset 0 4px 8px 0 rgba(0, 0, 0, 0.1);
        }

        .nav-active {
          background: linear-gradient(145deg, rgba(167, 139, 250, 0.2), rgba(139, 69, 255, 0.1));
          color: #7c3aed !important;
        }
      `}</style>

            <aside className="fixed left-0 top-0 h-full w-64 clay-card m-4 ml-6 z-20 flex flex-col overflow-y-auto">
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 clay-button bg-gradient-to-r from-purple-400 to-blue-400 text-white flex items-center justify-center">
                            <Sparkles className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-800">EduSched</h1>
                            <p className="text-xs text-gray-500">AI Scheduler</p>
                        </div>
                    </div>

                    <nav className="space-y-3">
                        {navigationItems.map((item) => (
                            <Link
                                key={item.title}
                                to={item.url}
                                className={`flex items-center gap-3 px-4 py-3 clay-button transition-all duration-200 text-gray-700 hover:text-purple-700 ${location.pathname === item.url ? 'nav-active' : ''
                                    }`}
                            >
                                <div className="w-8 h-8 rounded-xl flex items-center justify-center">
                                    <item.icon className="w-4 h-4" />
                                </div>
                                <span className="font-medium">{item.title}</span>
                            </Link>
                        ))}
                    </nav>
                </div>
            </aside>

            <main className="ml-72 min-h-screen">
                <div className="p-6">
                    <header className="clay-card p-4 mb-6 sticky top-6 z-10">
                        <div className="flex items-center justify-end gap-4">
                            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                                <SelectTrigger className="w-48 clay-button border-gray-200 bg-white/90">
                                    <SelectValue placeholder={selectedDepartment || "Select Department"} />
                                </SelectTrigger>
                                <SelectContent>
                                    {departmentOptions.map(d => (
                                        <SelectItem key={d} value={d}>{d}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Select value={selectedSemester} onValueChange={setSelectedSemester}>
                                <SelectTrigger className="w-48 clay-button border-gray-200 bg-white/90">
                                    <SelectValue placeholder={selectedSemester || "Select Semester"} />
                                </SelectTrigger>
                                <SelectContent>
                                    {semesterOptions.map(s => (
                                        <SelectItem key={s} value={s}>{s}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Select value={selectedSection} onValueChange={setSelectedSection}>
                                <SelectTrigger className="w-48 clay-button border-gray-200 bg-white/90">
                                    <SelectValue placeholder={selectedSection ? `Section ${selectedSection}` : "Select Section"} />
                                </SelectTrigger>
                                <SelectContent>
                                    {sectionOptions.map(s => (
                                        <SelectItem key={s} value={s}>Section {s}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </header>
                    {children}
                </div>
            </main>
        </div>
    );
};

export default function Layout({ children }) {
    return (
        <AppProvider>
            <MainLayout>{children}</MainLayout>
        </AppProvider>
    );
}
