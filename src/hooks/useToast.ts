import { useCallback, useEffect, useRef, useState } from "react";

export function useToast(durationMs = 2600) {
  const [message, setMessage] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const showToast = useCallback(
    (msg: string) => {
      setMessage(msg);
      setVisible(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setVisible(false);
      }, durationMs);
    },
    [durationMs]
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return { message, visible, showToast };
}
