
import { render, screen, fireEvent } from '@testing-library/react'
import ModalComp from '../common/Modal'
import { GlobalProvider } from '../global/GlobalState'

describe('ModalComp', () => {
  function openModal() {
    // Render with modal open in context
    render(
      <GlobalProvider>
        <ModalComp />
      </GlobalProvider>
    )
    // Open modal by dispatching OPEN (simulate user click)
    const filterBtn = document.querySelector('button[name="filter_button"]') as HTMLButtonElement
    if (filterBtn) fireEvent.click(filterBtn)
  }

  it('shows calendar when startDate is clicked', async () => {
    openModal()
    const startDateField = screen.getByText(/Start date/i)
    fireEvent.click(startDateField)
    // Calendar should appear (look for month/year heading or day grid)
    expect(await screen.findByText(/January|February|March|April|May|June|July|August|September|October|November|December/i)).toBeTruthy()
  })

  it('shows calendar when endDate is clicked', async () => {
    openModal()
    const endDateField = screen.getByText(/End date/i)
    fireEvent.click(endDateField)
    expect(await screen.findByText(/January|February|March|April|May|June|July|August|September|October|November|December/i)).toBeTruthy()
  })

  it('shows transaction type dropdown when clicked', async () => {
    openModal()
    const txnTypeField = screen.getByText(/Store Transactions|Get Tipped|Withdrawals|Chargebacks|Cashbacks|Refer & Earn/i)
    fireEvent.click(txnTypeField)
  // At least one option should be visible
  const options = await screen.findAllByText(/Store Transactions/i)
  expect(options.length).toBeGreaterThan(0)
  })
})
