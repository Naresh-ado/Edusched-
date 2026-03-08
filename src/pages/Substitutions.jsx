import React, { useState, useEffect } from "react";
import { Faculty } from "@/entities/Faculty";
import { Schedule } from "@/entities/Schedule";
import { Student } from "@/entities/Student";
import { Substitution } from "@/entities/Substitution";
import { InvokeLLM } from "@/integrations/Core";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserPlus, Brain } from "lucide-react";

export default function SubstitutionsPage() {
    const [schedules, setSchedules] = useState([]);
    const [faculty, setFaculty] = useState([]);
    const [selectedSchedule, setSelectedSchedule] = useState(null);
    const [suggestions, setSuggestions] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            setSchedules(await Schedule.list());
            setFaculty(await Faculty.list());
        };
        fetchData();
    }, []);

    const handleFindSubstitute = async (scheduleId) => {
        setIsLoading(true);
        setSuggestions(null);
        const schedule = schedules.find(s => s.id === scheduleId);
        setSelectedSchedule(schedule);

        const absentFaculty = faculty.find(f => f.id === schedule.faculty_id);

        const aiResponse = await InvokeLLM({
            prompt: `Faculty member ${absentFaculty?.name || 'Unknown'} is absent. Find substitutes.`,
            response_json_schema: {
                type: "object",
                properties: {
                    substitutes: { type: "array" },
                    reschedule_slots: { type: "array" }
                }
            }
        });
        setSuggestions(aiResponse);
        setIsLoading(false);
    };

    const handleConfirmSubstitution = async (substitute) => {
        await Substitution.create({
            schedule_id: selectedSchedule.id,
            absent_faculty_id: selectedSchedule.faculty_id,
            substitute_faculty_id: substitute.faculty_id,
            reason: "Faculty Unavailability",
            date: new Date().toISOString().split('T')[0],
            confidence_score: substitute.confidence_score,
            status: "approved"
        });

        alert("Substitution confirmed!");
        setSuggestions(null);
        setSelectedSchedule(null);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <UserPlus /> Substitutions & Rescheduling
            </h1>

            <div className="grid lg:grid-cols-2 gap-6">
                <Card className="clay-card">
                    <CardHeader><CardTitle>Scheduled Classes</CardTitle></CardHeader>
                    <CardContent className="space-y-2">
                        {schedules.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">
                                <p>No scheduled classes found.</p>
                                <p className="text-sm">Generate a schedule first to manage substitutions.</p>
                            </div>
                        ) : (
                            schedules.map(s => (
                                <div key={s.id} className="clay-card p-3 bg-white/50 flex justify-between items-center">
                                    <p>{s.subject_id} on {s.day} at {s.time_slot}</p>
                                    <Button size="sm" onClick={() => handleFindSubstitute(s.id)} className="clay-button">
                                        Find Substitute
                                    </Button>
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>

                <Card className="clay-card">
                    <CardHeader><CardTitle className="flex items-center gap-2"><Brain /> AI Suggestions</CardTitle></CardHeader>
                    <CardContent>
                        {isLoading && <p>AI is thinking...</p>}
                        {suggestions && (
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-semibold mb-2">Substitute Faculty</h3>
                                    {suggestions.substitutes?.map(sub => (
                                        <div key={sub.faculty_id} className="flex justify-between items-center p-2 clay-card bg-green-50/50">
                                            <p>{sub.faculty_name} (Confidence: {sub.confidence_score}%)</p>
                                            <Button size="sm" onClick={() => handleConfirmSubstitution(sub)}>Confirm</Button>
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-2">Alternative Slots</h3>
                                    {suggestions.reschedule_slots?.map(slot => (
                                        <div key={slot} className="p-2 clay-card bg-blue-50/50">
                                            <p>{slot}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        {!isLoading && !suggestions && (
                            <div className="text-center py-8 text-gray-500">
                                <Brain className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                <p>Select a class and click "Find Substitute" to get AI-powered suggestions</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
