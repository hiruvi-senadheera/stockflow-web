import DefaultLayout from "@/layouts/DefaultLayout";
import React from "react";
import ReturnApprovalsTable from "./com/ReturnApprovalsTable";

function ReturnApprovals() {
  return (
    <DefaultLayout>
      <div className="mx-auto w-full max-w-6xl space-y-5">
        <div>
          <h1 className="text-lg font-semibold">Return Approvals</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            2 returns pending warehouse verification
          </p>
        </div>

        <ReturnApprovalsTable />
      </div>
    </DefaultLayout>
  );
}

export default ReturnApprovals;
