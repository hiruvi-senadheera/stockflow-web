import FDOLayout from "@/layouts/FDOLayout";

import StockSummaryCards from "./com/summary/StockSummaryCards";
import StockRequestsSection from "./com/request-list/StockRequestSection";

function FDOStockRequests() {
  return (
    <FDOLayout>
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <StockSummaryCards />
        <StockRequestsSection />
      </div>
    </FDOLayout>
  );
}

export default FDOStockRequests;