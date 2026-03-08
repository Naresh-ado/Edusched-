import React, { useState, useEffect, useCallback } from "react";
import { Schedule } from "@/entities/Schedule";
import { Faculty } from "@/entities/Faculty";
import { Classroom } from "@/entities/Classroom";
import { Subject } from "@/entities/Subject";
import { useAppContext } from "../components/AppContext";
import SchedulePreview from "../components/scheduler/SchedulePreview";

export default function TimetablePage() {
    const { selectedDepartment, selectedSemester } = useAppContext();
    const [schedule, setSchedule] = useState([]);
    const [entities, setEntities] = useState({ faculty: [], classrooms: [], subjects: [] });

    const loadData = useCallback(async () => {
        if (selectedDepartment && selectedSemester) {
            const [schedules, faculty, classrooms, subjects] = await Promise.all([
                Schedule.filter({ semester: selectedSemester }),
                Faculty.filter({ department: selectedDepartment }),
                Classroom.list(),
                Subject.filter({ department: selectedDepartment, semester: selectedSemester })
            ]);

            const subjectIds = subjects.map(s => s.id);
            const filteredSchedules = schedules.filter(s => subjectIds.includes(s.subject_id));

            setSchedule(filteredSchedules);
            setEntities({ faculty, classrooms, subjects });
        }
    }, [selectedDepartment, selectedSemester]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">
                Master Timetable for {selectedDepartment} - {selectedSemester}
            </h1>
            <SchedulePreview schedule={schedule} entities={entities} />
        </div>
    );
}
