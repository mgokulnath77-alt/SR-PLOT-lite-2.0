import React from 'react';
import { PieChart, BarChart2, Grid, Layers, Activity, Database } from 'lucide-react';
import clsx from 'clsx';

export type PlotType = 'pie' | 'bar' | 'heatmap' | 'go' | 'scatter';

interface SidebarProps {
    currentPlot: PlotType;
    onSelectPlot: (plot: PlotType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPlot, onSelectPlot }) => {
    const plots = [
        { id: 'pie', name: '2D Pie Plot', icon: PieChart },
        { id: 'bar', name: 'Gene Up/Down Bar', icon: BarChart2 },
        { id: 'heatmap', name: 'Cluster Heatmap', icon: Grid },
        { id: 'go', name: 'GO Enrichment Bar', icon: Layers },
        { id: 'scatter', name: '3D Scatter Plot', icon: Activity },
    ] as const;

    return (
        <aside className="w-64 flex-shrink-0 h-screen sticky top-0 p-4">
            <div className="glass-panel h-full flex flex-col p-4">
                <div className="flex items-center gap-3 mb-8 px-2">
                    <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-500/30">
                        <Database className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="font-bold text-xl text-slate-800">SRPLOT Lite</h1>
                        <p className="text-xs text-slate-500">Bioinformatics Plots</p>
                    </div>
                </div>

                <nav className="space-y-2 flex-1">
                    {plots.map((plot) => {
                        const Icon = plot.icon;
                        return (
                            <div
                                key={plot.id}
                                onClick={() => onSelectPlot(plot.id)}
                                className={clsx(
                                    'glass-sidebar-item',
                                    currentPlot === plot.id && 'active'
                                )}
                            >
                                <Icon className="w-5 h-5" />
                                <span className="font-medium text-sm">{plot.name}</span>
                            </div>
                        );
                    })}
                </nav>

                <div className="mt-auto px-2 pt-4 border-t border-slate-200/50">
                    <p className="text-xs text-center text-slate-400">
                        Publication Quality Export
                    </p>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
