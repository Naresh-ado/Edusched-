import React from "react";
import { Calendar, Clock, User, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function RecentActivity({ schedules }) {
    const getStatusColor = (status) => {
        switch (status) {
            case 'active':
                return 'bg-green-100 text-green-700';
            case 'cancelled':
                return 'bg-red-100 text-red-700';
            case 'substituted':
                return 'bg-yellow-100 text-yellow-700';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="clay-card p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h3>

            {schedules.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                    <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>No recent schedules found</p>
                    <p className="text-sm">Create your first schedule to see activity here</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {schedules.map((schedule, index) => (
                        <div key={schedule.id || index} className="clay-card p-4 bg-white/50 hover:bg-white/70 transition-all duration-200">
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-blue-500" />
                                    <span className="font-medium text-gray-800">{schedule.day}</span>
                                </div>
                                <Badge className={getStatusColor(schedule.status)}>
                                    {schedule.status}
                                </Badge>
                            </div>

                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                                <div className="flex items-center gap-2">
                                    <Clock className="w-3 h-3" />
                                    <span>{schedule.time_slot}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-3 h-3" />
                                    <span>Room {schedule.classroom_id}</span>
                                </div>
                            </div>

                            {schedule.optimization_score && (
                                <div className="mt-2">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-gray-500">Optimization Score</span>
                                        <span className="font-medium text-purple-600">{schedule.optimization_score}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                                        <div
                                            className="bg-gradient-to-r from-purple-400 to-blue-400 h-1.5 rounded-full transition-all duration-500"
                                            style={{ width: `${schedule.optimization_score}%` }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
