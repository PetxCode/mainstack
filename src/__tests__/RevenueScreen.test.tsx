import { render, screen } from '@testing-library/react'
import { vi, describe, it, expect, beforeEach } from 'vitest'

// mock hooks
vi.mock('../../hooks/useHooks', () => ({
  useGetTransactions: () => ({ userTransactions: { data: [] }, isLoading: false }),
  useGetWallet: () => ({ userWallet: { data: { total_revenue: 0 } }, isLoading: false }),
}))

import RevenueScreen from '../pages/RevenueScreen'
import { GlobalProvider } from '../global/GlobalState'
import { fireEvent } from '@testing-library/react'

describe('RevenueScreen', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('renders without crashing and shows 0 transactions when none exist', () => {
    render(
      <GlobalProvider>
        <RevenueScreen />
      </GlobalProvider>
    )
    expect(screen.getByText(/0 Transaction/i)).toBeTruthy()
   
    const svgs = screen.queryAllByRole('img', { hidden: true })
    
    if (!svgs || svgs.length === 0) {
      const svgEls = document.querySelectorAll('svg')
      expect(svgEls.length).toBeGreaterThan(0)
    } else {
      expect(svgs.length).toBeGreaterThan(0)
    }
  })

  it('opens the filter modal when Filter button is clicked', async () => {
    render(
      <GlobalProvider>
        <RevenueScreen />
      </GlobalProvider>
    )

    const filterBtn = document.querySelector('button[name="filter_button"]') as HTMLButtonElement
    expect(filterBtn).toBeTruthy()
    fireEvent.click(filterBtn!)

  // Modal has a heading 'Filter' - wait for it to appear
  const headings = await screen.findAllByText(/^Filter$/i)
  expect(headings.length).toBeGreaterThan(1)
  })
})
