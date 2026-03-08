import React from "react";
import { CheckCircle2, Circle, Brain, Target, Zap, Sparkles, Save } from "lucide-react";

const steps = [
    { id: 1, title: "Configuration", icon: Target, description: "Set optimization parameters" },
    { id: 2, title: "Analysis", icon: Brain, description: "Analyzing constraints and requirements" },
    { id: 3, title: "Optimization", icon: Zap, description: "AI generates optimal combinations" },
    { id: 4, title: "Validation", icon: Sparkles, description: "Checking for conflicts and scoring" },
    { id: 5, title: "Complete", icon: Save, description: "Schedule ready for review" }
];

export default function GenerationSteps({ currentStep }) {
    return (
        <div className="clay-card p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Generation Progress</h3>
            <div className="flex items-center justify-between">
                {steps.map((step, index) => (
                    <div key={step.id} className="flex items-center">
                        <div className="flex flex-col items-center">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${currentStep > step.id
                                    ? 'bg-green-100 text-green-600'
                                    : currentStep === step.id
                                        ? 'bg-gradient-to-r from-purple-400 to-blue-400 text-white'
                                        : 'bg-gray-100 text-gray-400'
                                }`}>
                                {currentStep > step.id ? (
                                    <CheckCircle2 className="w-6 h-6" />
                                ) : (
                                    <step.icon className="w-6 h-6" />
                                )}
                            </div>
                            <div className="mt-2 text-center">
                                <p className={`text-sm font-medium ${currentStep >= step.id ? 'text-gray-800' : 'text-gray-500'
                                    }`}>
                                    {step.title}
                                </p>
                                <p className="text-xs text-gray-500 max-w-20 mx-auto">
                                    {step.description}
                                </p>
                            </div>
                        </div>

                        {index < steps.length - 1 && (
                            <div className={`w-16 h-0.5 mx-4 transition-all duration-300 ${currentStep > step.id ? 'bg-green-400' : 'bg-gray-200'
                                }`} />
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
