"use client";

import { useEffect, useRef } from "react";
import { geoGraticule, geoOrthographic, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";

export default function HorizonGlobe() {
  const frame = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const outline = useRef<SVGPathElement>(null);
  const grid = useRef<SVGPathElement>(null);
  const land = useRef<SVGPathElement>(null);

  useEffect(() => {
    const container = frame.current;
    const graphic = svg.current;
    const outlinePath = outline.current;
    const gridPath = grid.current;
    const landPath = land.current;
    if (!container || !graphic || !outlinePath || !gridPath || !landPath) return;

    const projection = geoOrthographic().rotate([0, -35]).precision(0.5);
    const drawPath = geoPath(projection);
    const graticule = geoGraticule()();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let countries: GeoPermissibleObjects | undefined;
    let visible = false;
    let disposed = false;
    let animation = 0;
    let angle = 0;
    let lastFrame = 0;

    function draw() {
      gridPath!.setAttribute("d", drawPath(graticule) ?? "");
      if (countries) landPath!.setAttribute("d", drawPath(countries) ?? "");
    }

    function tick(time: number) {
      if (time - lastFrame >= 30) {
        angle = (angle + .0036 * (lastFrame ? Math.min(time - lastFrame, 60) : 0)) % 360;
        lastFrame = time;
        projection.rotate([angle, -35]);
        draw();
      }
      animation = requestAnimationFrame(tick);
    }

    function updateAnimation() {
      cancelAnimationFrame(animation);
      lastFrame = 0;
      if (visible && !document.hidden && !reducedMotion.matches) animation = requestAnimationFrame(tick);
    }

    function resize() {
      const { clientWidth: width, clientHeight: height } = container!;
      if (!width || !height) return;
      const radius = Math.min(width * .45, 340);
      graphic!.setAttribute("viewBox", `0 0 ${width} ${height}`);
      projection.scale(radius).translate([width / 2, radius + 15]);
      outlinePath!.setAttribute("d", drawPath({ type: "Sphere" }) ?? "");
      draw();
    }

    const size = new ResizeObserver(resize);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateAnimation();
    });
    size.observe(container);
    visibility.observe(container);
    document.addEventListener("visibilitychange", updateAnimation);
    reducedMotion.addEventListener("change", updateAnimation);
    resize();

    void import("world-atlas/countries-110m.json").then(({ default: data }) => {
      if (disposed) return;
      const world = data as unknown as Topology<{ countries: GeometryCollection }>;
      countries = feature(world, world.objects.countries);
      draw();
    }).catch(() => {
      // Leave the outlined globe and grid visible if the map module fails to load.
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(animation);
      size.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", updateAnimation);
      reducedMotion.removeEventListener("change", updateAnimation);
    };
  }, []);

  return (
    <div ref={frame} aria-hidden="true" className="mx-auto h-[160px] w-full max-w-4xl overflow-hidden opacity-40 md:h-[220px]">
      <svg ref={svg} className="block h-full w-full" fill="none">
        <path ref={outline} stroke="white" strokeOpacity={.04} />
        <path ref={grid} stroke="white" strokeOpacity={.02} strokeWidth={.5} />
        <path ref={land} stroke="white" strokeOpacity={.12} strokeWidth={.7} />
      </svg>
    </div>
  );
}
