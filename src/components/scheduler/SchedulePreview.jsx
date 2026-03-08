import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, User, MapPin } from "lucide-react";

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const timeSlots = ['09:00-10:00', '10:00-11:00', '11:00-12:00', '12:00-13:00', '14:00-15:00', '15:00-16:00', '16:00-17:00'];

export default function SchedulePreview({ schedule = [], entities = {} }) {
    const { faculty = [], classrooms = [], subjects = [] } = entities;

    const getFacultyName = (id) => {
        const f = faculty.find(f => f.id === id);
        return f ? f.name : id || 'TBD';
    };

    const getSubjectName = (id) => {
        const s = subjects.find(s => s.id === id);
        return s ? `${s.name} (${s.code})` : id || 'TBD';
    };

    const getClassroomName = (id) => {
        const c = classrooms.find(c => c.id === id);
        return c ? `${c.room_number} (${c.building})` : id || 'TBD';
    };

    const getScheduleForSlot = (day, timeSlot) => {
        return schedule.filter(s => s.day === day && s.time_slot === timeSlot);
    };

    if (schedule.length === 0) {
        return (
            <Card className="clay-card">
                <CardContent className="text-center py-12">
                    <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-lg font-semibold text-gray-600 mb-2">No Schedule Available</h3>
                    <p className="text-gray-500 text-sm">Generate a schedule using the AI Generator or add schedule entries manually.</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="clay-card overflow-hidden">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-indigo-600" />
                    Schedule Preview
                    <Badge variant="outline" className="ml-2">{schedule.length} classes</Badge>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr>
                                <th className="p-3 text-left text-sm font-semibold text-gray-700 bg-gray-50 rounded-tl-lg border-b border-gray-200 sticky left-0 z-10">
                                    Time
                                </th>
                                {days.map(day => (
                                    <th key={day} className="p-3 text-center text-sm font-semibold text-gray-700 bg-gray-50 border-b border-gray-200 min-w-[140px]">
                                        {day}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {timeSlots.map(timeSlot => (
                                <tr key={timeSlot} className="border-b border-gray-100 hover:bg-gray-50/50">
                                    <td className="p-3 text-sm font-medium text-gray-700 bg-gray-50/50 sticky left-0 z-10 whitespace-nowrap">
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-3 h-3 text-gray-400" />
                                            {timeSlot}
                                        </div>
                                    </td>
                                    {days.map(day => {
                                        const slots = getScheduleForSlot(day, timeSlot);
                                        return (
                                            <td key={`${day}-${timeSlot}`} className="p-2 text-center align-top">
                                                {slots.length > 0 ? (
                                                    slots.map((slot, idx) => (
                                                        <div key={idx} className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-100 rounded-lg p-2 mb-1 text-left">
                                                            <p className="text-xs font-semibold text-purple-800 truncate">
                                                                {getSubjectName(slot.subject_id)}
                                                            </p>
                                                            <p className="text-xs text-gray-600 flex items-center gap-1 mt-1">
                                                                <User className="w-3 h-3" />
                                                                {getFacultyName(slot.faculty_id)}
                                                            </p>
                                                            <p className="text-xs text-gray-500 flex items-center gap-1">
                                                                <MapPin className="w-3 h-3" />
                                                                {getClassroomName(slot.classroom_id)}
                                                            </p>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div className="h-16" />
                                                )}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
}
