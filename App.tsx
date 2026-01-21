import { useState } from 'react';
import Layout from './components/Layout';
import Sidebar, { type PlotType } from './components/Sidebar';
import PiePlot from './plots/PiePlot';
import GeneBarPlot from './plots/GeneBarPlot';
import HeatmapPlot from './plots/HeatmapPlot';
import GoBarPlot from './plots/GoBarPlot';
import Scatter3DPlot from './plots/Scatter3DPlot';

function App() {
  const [currentPlot, setCurrentPlot] = useState<PlotType>('pie');
  const [data, setData] = useState<any[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);

  const handlePlotChange = (plot: PlotType) => {
    setCurrentPlot(plot);
    // Reset data when switching plot types to ensure clean state
    setData([]);
    setFileName(null);
  };

  const handleDataUpdate = (newData: any[], newFileName: string) => {
    setData(newData);
    setFileName(newFileName);
  };

  const renderCurrentPlot = () => {
    const props = {
      onDataUpdate: handleDataUpdate,
      data: data,
      fileName: fileName
    };

    switch (currentPlot) {
      case 'pie': return <PiePlot {...props} />;
      case 'bar': return <GeneBarPlot {...props} />;
      case 'heatmap': return <HeatmapPlot {...props} />;
      case 'go': return <GoBarPlot {...props} />;
      case 'scatter': return <Scatter3DPlot {...props} />;
      default: return <div>Select a plot</div>;
    }
  };

  return (
    <Layout
      sidebar={
        <Sidebar
          currentPlot={currentPlot}
          onSelectPlot={handlePlotChange}
        />
      }
    >
      {renderCurrentPlot()}
    </Layout>
  );
}

export default App;
