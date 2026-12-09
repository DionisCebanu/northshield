import { useNavigate } from 'react-router-dom';
export function useSafeBack(fallback) {
  const navigate = useNavigate();
  return () => {
    if (Number.isInteger(window.history.state?.idx) && window.history.state.idx > 0) navigate(-1);
    else navigate(fallback, { replace: true });
  };
}
