import { useState } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import RepoInput from "../components/RepoInput";
import LoadingScreen from "../components/LoadingScreen";
import Dashboard from "../components/Dashboard";
import Footer from "../components/Footer";
import {
  repoOverview,
  graphNodes,
  graphEdges,
  highImpactFiles,
  onboardingPath,
  filesWithSummaries,
  sampleQuestions,
} from "../data/mockData";

function HomePage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedRepoUrl, setAnalyzedRepoUrl] = useState("");
  const [selectedFile, setSelectedFile] = useState(filesWithSummaries[0]);

  const analyzed = Boolean(analyzedRepoUrl) && !isAnalyzing;

  const handleAnalyze = (repoUrl) => {
    setIsAnalyzing(true);
    setAnalyzedRepoUrl("");
    setTimeout(() => {
      setAnalyzedRepoUrl(repoUrl);
      setSelectedFile(filesWithSummaries[0]);
      setIsAnalyzing(false);
    }, 1800);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar analyzed={analyzed} />
      {!analyzed && !isAnalyzing && <HeroSection />}
      <RepoInput onAnalyze={handleAnalyze} loading={isAnalyzing} />
      {isAnalyzing && <LoadingScreen />}
      {analyzed && (
        <>
          <div className="mx-auto mb-5 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-700">
              Analysis complete for <span className="font-semibold">{analyzedRepoUrl}</span>
            </div>
          </div>
          <Dashboard
            repoOverview={repoOverview}
            graphNodes={graphNodes}
            graphEdges={graphEdges}
            highImpactFiles={highImpactFiles}
            onboardingPath={onboardingPath}
            filesWithSummaries={filesWithSummaries}
            selectedFile={selectedFile}
            onSelectFile={setSelectedFile}
            sampleQuestions={sampleQuestions}
          />
        </>
      )}
      <Footer />
    </main>
  );
}

export default HomePage;
