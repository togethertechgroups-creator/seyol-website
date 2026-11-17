'use client';

import React, { useState, useEffect, useRef } from 'react';
import './FlowingHeroThreads.css';

export interface FlowingHeroThreadsProps {
  activeSlideIndex?: number;
  className?: string;
}

interface ThreadConfig {
  id: string;
  name: string;
  label: string;
  color: string;
  path: string;
  restingRatio: number; // Percentage along path for resting endpoint (~420px x-coord)
  badgeWidth: number;
}

// 4 organic flowing threads positioned BELOW the CTA buttons (Y range: 535 - 635):
// Slide 0: Certified Doulas (Teal)
// Slide 1: Licensed Employment Agency (Gold)
// Slide 2: Registered Company (Purple)
// Slide 3: Years of Hands-On Care Experience (Coral)
const THREADS: ThreadConfig[] = [
  {
    id: 'thread-doulas',
    name: 'Teal',
    label: 'Certified Doulas',
    color: '#2dd4bf', // Crisp Teal
    path: 'M 0 535 C 160 585, 320 495, 480 540 C 640 585, 800 485, 960 530 C 1000 540, 1030 535, 1060 525',
    restingRatio: 0.38,
    badgeWidth: 152,
  },
  {
    id: 'thread-agency',
    name: 'Gold',
    label: 'Licensed Employment Agency',
    color: '#facc15', // Vibrant Gold
    path: 'M 0 560 C 170 505, 340 615, 510 560 C 670 500, 830 605, 990 550 C 1025 540, 1055 550, 1080 560',
    restingRatio: 0.39,
    badgeWidth: 226,
  },
  {
    id: 'thread-company',
    name: 'Purple',
    label: 'Registered Company',
    color: '#c084fc', // Lilac / Purple
    path: 'M 0 585 C 160 640, 330 540, 490 585 C 650 640, 810 525, 970 580 C 1010 595, 1045 585, 1075 575',
    restingRatio: 0.38,
    badgeWidth: 168,
  },
  {
    id: 'thread-experience',
    name: 'Coral',
    label: 'Years of Hands-On Care Experience',
    color: '#fb7185', // Warm Coral / Rose
    path: 'M 0 610 C 150 555, 310 650, 470 600 C 620 545, 790 650, 960 600 C 1000 585, 1035 600, 1065 610',
    restingRatio: 0.39,
    badgeWidth: 278,
  },
];

