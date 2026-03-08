import React, { useState, useEffect, useCallback } from "react";
import { Faculty } from "@/entities/Faculty";
import { Classroom } from "@/entities/Classroom";
import { Subject } from "@/entities/Subject";
import { Schedule } from "@/entities/Schedule";
import { InvokeLLM } from "@/integrations/Core";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Brain, Sparkles, CheckCircle, AlertTriangle, Zap, RotateCw } from "lucide-react";
import { useAppContext } from "../components/AppContext";
import GenerationSteps from "../components/scheduler/GenerationSteps";
import SchedulePreview from "../components/scheduler/SchedulePreview";

export default function ScheduleGenerator() {
    const { selectedDepartment, selectedSemester, selectedSection } = useAppContext();
    const [step, setStep] = useState(1);
    const [isGenerating, setIsGenerating] = useState(false);
    const [progress, setProgress] = useState(0);
    const [generatedSchedule, setGeneratedSchedule] = useState([]);
    const [conflicts, setConflicts] = useState([]);
    const [optimizationScore, setOptimizationScore] = useState(0);
    const [error, setError] = useState(null);
    const [entities, setEntities] = useState({
        faculty: [],
        classrooms: [],
        subjects: []
    });

    const loadEntities = useCallback(async () => {
        if (selectedDepartment && selectedSemester && selectedSection) {
            setStep(1);
            setError(null);
            const [faculty, classrooms, subjects] = await Promise.all([
                Faculty.filter({ department: selectedDepartment }),
                Classroom.filter({ department: selectedDepartment }),
                Subject.filter({ department: selectedDepartment, semester: selectedSemester, section: selectedSection }),
            ]);
            setEntities({ faculty, classrooms, subjects });
        }
    }, [selectedDepartment, selectedSemester, selectedSection]);

    useEffect(() => {
        loadEntities();
    }, [loadEntities]);

    const resetGenerator = () => {
        setStep(1);
        setIsGenerating(false);
        setProgress(0);
        setError(null);
        setGeneratedSchedule([]);
    };

    const generateSchedule = async () => {
        setIsGenerating(true);
        setStep(2);
        setProgress(0);
        setError(null);

        try {
            setProgress(20);
            setStep(3);
            setProgress(40);

            const aiResponse = await InvokeLLM({
                prompt: `Generate an optimized academic schedule for:
        Department: ${selectedDepartment}
        Semester: ${selectedSemester}
        Section: ${selectedSection}
        Faculty: ${JSON.stringify(entities.faculty)}
        Classrooms: ${JSON.stringify(entities.classrooms)}
        Subjects: ${JSON.stringify(entities.subjects)}`,
                response_json_schema: {
                    type: "object",
                    properties: {
                        schedule: { type: "array" },
                        optimization_score: { type: "number" },
                        conflicts_detected: { type: "array" }
                    }
                }
            });

            if (!aiResponse || !aiResponse.schedule) {
                throw new Error("The AI failed to generate a valid schedule. Please try again or add more data.");
            }

            setProgress(70); setStep(4); setProgress(100);
            setGeneratedSchedule(aiResponse.schedule || []);
            setOptimizationScore(aiResponse.optimization_score || 0);
            setConflicts(aiResponse.conflicts_detected || []);

            await new Promise(resolve => setTimeout(resolve, 500));
            setStep(5);
        } catch (e) {
            console.error("Error generating schedule:", e);
            setError(e.message || "An unexpected error occurred during generation.");
            setStep(1);
        }
        setIsGenerating(false);
    };

    const saveSchedule = async () => {
        if (generatedSchedule.length === 0) {
            alert("There is no schedule to save.");
            return;
        }
        const scheduleToSave = generatedSchedule.map(item => ({
            ...item,
            semester: selectedSemester,
            optimization_score: optimizationScore,
            status: 'active'
        }));
        await Schedule.bulkCreate(scheduleToSave);
        alert(`Schedule for ${selectedSemester}, Section ${selectedSection} saved successfully!`);
        resetGenerator();
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">AI Schedule Generator for {selectedDepartment} - {selectedSemester} - Section {selectedSection}</h1>

            {step < 5 && <GenerationSteps currentStep={step} />}

            {step === 1 && (
                <Card className="clay-card">
                    <CardHeader>
                        <CardTitle>Ready to Generate?</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center space-y-4">
                        <div className="flex justify-center gap-4 text-sm text-gray-700">
                            <span><Badge variant="outline">{entities.faculty.length}</Badge> Faculty</span>
                            <span><Badge variant="outline">{entities.classrooms.length}</Badge> Classrooms</span>
                            <span><Badge variant="outline">{entities.subjects.length}</Badge> Subjects</span>
                        </div>

                        {error && (
                            <div className="clay-card bg-red-100 p-4 text-red-700 space-y-3">
                                <div className="flex items-center gap-2 font-semibold">
                                    <AlertTriangle className="w-5 h-5" />
                                    Generation Failed
                                </div>
                                <p className="text-sm">{error}</p>
                                <Button onClick={resetGenerator} className="clay-button bg-red-500 text-white">
                                    <RotateCw className="w-4 h-4 mr-2" />
                                    Try Again
                                </Button>
                            </div>
                        )}

                        <Button
                            onClick={generateSchedule}
                            disabled={isGenerating || entities.subjects.length === 0}
                            className="w-full max-w-sm clay-button bg-gradient-to-r from-purple-400 to-blue-400 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Sparkles className="w-4 h-4 mr-2" />
                            {entities.subjects.length === 0 ? "Add Subjects to Continue" : "Generate Schedule"}
                        </Button>
                    </CardContent>
                </Card>
            )}

            {(step >= 2 && step <= 4) && (
                <Card className="clay-card p-6 text-center">
                    <Progress value={progress} className="w-full max-w-md mx-auto" />
                    <p className="mt-4 text-gray-600">AI is analyzing constraints and optimizing the schedule...</p>
                </Card>
            )}

            {step === 5 && (
                <div className="space-y-6">
                    <SchedulePreview schedule={generatedSchedule} entities={entities} />
                    <div className="flex gap-4">
                        <Button onClick={saveSchedule} className="clay-button bg-green-500 text-white">Save Schedule</Button>
                        <Button onClick={resetGenerator} variant="outline" className="clay-button">Generate New</Button>
                    </div>
                </div>
            )}
        </div>
    );
}
