// Jest setup file for Vanhsya Website

// Type declarations for global test utilities
declare global {
  var testUtils: {
    createMockRouter: (overrides?: any) => any;
    createMockSearchParams: (params?: Record<string, string>) => any;
  };
}

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      pathname: '/',
      query: {},
      asPath: '/'
    }
  },
  useSearchParams() {
    return {
      get: jest.fn(),
      getAll: jest.fn(),
      has: jest.fn(),
      entries: jest.fn(),
      keys: jest.fn(),
      values: jest.fn(),
      toString: jest.fn()
    }
  },
  usePathname() {
    return '/'
  }
}))

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn()
  }))
})

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor(
    public callback?: IntersectionObserverCallback,
    public options?: IntersectionObserverInit
  ) {}
  
  readonly root: Element | null = null;
  readonly rootMargin: string = '0px';
  readonly thresholds: ReadonlyArray<number> = [0];
  
  disconnect() {}
  observe() {}
  unobserve() {}
  takeRecords() {
    return []
  }
}

// Mock fetch
global.fetch = jest.fn(() =>
  Promise.resolve(new Response(JSON.stringify({}), {
    status: 200,
    statusText: 'OK',
    headers: new Headers()
  }))
)

// Suppress console errors during tests unless explicitly testing error handling
const originalError = console.error
beforeAll(() => {
  console.error = (...args) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('Warning: ReactDOM.render is no longer supported')
    ) {
      return
    }
    originalError.call(console, ...args)
  }
})

afterAll(() => {
  console.error = originalError
})

// Global test utilities
global.testUtils = {
  createMockRouter: (overrides = {}) => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
    back: jest.fn(),
    pathname: '/',
    query: {},
    asPath: '/',
    ...overrides
  }),
  
  createMockSearchParams: (params: Record<string, string> = {}) => ({
    get: jest.fn((key: string) => params[key] || null),
    getAll: jest.fn((key: string) => [params[key]].filter(Boolean)),
    has: jest.fn((key: string) => key in params),
    entries: jest.fn(() => Object.entries(params)),
    keys: jest.fn(() => Object.keys(params)),
    values: jest.fn(() => Object.values(params)),
    toString: jest.fn(() => new URLSearchParams(params).toString())
  })
}

// Cleanup after each test
afterEach(() => {
  jest.clearAllMocks()
})
