import { useEffect, useState } from 'react';

// Runs `fetcher(signal)` whenever `key` changes and cancels the previous
// request, so a slow old response can never replace a newer one.
export default function useFetch(key, fetcher) {
  const [state, setState] = useState({ key: null, status: 'loading', data: null, error: '' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ key, status: 'loading', data: null, error: '' });

    fetcher(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setState({ key, status: 'success', data, error: '' });
      },
      (error) => {
        if (!controller.signal.aborted) setState({ key, status: 'error', data: null, error: error.message });
      },
    );

    return () => controller.abort();
    // `fetcher` is recreated on every render; `key` describes its inputs.
  }, [key, attempt]);

  const current = state.key === key ? state : { status: 'loading', data: null, error: '' };
  return { ...current, retry: () => setAttempt((n) => n + 1) };
}
