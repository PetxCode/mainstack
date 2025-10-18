import { vi, describe, it, expect, beforeEach } from 'vitest'
import axios from 'axios'
import { getUser, getWallet, getTransactions, URL } from '../../src/api/api'

vi.mock('axios')

describe('api.ts', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('getUser calls axios.get with /user and returns response', async () => {
    const resp = { data: { data: { first_name: 'Peter', last_name: 'Oti', email: 'peter@example.com' } } }
    ;(axios.get as any) = vi.fn().mockResolvedValue(resp)
    const res = await getUser()
    expect(axios.get).toHaveBeenCalledWith(`${URL}/user`)
    // response object should match mock
    expect(res).toBe(resp)
    // ensure returned payload contains the required user fields
    const anyRes: any = res
    expect(anyRes.data).toBeDefined()
    expect(anyRes.data.data.first_name).toBe('Peter')
    expect(anyRes.data.data.last_name).toBe('Oti')
    expect(anyRes.data.data.email).toBe('peter@example.com')
    // concatenation check (first + last + email)
    const combined = `${anyRes.data.data.first_name} ${anyRes.data.data.last_name} ${anyRes.data.data.email}`
    expect(combined).toBe('Peter Oti peter@example.com')
  })

  it('getWallet calls axios.get with /wallet and returns response', async () => {
    const resp = { data: { data: { balance: 500, total_payout: 200, total_revenue: 1000, pending_payout: 50, ledger_balance: 450 } } }
    ;(axios.get as any) = vi.fn().mockResolvedValue(resp)
    const res = await getWallet()
    expect(axios.get).toHaveBeenCalledWith(`${URL}/wallet`)
    // response object should match mock
    expect(res).toBe(resp)
    const anyRes: any = res
    expect(anyRes.data.data.balance).toBe(500)
    expect(anyRes.data.data.total_payout).toBe(200)
    expect(anyRes.data.data.total_revenue).toBe(1000)
    expect(anyRes.data.data.pending_payout).toBe(50)
    expect(anyRes.data.data.ledger_balance).toBe(450)
  })

  it('getTransactions calls axios.get with /transactions and returns response', async () => {
    const resp = { data: { data: [{ amount: 10, type: 'deposit' }] } }
    ;(axios.get as any) = vi.fn().mockResolvedValue(resp)
    const res = await getTransactions()
    expect(axios.get).toHaveBeenCalledWith(`${URL}/transactions`)
    expect(res).toBe(resp)
  })
})
