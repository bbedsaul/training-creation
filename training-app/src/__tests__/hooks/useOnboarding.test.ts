import { renderHook, act } from '@testing-library/react';
import { useOnboarding } from '@/hooks/useOnboarding';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: jest.fn((key: string) => store[key] || null),
    setItem: jest.fn((key: string, value: string) => {
      store[key] = value;
    }),
    removeItem: jest.fn((key: string) => {
      delete store[key];
    }),
    clear: jest.fn(() => {
      store = {};
    }),
    key: jest.fn((index: number) => Object.keys(store)[index] || null),
    get length() {
      return Object.keys(store).length;
    },
  };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('useOnboarding hook', () => {
  beforeEach(() => {
    localStorageMock.clear();
    jest.clearAllMocks();
  });

  it('shows onboarding for new users', () => {
    const { result } = renderHook(() => useOnboarding());

    expect(result.current.showOnboarding).toBe(true);
    expect(result.current.isOnboardingComplete).toBe(false);
  });

  it('hides onboarding for returning users', () => {
    localStorageMock.setItem('onboarding-completed', 'true');

    const { result } = renderHook(() => useOnboarding());

    // After useEffect runs
    expect(result.current.isOnboardingComplete).toBe(true);
  });

  it('completes onboarding', () => {
    const { result } = renderHook(() => useOnboarding());

    act(() => {
      result.current.completeOnboarding();
    });

    expect(result.current.isOnboardingComplete).toBe(true);
    expect(result.current.showOnboarding).toBe(false);
    expect(localStorageMock.setItem).toHaveBeenCalledWith('onboarding-completed', 'true');
  });

  it('resets onboarding', () => {
    localStorageMock.setItem('onboarding-completed', 'true');

    const { result } = renderHook(() => useOnboarding());

    act(() => {
      result.current.resetOnboarding();
    });

    expect(result.current.isOnboardingComplete).toBe(false);
    expect(result.current.showOnboarding).toBe(true);
    expect(localStorageMock.removeItem).toHaveBeenCalledWith('onboarding-completed');
  });

  it('tracks dismissed feature highlights', () => {
    const { result } = renderHook(() => useOnboarding());

    expect(result.current.isFeatureHighlightDismissed('feature-1')).toBe(false);

    act(() => {
      result.current.dismissFeatureHighlight('feature-1');
    });

    expect(result.current.isFeatureHighlightDismissed('feature-1')).toBe(true);
    expect(result.current.isFeatureHighlightDismissed('feature-2')).toBe(false);
  });

  it('resets feature highlights', () => {
    const { result } = renderHook(() => useOnboarding());

    act(() => {
      result.current.dismissFeatureHighlight('feature-1');
      result.current.dismissFeatureHighlight('feature-2');
    });

    expect(result.current.isFeatureHighlightDismissed('feature-1')).toBe(true);

    act(() => {
      result.current.resetFeatureHighlights();
    });

    expect(result.current.isFeatureHighlightDismissed('feature-1')).toBe(false);
    expect(result.current.isFeatureHighlightDismissed('feature-2')).toBe(false);
  });
});
