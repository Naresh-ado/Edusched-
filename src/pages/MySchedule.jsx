import React, { useState, useEffect, useCallback } from 'react';
import { Schedule } from '@/entities/Schedule';
import { Subject } from '@/entities/Subject';
import { Classroom } from '@/entities/Classroom';
import { Faculty } from '@/entities/Faculty';
import { useAppContext } from '../components/AppContext';
import SchedulePreview from '../components/scheduler/SchedulePreview';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import { User, Mail, Users as DepartmentIcon } from 'lucide-react';

export default function MySchedulePage() {
    const { user } = useAppContext();
    const [mySchedule, setMySchedule] = useState([]);
    const [myProfile, setMyProfile] = useState(null);
    const [entities, setEntities] = useState({ faculty: [], classrooms: [], subjects: [] });

    const loadMyData = useCallback(async () => {
        if (!user) return;

        const facultyProfile = await Faculty.filter({ email: user.email });
        if (facultyProfile.length === 0) {
            setMyProfile(null);
            return;
        }
        const profile = facultyProfile[0];
        setMyProfile(profile);

        const schedules = await Schedule.filter({ faculty_id: profile.id });
        const subjectIds = [...new Set(schedules.map(s => s.subject_id))];
        const classroomIds = [...new Set(schedules.map(s => s.classroom_id))];

        const [subjects, classrooms] = await Promise.all([
            subjectIds.length > 0 ? Subject.filter({ id: { $in: subjectIds } }) : Promise.resolve([]),
            classroomIds.length > 0 ? Classroom.filter({ id: { $in: classroomIds } }) : Promise.resolve([])
        ]);

        setMySchedule(schedules);
        setEntities({ faculty: facultyProfile, classrooms, subjects });

    }, [user]);

    useEffect(() => {
        loadMyData();
    }, [loadMyData]);

    if (!myProfile) {
        return (
            <div className="space-y-6">
                <h1 className="text-3xl font-bold text-gray-800">My Dashboard</h1>
                <Card className="clay-card">
                    <CardContent className="text-center py-12">
                        <User className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                        <p className="text-gray-600">No faculty profile found for your account.</p>
                        <p className="text-sm text-gray-500">If you are a faculty member, ensure your email is registered in the Faculty Management page.</p>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">My Dashboard</h1>
            <Card className="clay-card">
                <CardHeader><CardTitle>My Profile</CardTitle></CardHeader>
                <CardContent className="flex items-center gap-4">
                    <div className="space-y-1">
                        <p className="flex items-center gap-2"><User className="w-4 h-4" /> <strong>{myProfile.name}</strong></p>
                        <p className="flex items-center gap-2 text-sm text-gray-600"><Mail className="w-4 h-4" /> {myProfile.email}</p>
                        <p className="flex items-center gap-2 text-sm text-gray-600"><DepartmentIcon className="w-4 h-4" /> {myProfile.department} Department</p>
                    </div>
                </CardContent>
            </Card>
            <h2 className="text-2xl font-bold text-gray-700">My Timetable (All Semesters)</h2>
            <SchedulePreview schedule={mySchedule} entities={entities} />
        </div>
    );
}
