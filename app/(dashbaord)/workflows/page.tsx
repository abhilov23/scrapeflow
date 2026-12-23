import { Suspense } from "react";
import UserWorkflowSkeleton from "./_components/UserWorkflowSkeleton";
import UserWorkflows from "./_components/UserWorkflows";
import CreateWorkflowDialog from "./_components/CreateWorkflowDialog";

function page() {
  return (
    <div className="flex flex-1 flex-col h-full">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-0.5">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Workflows
          </h1>
          <p className="text-sm text-muted-foreground">
            Build, schedule, and manage your scraping workflows
          </p>
        </div>
        <CreateWorkflowDialog />
      </div>
      <div className="h-full py-6">
        <Suspense fallback={<UserWorkflowSkeleton />}>
          <UserWorkflows />
        </Suspense>
      </div>
    </div>
  );
}

export default page;
