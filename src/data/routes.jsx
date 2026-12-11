import { DistributionRuns, Login, ReturnApprovals, StockRequests, StockSummary } from "@/pages";

import * as Pages from "@/pages"

export const routes = [
    {
        route: "/",
        page: <StockSummary />
    },
    {
        route: "/login",
        page: <Login />
    },
    {
        route: "/stock-summary",
        page: <StockSummary />
    },
    {
        route: "/stock-requests",
        page: <StockRequests />
    },
    {
        route: "/distribution-runs",
        page: <DistributionRuns />
    },
    {
        route: "/return-approvals",
        page: <ReturnApprovals />
    },

    //FDO
    {
        route: "/fdo",
        page: <Pages.FDOStockRequests />
    },
    {
        route: "/fdo/stock-requests",
        page: <Pages.FDOStockRequests />
    },
    {
        route: "/fdo/distributions",
        page: <Pages.FDODistributions />
    },
    {
        route: "/fdo/run-history",
        page: <Pages.FDORunHistory />
    },
]