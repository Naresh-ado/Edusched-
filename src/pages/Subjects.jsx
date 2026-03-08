import React, { useState, useEffect, useCallback } from "react";
import { Subject } from "@/entities/Subject";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen } from "lucide-react";
import DataUploader from "../components/management/DataUploader";
import { useAppContext } from "../components/AppContext";

export default function SubjectsPage() {
    const { selectedDepartment, selectedSemester, selectedSection } = useAppContext();
    const [subjects, setSubjects] = useState([]);

    const loadSubjects = useCallback(async () => {
        if (selectedDepartment && selectedSemester && selectedSection) {
            const data = await Subject.filter({
                department: selectedDepartment,
                semester: selectedSemester,
                section: selectedSection
            });
            setSubjects(data);
        } else {
            setSubjects([]);
        }
    }, [selectedDepartment, selectedSemester, selectedSection]);

    useEffect(() => {
        loadSubjects();
    }, [loadSubjects]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <BookOpen /> Subjects for {selectedDepartment} - {selectedSemester} - Section {selectedSection}
            </h1>

            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card className="clay-card">
                        <CardHeader><CardTitle>All Subjects ({subjects.length})</CardTitle></CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                {subjects.length === 0 ? (
                                    <div className="text-center py-8 text-gray-500">
                                        <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                        <p>No subjects found for the selected criteria</p>
                                        <p className="text-sm">Upload subject data to get started</p>
                                    </div>
                                ) : (
                                    subjects.map(s => (
                                        <div key={s.id} className="clay-card p-3 bg-white/50">
                                            <p className="font-medium">{s.name} ({s.code})</p>
                                            <p className="text-sm text-gray-600">{s.hours_per_week} hours/week • {s.credits} credits</p>
                                        </div>
                                    ))
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div>
                    <DataUploader entity={Subject} onUploadComplete={loadSubjects} />
                    <p className="text-xs text-gray-500 mt-2">Note: Uploaded files must have 'department', 'semester', and 'section' columns.</p>
                </div>
            </div>
        </div>
    );
}
