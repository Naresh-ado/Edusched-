import React from "react";
import { Users, Building2, BookOpen, Calendar, UserPlus } from "lucide-react";

const StatCard = ({ icon: Icon, title, value, color, trend }) => (
    <div className="clay-card p-6 hover:scale-105 transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center`}>
                <Icon className="w-6 h-6" />
            </div>
            {trend && (
                <span className="text-xs text-green-600 font-medium bg-green-100 px-2 py-1 rounded-lg">
                    {trend}
                </span>
            )}
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-1">{value}</h3>
        <p className="text-gray-600 text-sm">{title}</p>
    </div>
);

export default function QuickStats({ stats }) {
    const statItems = [
        {
            icon: Users,
            title: "Faculty Members",
            value: stats.facultyCount,
            color: "bg-blue-100 text-blue-600",
            trend: "+12% this month"
        },
        {
            icon: Building2,
            title: "Classrooms",
            value: stats.classroomCount,
            color: "bg-green-100 text-green-600",
            trend: "95% utilization"
        },
        {
            icon: BookOpen,
            title: "Subjects",
            value: stats.subjectCount,
            color: "bg-purple-100 text-purple-600",
            trend: "+8 new courses"
        },
        {
            icon: Calendar,
            title: "Scheduled Classes",
            value: stats.scheduleCount,
            color: "bg-orange-100 text-orange-600",
            trend: "98% conflict-free"
        },
        {
            icon: UserPlus,
            title: "Active Substitutions",
            value: stats.activeSubstitutions || 0,
            color: "bg-red-100 text-red-600",
            trend: (stats.activeSubstitutions || 0) > 0 ? "Needs attention" : "All clear"
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {statItems.map((item, index) => (
                <StatCard key={index} {...item} />
            ))}
        </div>
    );
}
