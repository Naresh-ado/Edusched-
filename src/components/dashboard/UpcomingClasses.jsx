import React, { useState, useEffect } from "react";
import { Clock, Calendar, AlertTriangle, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function UpcomingClasses() {
    const [upcomingClasses, setUpcomingClasses] = useState([]);

    useEffect(() => {
        const mockUpcoming = [
            {
                id: 1,
                subject: "Computer Science 101",
                time: "10:00-11:00",
                day: "Today",
                room: "CS-204",
                faculty: "Dr. Smith",
                status: "confirmed"
            },
            {
                id: 2,
                subject: "Mathematics 201",
                time: "14:00-15:00",
                day: "Today",
                room: "MATH-101",
                faculty: "Prof. Johnson",
                status: "substitution_needed"
            },
            {
                id: 3,
                subject: "Physics Lab",
                time: "09:00-11:00",
                day: "Tomorrow",
                room: "PHY-LAB-1",
                faculty: "Dr. Wilson",
                status: "confirmed"
            }
        ];
        setUpcomingClasses(mockUpcoming);
    }, []);

    const getStatusIcon = (status) => {
        switch (status) {
            case 'confirmed':
                return <CheckCircle className="w-4 h-4 text-green-500" />;
            case 'substitution_needed':
                return <AlertTriangle className="w-4 h-4 text-red-500" />;
            default:
                return <Clock className="w-4 h-4 text-gray-400" />;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed':
                return 'bg-green-100 text-green-700';
            case 'substitution_needed':
                return 'bg-red-100 text-red-700';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="clay-card p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Upcoming Classes</h3>

            <div className="space-y-4">
                {upcomingClasses.map((classItem) => (
                    <div key={classItem.id} className="clay-card p-4 bg-white/50 hover:bg-white/70 transition-all duration-200">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-800">{classItem.subject}</h4>
                            <div className="flex items-center gap-2">
                                {getStatusIcon(classItem.status)}
                                <Badge className={getStatusColor(classItem.status)}>
                                    {classItem.status.replace('_', ' ')}
                                </Badge>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                            <div className="flex items-center gap-2">
                                <Clock className="w-3 h-3" />
                                <span>{classItem.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="w-3 h-3" />
                                <span>{classItem.day}</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center text-xs">
                            <span className="text-gray-500">Room: {classItem.room}</span>
                            <span className="text-gray-500">{classItem.faculty}</span>
                        </div>

                        {classItem.status === 'substitution_needed' && (
                            <div className="mt-2 p-2 bg-red-50 rounded-lg border border-red-100">
                                <p className="text-xs text-red-600">⚠️ Substitute teacher required</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
