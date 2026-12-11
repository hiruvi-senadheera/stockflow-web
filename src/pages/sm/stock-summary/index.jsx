import React from 'react'
import StockSummaryFilters from './com/StockSummaryFilters'
import GreetingBanner from './com/GreetingBanner'
import MonthlyStockMovement from './com/MonthlyStockMovement'
import StockOverview from './com/StockOverview'
import ProductStock from './com/ProductStock'
import SMLayout from '@/layouts/SMLayout'

function StockSummary() {
  return (
    <SMLayout>
      <StockSummaryFilters/>
      <GreetingBanner/>
      <StockOverview/>
      <MonthlyStockMovement/>
      <ProductStock/>
    </SMLayout>
  )
}

export default StockSummary