import type { FC } from 'react';
import Plot from 'react-plotly.js';
import { PlotPage } from '../components/PlotPage';

interface Scatter3DPlotProps {
    onDataUpdate: (data: any[], fileName: string) => void;
    data: any[];
    fileName: string | null;
}

const SAMPLE_3D_DATA = [
    { logFC: 1, t: 2, B: 3, 'Gene.symbol': 'Sample1', 'Gene.title': 'A' },
    { logFC: 2, t: 3, B: 4, 'Gene.symbol': 'Sample2', 'Gene.title': 'A' },
    { logFC: 5, t: 5, B: 2, 'Gene.symbol': 'Sample3', 'Gene.title': 'B' },
    { logFC: 6, t: 4, B: 3, 'Gene.symbol': 'Sample4', 'Gene.title': 'B' },
    { logFC: 3, t: 1, B: 5, 'Gene.symbol': 'Sample5', 'Gene.title': 'C' },
];

const Scatter3DPlot: FC<Scatter3DPlotProps> = (props) => {
    return (
        <PlotPage
            title="3D Scatter Plot"
            description="3D visualization of statistics (logFC, t, B)."
            requiredColumns={['ID', 'adj.P.Val', 'P.Value', 't', 'B', 'logFC', 'Gene.symbol', 'Gene.title']}
            defaultData={SAMPLE_3D_DATA}
            {...props}
            renderPlot={(data, commonConfig) => {
                if (!data.length) return null;
                const keys = Object.keys(data[0]);

                // Auto-map X,Y,Z to numeric columns
                // Standard priority: logFC, t, B, P.Value
                const numericKeys = keys.filter(k => typeof data[0][k] === 'number');

                let xKey = numericKeys.find(k => k === 'logFC') || numericKeys[0] || keys[0];
                let yKey = numericKeys.find(k => k === 't' && k !== xKey) || numericKeys[1] || keys[1] || xKey;
                let zKey = numericKeys.find(k => k === 'B' && k !== xKey && k !== yKey) || numericKeys[2] || keys[2] || yKey;

                let labelKey = keys.find(k => k === 'Gene.symbol') || keys.find(k => typeof data[0][k] === 'string') || keys[0];
                let groupKey = keys.find(k => k === 'Gene.title') || labelKey;

                // Group data
                const groups = [...new Set(data.map(d => d[groupKey]))];
                const traces = groups.map(group => {
                    const groupData = data.filter(d => d[groupKey] === group);
                    return {
                        x: groupData.map(d => d[xKey]),
                        y: groupData.map(d => d[yKey]),
                        z: groupData.map(d => d[zKey]),
                        text: groupData.map(d => d[labelKey]),
                        mode: 'markers',
                        marker: {
                            size: 8,
                            opacity: 0.8
                        },
                        type: 'scatter3d',
                        name: group || 'Data'
                    };
                });

                return (
                    <Plot
                        data={traces as any}
                        layout={{
                            title: { text: "3D Statistical Plot", font: { size: 20 } },
                            scene: {
                                xaxis: { title: xKey },
                                yaxis: { title: yKey },
                                zaxis: { title: zKey }
                            },
                            paper_bgcolor: 'rgba(0,0,0,0)',
                            plot_bgcolor: 'rgba(0,0,0,0)',
                            margin: { l: 0, r: 0, b: 0, t: 50 },
                            showlegend: true
                        }}
                        {...commonConfig}
                    />
                );
            }}
        />
    );
};

export default Scatter3DPlot;
