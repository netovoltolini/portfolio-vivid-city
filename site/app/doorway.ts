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
      event.altKey ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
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
    for (const [offset, scale, pan, open, depth] of [
      [0, 1, 0, 0, 0.32],
      [0.23, 1.32, 0.11, 0, 0.35],
      [0.45, 2.3, 0.48, 0.64, 0.52],
      [0.63, 3.5, 0.85, 1, 0.8],
      [0.79, fill * 0.76, 1, 1, 1.12],
      [0.9, fill, 1, 1, 1.42],
      [1, fill, 1, 1, 1],
    ]) {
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
        offset === 1 ? 0 : cx + frame.left - stage.left - stage.width / 2;
      const dy =
        offset === 1 ? 0 : cy + frame.top - stage.top - stage.height / 2;
      background.push({
        offset,
        transform: `translate(${dx}px,${dy}px) scale(${depth})`,
      });
    }
    const duration = 1420;
    const timing: KeyframeAnimationOptions = {
      duration,
      easing: "cubic-bezier(.36,0,.39,1)",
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
    window.addEventListener("resize", finish);
    return () => {
      cancelAnimationFrame(frameId);
      timeline.forEach((a) => a.cancel());
      window.removeEventListener("keydown", stop);
      window.removeEventListener("resize", finish);
    };
  }, [approaching]);
  return { approaching, enter, setEntry };
}
