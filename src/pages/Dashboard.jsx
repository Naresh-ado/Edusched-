import React, { useState, useEffect, useCallback } from "react";
import { Faculty, Classroom, Subject, Schedule, Substitution, Student } from "@/entities/all";
import { Brain, Users, Building2, BookOpen, Calendar, AlertCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { useAppContext } from "../components/AppContext";
import QuickStats from "../components/dashboard/QuickStats";
import AIInsights from "../components/dashboard/AIInsights";
import RecentActivity from "../components/dashboard/RecentActivity";
import UpcomingClasses from "../components/dashboard/UpcomingClasses";

export default function Dashboard() {
    const { selectedDepartment, selectedSemester } = useAppContext();
    const [stats, setStats] = useState({ facultyCount: 0, classroomCount: 0, subjectCount: 0, scheduleCount: 0, studentCount: 0, activeSubstitutions: 0 });
    const [aiInsights, setAiInsights] = useState(null);
    const [isLoadingInsights, setIsLoadingInsights] = useState(false);
    const [recentSchedules, setRecentSchedules] = useState([]);

    const loadDashboardData = useCallback(async () => {
        if (!selectedDepartment || !selectedSemester) return;

        const [faculty, classrooms, subjects, schedules, students] = await Promise.all([
            Faculty.filter({ department: selectedDepartment }),
            Classroom.filter({ department: selectedDepartment }),
            Subject.filter({ department: selectedDepartment, semester: selectedSemester }),
            Schedule.filter({ semester: selectedSemester }),
            Student.filter({ department: selectedDepartment, semester: selectedSemester })
        ]);
        const subjectIds = subjects.map(s => s.id);
        const filteredSchedules = schedules.filter(s => subjectIds.includes(s.subject_id));

        setStats({
            facultyCount: faculty.length,
            classroomCount: classrooms.length,
            subjectCount: subjects.length,
            scheduleCount: filteredSchedules.length,
            studentCount: students.length,
            activeSubstitutions: 0
        });
        setRecentSchedules(filteredSchedules.slice(0, 5));
    }, [selectedDepartment, selectedSemester]);

    useEffect(() => {
        loadDashboardData();
    }, [loadDashboardData]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard for {selectedDepartment} - {selectedSemester}</h1>
            <QuickStats stats={stats} />
            {aiInsights && <AIInsights insights={aiInsights} />}
            <div className="grid lg:grid-cols-2 gap-6">
                <RecentActivity schedules={recentSchedules} />
                <UpcomingClasses />
            </div>
        </div>
    );
}
