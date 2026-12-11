import DefaultLayout from "@/layouts/DefaultLayout";
import React from "react";
import { pendingStockRequests } from "@/data/mock/stock-requests";
import StockRequestsTable from "./com/StockRequestsTable";

function StockRequests() {
  return (
    <DefaultLayout>
      <div className="mx-auto w-full max-w-6xl space-y-5">
        <div>
          <h1 className="text-lg font-semibold">Stock Requests</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {pendingStockRequests.length} pending requests awaiting decision
          </p>
        </div>

        <StockRequestsTable />
      </div>
    </DefaultLayout>
  );
}

export default StockRequests;