export const FlowingHeroThreads: React.FC<FlowingHeroThreadsProps> = ({
  activeSlideIndex = 0,
  className = '',
}) => {
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const [mounted, setMounted] = useState(false);

  // Animation state for active thread
  // progress: 0 = resting length, 1 = fully extended length
  const [activeProgress, setActiveProgress] = useState(0);
  const [activeDot, setActiveDot] = useState<{ x: number; y: number }>({ x: 420, y: 540 });
  const [badgeOpacity, setBadgeOpacity] = useState(0);

  // Resting endpoints for all 4 threads
  const [restingPoints, setRestingPoints] = useState<{ x: number; y: number }[]>([]);
  const [pathLengths, setPathLengths] = useState<number[]>([]);

  const activeIdx = activeSlideIndex % THREADS.length;
  const activeThread = THREADS[activeIdx];

  // Measure path lengths and calculate initial resting points
  useEffect(() => {
    setMounted(true);
    const lengths: number[] = [];
    const rPoints: { x: number; y: number }[] = [];

    pathRefs.current.forEach((pathEl, idx) => {
      if (pathEl) {
        const total = pathEl.getTotalLength();
        lengths[idx] = total;
        const restLen = total * THREADS[idx].restingRatio;
        const pt = pathEl.getPointAtLength(restLen);
        rPoints[idx] = { x: pt.x, y: pt.y };
      }
    });

    setPathLengths(lengths);
    setRestingPoints(rPoints);
  }, []);

  // Maven Clinic Lifecycle per 6000ms Slide:
  // 0ms - 1300ms: Smoothly extend forward from resting (progress 0 -> 1)
  // 1300ms - 4500ms: Hold extended (progress = 1)
  // 4500ms - 5800ms: Retract backward from right to left (progress 1 -> 0)
  // 5800ms - 6000ms: Resting at resting length (progress = 0)
  useEffect(() => {
    if (!mounted || pathLengths.length === 0) return;

    let animationFrameId: number;
    const startTime = performance.now();
    const EXTEND_DURATION = 1300;
    const HOLD_START = 1300;
    const RETRACT_START = 4400;
    const RETRACT_DURATION = 1400;

    const pathEl = pathRefs.current[activeIdx];
    const totalLen = pathLengths[activeIdx] || 1100;
    const restLen = totalLen * THREADS[activeIdx].restingRatio;
    const activeSpan = totalLen - restLen;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;

      let currentProg = 0;
      let opacity = 0;

      if (elapsed < EXTEND_DURATION) {
        // 1. Extending forward (easeOutCubic)
        const t = Math.min(1, elapsed / EXTEND_DURATION);
        currentProg = 1 - Math.pow(1 - t, 3);
        opacity = Math.max(0, Math.min(1, (t - 0.2) / 0.5));
      } else if (elapsed < RETRACT_START) {
        // 2. Holding extended
        currentProg = 1;
        opacity = 1;
      } else if (elapsed < RETRACT_START + RETRACT_DURATION) {
        // 3. Retracting backward from right to left (easeInOutQuad)
        // No line opacity fading: the line stays 100% solid and physically shortens!
        const t = Math.min(1, (elapsed - RETRACT_START) / RETRACT_DURATION);
        const easedRetract = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        currentProg = 1 - easedRetract;
        // Badge scales and fades as it reaches resting position
        opacity = Math.max(0, Math.min(1, (1 - t) * 1.6));
      } else {
        // 4. Fully retracted back to resting position
        currentProg = 0;
        opacity = 0;
      }

      setActiveProgress(currentProg);
      setBadgeOpacity(opacity);

      // Compute exact real-time point along the curve for dot and badge
      if (pathEl) {
        const curDist = restLen + currentProg * activeSpan;
        const pt = pathEl.getPointAtLength(curDist);
        setActiveDot({ x: pt.x, y: pt.y });
      }

      if (elapsed < RETRACT_START + RETRACT_DURATION + 200) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeIdx, mounted, pathLengths]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 z-[2] overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 1440 680"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        {THREADS.map((thread, idx) => {
          const isActive = activeIdx === idx;
          const totalLen = pathLengths[idx] || 1100;
          const restLen = totalLen * thread.restingRatio;
          const curDist = isActive
            ? restLen + activeProgress * (totalLen - restLen)
            : restLen;

          // Resting dot coordinates
          const rPt = restingPoints[idx] || { x: 420, y: 540 };

          return (
            <g key={thread.id} className="maven-thread-group">
              {/* Invisible full path used for DOM measurement */}
              <path
                ref={(el) => {
                  pathRefs.current[idx] = el;
                }}
                d={thread.path}
                stroke="transparent"
                strokeWidth={0}
                fill="none"
              />

              {/* Drawn Path:
                  - Inactive threads remain static at resting length (opacity 0.45)
                  - Active thread extends forward then physically retracts backward (opacity 0.95, no fade-out!)
              */}
              <path
                d={thread.path}
                stroke={thread.color}
                strokeWidth={isActive ? 1.6 : 1.2}
                strokeLinecap="round"
                strokeDasharray={`${totalLen} ${totalLen}`}
                strokeDashoffset={totalLen - curDist}
                strokeOpacity={isActive ? 0.95 : 0.45}
                className={isActive ? 'maven-thread-active' : 'maven-thread-resting'}
              />

              {/* Resting dot for non-active threads */}
              {!isActive && mounted && (
                <circle
                  cx={rPt.x}
                  cy={rPt.y}
                  r="2.5"
                  fill={thread.color}
                  opacity={0.8}
                />
              )}
            </g>
          );
        })}

        {/* Active Tip Dot:
            Physically glides forward along the curve when extending,
            and glides BACKWARD along the curve when retracting!
        */}
        {mounted && (
          <circle
            cx={activeDot.x}
            cy={activeDot.y}
            r="3.5"
            fill={activeThread.color}
            className="maven-active-tip-dot"
          />
        )}

        {/* Retractable Pill Label Badge:
            Rides with the tip of the thread in exact SVG coordinates,
            moving backward with the thread as it retracts!
        */}
        {mounted && (
          <g
            transform={`translate(${activeDot.x + 10}, ${activeDot.y - 13})`}
            opacity={badgeOpacity}
            style={{
              transition: 'opacity 0.1s linear',
            }}
          >
            {/* Frosted Glass Pill Background */}
            <rect
              x="0"
              y="0"
              width={activeThread.badgeWidth}
              height="26"
              rx="13"
              fill="rgba(30, 5, 13, 0.65)"
              stroke="rgba(255, 255, 255, 0.4)"
              strokeWidth="1.2"
            />
            {/* Pill Label Text */}
            <text
              x={activeThread.badgeWidth / 2}
              y="17"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontWeight="800"
              letterSpacing="0.06em"
              fontFamily="'Garet', var(--font-garet), sans-serif"
            >
              {activeThread.label.toUpperCase()}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

export default FlowingHeroThreads;
