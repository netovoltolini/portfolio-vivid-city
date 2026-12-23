import { useLayoutEffect, useState, type MouseEvent } from "react";

const entrances = { smarapd: "garage", aprende: "lab" } as const;
type Hub = keyof typeof entrances;
type Entry = {
  hub: Hub;
  room: (typeof entrances)[Hub];
  target: HTMLAnchorElement;
};

export function useDoorway() {
  const [approaching, setEntry] = useState<Entry>();
  function enter(event: MouseEvent<HTMLAnchorElement>, hub: Hub) {
    if (
      event.button ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    if (!approaching)
      setEntry({ hub, room: entrances[hub], target: event.currentTarget });
  }

  useLayoutEffect(() => {
    if (!approaching) return;
    const { hub, target } = approaching;
    const scene = target.closest(".scene")!;
    const street = scene.querySelector(".skyline")!;
    const interior = document.querySelector(".interior[data-entering]")!;
    const hall = interior.querySelector(".hall")!;
    const door = street
      .querySelector('[data-door="' + hub + '"]')!
      .getBoundingClientRect();
    const frame = street.getBoundingClientRect();
    const room = interior.getBoundingClientRect();
    const stage = hall.getBoundingClientRect();
    const w = frame.width,
      h = frame.height;
    const x = door.left + door.width / 2 - frame.left;
    const y = door.top + door.height / 2 - frame.top;
    const fill = 1.04 * Math.max(w / door.width, h / door.height);
    const exterior: Keyframe[] = [],
      aperture: Keyframe[] = [],
      background: Keyframe[] = [];
    // Project the measured door and the hall together. The hall advances more
    // slowly than the jambs, so the walls pass the viewer on either side.
    const garage = hub === "smarapd";
    // Zoom logarithmically so the smaller library entrance doesn't produce
    // a sudden burst of speed near the threshold.
    const ramp = (v: number) => {
      const t = Math.min(1, Math.max(0, v));
      return t * t * (3 - 2 * t);
    };
    for (let i = 0; i <= 72; i++) {
      const offset = i / 72;
      const advance = ramp(offset / 0.9);
      const scale = Math.pow(fill, advance * (0.58 + 0.42 * advance));
      const pan = ramp(offset / 0.77);
      const open = ramp((offset - 0.18) / 0.29);
      const settle = ramp((offset - 0.81) / 0.19);
      const depth = 0.32 + 0.98 * ramp((offset - 0.18) / 0.71) - 0.3 * settle;
      const cx = Math.max(
        w - (w - x) * scale,
        Math.min(x * scale, x + (w / 2 - x) * pan),
      );
      const cy = Math.max(
        h - (h - y) * scale,
        Math.min(y * scale, y + (h / 2 - y) * pan),
      );
      const width = door.width * scale * (garage ? 1 : open);
      const height = door.height * scale * (garage ? open : 1);
      const top = cy - height / 2 + frame.top - room.top;
      const left = cx - width / 2 + frame.left - room.left;
      exterior.push({
        offset,
        transform: `translate(${cx - x * scale}px,${cy - y * scale}px) scale(${scale})`,
      });
      aperture.push({
        offset,
        clipPath:
          offset === 1
            ? "inset(0px 0px 0px 0px)"
            : `inset(${top}px ${room.width - left - width}px ${room.height - top - height}px ${left}px)`,
      });
      const dx =
        (1 - settle) * (cx + frame.left - stage.left - stage.width / 2);
      const dy = (1 - settle) * (cy + frame.top - stage.top - stage.height / 2);
      background.push({
        offset,
        transform: `translate(${dx}px,${dy}px) scale(${depth})`,
      });
    }
    const duration = 1650;
    const timing: KeyframeAnimationOptions = {
      duration,
      easing: "linear",
      fill: "both",
    };
    const zoom = street.animate(exterior, timing);
    const through = interior.animate(aperture, timing);
    const push = hall.animate(background, timing);
    const from = location.hash;
    function finish() {
      if (target.isConnected && location.hash === from)
        location.hash = target.hash;
    }
    function stop(e: KeyboardEvent) {
      if (e.key === "Escape") setEntry(undefined);
    }
    // Hold the camera and set pieces on the same playhead. Expensive first
    // paints must not skip the doorway on slower devices.
    const props = scene.querySelectorAll(
      garage ? ".garageArt .truckArt, .loadingBay" : ".libraryArt .door",
    );
    const controls = interior.querySelectorAll(
      ".floorNav, footer, .station span",
    );
    const timeline = [
      zoom,
      through,
      push,
      ...Array.from(props).flatMap((el) =>
        el.getAnimations().filter((a) => a instanceof CSSTransition),
      ),
      ...Array.from(controls).flatMap((el) =>
        el
          .getAnimations()
          .filter(
            (a) =>
              a instanceof CSSAnimation && a.animationName === "revealControls",
          ),
      ),
    ];
    for (const animation of timeline) {
      animation.pause();
      animation.currentTime = 0;
    }
    let time = 0,
      last = performance.now();
    function advance(now: number) {
      time = Math.min(duration, time + Math.max(0, Math.min(now - last, 45)));
      last = now;
      for (const animation of timeline) animation.currentTime = time;
      if (time < duration) frameId = requestAnimationFrame(advance);
      else finish();
    }
    let frameId = requestAnimationFrame(advance);
    window.addEventListener("keydown", stop);

    return () => {
      cancelAnimationFrame(frameId);
      timeline.forEach((a) => a.cancel());
      window.removeEventListener("keydown", stop);
    };
  }, [approaching]);
  return { approaching, enter, setEntry };
}
