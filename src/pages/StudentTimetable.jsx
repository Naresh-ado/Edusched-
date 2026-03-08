import React, { useState, useEffect, useCallback } from 'react';
import { Schedule } from '@/entities/Schedule';
import { Subject } from '@/entities/Subject';
import { Classroom } from '@/entities/Classroom';
import { Faculty } from '@/entities/Faculty';
import { useAppContext } from '../components/AppContext';
import SchedulePreview from '../components/scheduler/SchedulePreview';

export default function StudentTimetablePage() {
    const { selectedDepartment, selectedSemester, selectedSection } = useAppContext();
    const [schedule, setSchedule] = useState([]);
    const [entities, setEntities] = useState({ faculty: [], classrooms: [], subjects: [] });

    const loadData = useCallback(async () => {
        if (!selectedDepartment || !selectedSemester || !selectedSection) return;

        const subjects = await Subject.filter({
            department: selectedDepartment,
            semester: selectedSemester,
            section: selectedSection
        });
        if (subjects.length === 0) {
            setSchedule([]);
            setEntities({ faculty: [], classrooms: [], subjects: [] });
            return;
        }
        const subjectIds = subjects.map(s => s.id);

        const allSchedules = await Schedule.list();
        const filteredSchedules = allSchedules.filter(s => subjectIds.includes(s.subject_id));
        const facultyIds = [...new Set(filteredSchedules.map(s => s.faculty_id))];
        const classroomIds = [...new Set(filteredSchedules.map(s => s.classroom_id))];

        const [faculty, classrooms] = await Promise.all([
            facultyIds.length > 0 ? Faculty.filter({ id: { $in: facultyIds } }) : Promise.resolve([]),
            classroomIds.length > 0 ? Classroom.filter({ id: { $in: classroomIds } }) : Promise.resolve([])
        ]);

        setSchedule(filteredSchedules);
        setEntities({ faculty, classrooms, subjects });

    }, [selectedDepartment, selectedSemester, selectedSection]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">
                My Timetable for {selectedDepartment} - {selectedSemester} - Section {selectedSection}
            </h1>
            <SchedulePreview schedule={schedule} entities={entities} />
        </div>
    );
}
