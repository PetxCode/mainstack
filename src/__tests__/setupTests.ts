import '@testing-library/jest-dom'

// jsdom doesn't implement ResizeObserver - provide a minimal mock for tests
if (typeof (globalThis as any).ResizeObserver === 'undefined') {
	class ResizeObserverMock {
		observe() {
			return null
		}
		unobserve() {
			return null
		}
		disconnect() {
			return null
		}
	}
	;(globalThis as any).ResizeObserver = ResizeObserverMock
}
