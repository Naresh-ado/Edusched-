import React from "react";
import { Brain, TrendingUp, AlertCircle, CheckCircle2, Lightbulb } from "lucide-react";

const PriorityIcon = ({ priority }) => {
    switch (priority) {
        case 'high':
            return <AlertCircle className="w-4 h-4 text-red-500" />;
        case 'medium':
            return <TrendingUp className="w-4 h-4 text-yellow-500" />;
        case 'low':
            return <CheckCircle2 className="w-4 h-4 text-green-500" />;
        default:
            return <Lightbulb className="w-4 h-4 text-blue-500" />;
    }
};

export default function AIInsights({ insights }) {
    const { insights: insightsList, optimization_score, recommendations } = insights;

    return (
        <div className="clay-card p-6">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-100 to-blue-100 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                    <h3 className="text-xl font-semibold text-gray-800">AI-Powered Insights</h3>
                    <p className="text-gray-600 text-sm">
                        Optimization Score: <span className="font-semibold text-purple-600">{optimization_score}%</span>
                    </p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <h4 className="font-medium text-gray-800 mb-3">Key Insights</h4>
                    <div className="space-y-3">
                        {insightsList?.map((insight, index) => (
                            <div key={index} className="clay-card p-4 bg-white/50">
                                <div className="flex items-start gap-3">
                                    <PriorityIcon priority={insight.priority} />
                                    <div className="flex-1">
                                        <h5 className="font-medium text-gray-800 mb-1">{insight.title}</h5>
                                        <p className="text-gray-600 text-sm mb-2">{insight.description}</p>
                                        <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-md">
                                            {insight.action}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="font-medium text-gray-800 mb-3">Smart Recommendations</h4>
                    <div className="space-y-2">
                        {recommendations?.map((recommendation, index) => (
                            <div key={index} className="flex items-start gap-3 clay-card p-3 bg-white/50">
                                <Lightbulb className="w-4 h-4 text-yellow-500 mt-0.5" />
                                <p className="text-gray-700 text-sm">{recommendation}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
