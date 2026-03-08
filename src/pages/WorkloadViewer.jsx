import React, { useState, useEffect, useCallback } from 'react';
import { Faculty } from '@/entities/Faculty';
import { Schedule } from '@/entities/Schedule';
import { Subject } from '@/entities/Subject';
import { useAppContext } from '../components/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart as PieIcon, Users, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE', '#00C49F'];

export default function WorkloadViewer() {
    const { selectedDepartment, selectedSemester, selectedSection } = useAppContext();
    const [workloadData, setWorkloadData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [summaryStats, setSummaryStats] = useState({
        totalFaculty: 0,
        overloadedFaculty: 0,
        averageHours: 0,
        underutilizedFaculty: 0
    });

    const calculateWorkload = useCallback(async () => {
        if (!selectedDepartment || !selectedSemester || !selectedSection) return;

        setIsLoading(true);

        try {
            const facultyList = await Faculty.filter({ department: selectedDepartment });
            const subjects = await Subject.filter({
                department: selectedDepartment,
                semester: selectedSemester,
                section: selectedSection
            });

            const subjectIds = subjects.map(s => s.id);
            const allSchedules = await Schedule.filter({ semester: selectedSemester });
            const schedules = allSchedules.filter(s => subjectIds.includes(s.subject_id));

            const subjectHoursMap = subjects.reduce((acc, subject) => {
                acc[subject.id] = subject.hours_per_week;
                return acc;
            }, {});

            const data = facultyList.map(faculty => {
                const assignedSubjects = schedules.filter(s => s.faculty_id === faculty.id);
                const hours = assignedSubjects.reduce((acc, s) => acc + (subjectHoursMap[s.subject_id] || 0), 0);
                const maxHours = faculty.max_hours_per_week || 20;

                return {
                    id: faculty.id,
                    name: faculty.name.split(' ').slice(0, 2).join(' '),
                    fullName: faculty.name,
                    assignedHours: hours,
                    maxHours: maxHours,
                    utilization: maxHours > 0 ? Math.round((hours / maxHours) * 100) : 0,
                    status: hours > maxHours ? 'overloaded' : hours < maxHours * 0.5 ? 'underutilized' : 'optimal'
                };
            });

            const totalFaculty = data.length;
            const overloadedFaculty = data.filter(f => f.status === 'overloaded').length;
            const underutilizedFaculty = data.filter(f => f.status === 'underutilized').length;
            const totalHours = data.reduce((sum, f) => sum + f.assignedHours, 0);
            const averageHours = totalFaculty > 0 ? Math.round(totalHours / totalFaculty) : 0;

            setSummaryStats({
                totalFaculty,
                overloadedFaculty,
                underutilizedFaculty,
                averageHours
            });

            setWorkloadData(data);
        } catch (error) {
            console.error("Error calculating workload:", error);
        }

        setIsLoading(false);
    }, [selectedDepartment, selectedSemester, selectedSection]);

    useEffect(() => {
        calculateWorkload();
    }, [calculateWorkload]);

    const getStatusColor = (status) => {
        if (status === 'overloaded') return 'bg-red-100 text-red-700';
        if (status === 'underutilized') return 'bg-orange-100 text-orange-700';
        return 'bg-green-100 text-green-700';
    };

    const getBarWidth = (hours, maxHours) => {
        return Math.min(100, (hours / Math.max(maxHours, 1)) * 100);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <PieIcon className="w-8 h-8 text-purple-600" />
                Faculty Workload Analysis
            </h1>

            <p className="text-gray-600">
                Viewing workload for {selectedDepartment} - {selectedSemester} - Section {selectedSection}
            </p>

            {/* Summary Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="clay-card">
                    <CardContent className="flex items-center gap-4 p-6">
                        <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center">
                            <Users className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-800">{summaryStats.totalFaculty}</p>
                            <p className="text-sm text-gray-600">Total Faculty</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="clay-card">
                    <CardContent className="flex items-center gap-4 p-6">
                        <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center">
                            <AlertTriangle className="w-6 h-6 text-red-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-800">{summaryStats.overloadedFaculty}</p>
                            <p className="text-sm text-gray-600">Overloaded</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="clay-card">
                    <CardContent className="flex items-center gap-4 p-6">
                        <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center">
                            <Clock className="w-6 h-6 text-orange-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-800">{summaryStats.underutilizedFaculty}</p>
                            <p className="text-sm text-gray-600">Underutilized</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="clay-card">
                    <CardContent className="flex items-center gap-4 p-6">
                        <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center">
                            <CheckCircle className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-800">{summaryStats.averageHours}h</p>
                            <p className="text-sm text-gray-600">Average Hours</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Workload Bar Chart (CSS-based instead of recharts for simplicity) */}
            <Card className="clay-card">
                <CardHeader>
                    <CardTitle>Weekly Assigned Hours vs Maximum Hours</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="flex items-center justify-center h-48">
                            <p className="text-gray-500">Loading workload data...</p>
                        </div>
                    ) : workloadData.length === 0 ? (
                        <div className="flex items-center justify-center h-48">
                            <p className="text-gray-500">No faculty data available. Add faculty members first.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {workloadData.map((faculty) => (
                                <div key={faculty.id} className="space-y-1">
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium text-gray-800">{faculty.fullName}</span>
                                        <span className="text-gray-500">{faculty.assignedHours}h / {faculty.maxHours}h ({faculty.utilization}%)</span>
                                    </div>
                                    <div className="w-full bg-gray-100 rounded-full h-3">
                                        <div
                                            className={`h-3 rounded-full transition-all duration-500 ${faculty.status === 'overloaded' ? 'bg-red-400' :
                                                    faculty.status === 'underutilized' ? 'bg-orange-400' : 'bg-purple-400'
                                                }`}
                                            style={{ width: `${getBarWidth(faculty.assignedHours, faculty.maxHours)}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Faculty Details Table */}
            <Card className="clay-card">
                <CardHeader>
                    <CardTitle>Faculty Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Faculty Name</th>
                                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Assigned Hours</th>
                                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Max Hours</th>
                                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Utilization</th>
                                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {workloadData.map((faculty) => (
                                    <tr key={faculty.id} className="border-b border-gray-100 hover:bg-gray-50/50">
                                        <td className="py-3 px-4 font-medium text-gray-800">{faculty.fullName}</td>
                                        <td className="text-center py-3 px-4">{faculty.assignedHours}</td>
                                        <td className="text-center py-3 px-4">{faculty.maxHours}</td>
                                        <td className="text-center py-3 px-4">{faculty.utilization}%</td>
                                        <td className="text-center py-3 px-4">
                                            <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getStatusColor(faculty.status)}`}>
                                                {faculty.status.charAt(0).toUpperCase() + faculty.status.slice(1)}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
