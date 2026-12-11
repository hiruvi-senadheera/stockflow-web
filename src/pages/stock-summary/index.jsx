import DefaultLayout from '@/layouts/DefaultLayout'
import React from 'react'
import StockSummaryFilters from './com/StockSummaryFilters'
import GreetingBanner from './com/GreetingBanner'
import MonthlyStockMovement from './com/MonthlyStockMovement'
import StockOverview from './com/StockOverview'
import ProductStock from './com/ProductStock'

function StockSummary() {
  return (
    <DefaultLayout>
      <StockSummaryFilters/>
      <GreetingBanner/>
      <StockOverview/>
      <MonthlyStockMovement/>
      <ProductStock/>
    </DefaultLayout>
  )
}

export default StockSummary