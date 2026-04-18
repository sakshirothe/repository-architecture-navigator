import OverviewCard from "./OverviewCard";
import GraphPanel from "./GraphPanel";
import HighImpactFiles from "./HighImpactFiles";
import OnboardingPath from "./OnboardingPath";
import FileExplorer from "./FileExplorer";
import AskRepoPanel from "./AskRepoPanel";
import SidebarNav from "./SidebarNav";

function Dashboard({
  repoOverview,
  graphNodes,
  graphEdges,
  highImpactFiles,
  onboardingPath,
  filesWithSummaries,
  selectedFile,
  onSelectFile,
  sampleQuestions,
}) {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SidebarNav />
        </div>
        <div className="space-y-5 lg:col-span-9">
          <OverviewCard overview={repoOverview} />
          <GraphPanel nodes={graphNodes} edges={graphEdges} />
          <HighImpactFiles files={highImpactFiles} />
          <OnboardingPath steps={onboardingPath} />
          <FileExplorer files={filesWithSummaries} selectedFile={selectedFile} onSelectFile={onSelectFile} />
          <AskRepoPanel sampleQuestions={sampleQuestions} />
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
