import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useLocation } from "react-router-dom";

/**
 * A slim glowing rail that replaces the scrollbar on wide screens: a gradient
 * trail shows how far down the page you are, a white bead marks the exact
 * position and the whole rail can be dragged. It also reads the percentage on
 * hover. Below 1200px the normal scrollbar is used instead.
 */
export function ScrollRail() {
  const [percent, setPercent] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  const read = useCallback(() => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    setPercent(
      max > 0 ? Math.min(100, Math.round((doc.scrollTop / max) * 100)) : 0,
    );
  }, []);

  useEffect(() => {
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);

    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [read, pathname]);

  const scrollToPointer = useCallback((clientY: number) => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const doc = document.documentElement;

    window.scrollTo({
      top: ratio * (doc.scrollHeight - doc.clientHeight),
      behavior: "auto",
    });
    read();
  }, [read]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    scrollToPointer(event.clientY);

    const move = (moveEvent: PointerEvent) =>
      scrollToPointer(moveEvent.clientY);
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
  };

  return (
    <div className="scroll-rail" aria-hidden="true">
      <div
        className="scroll-rail-track"
        ref={trackRef}
        onPointerDown={handlePointerDown}
      >
        <span className="scroll-rail-fill" style={{ height: `${percent}%` }} />
        <span className="scroll-rail-head" style={{ top: `${percent}%` }}>
          <span className="scroll-rail-label">{percent}%</span>
        </span>
      </div>
    </div>
  );
}
