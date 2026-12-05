import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactElement,
} from 'react';

interface LineWavesProps {
  color?: string;
  highlightColor?: string;
  lineCount?: number;
  lineWidth?: number;
  opacity?: number;
  baseIntensity?: number;
  shimmerIntensity?: number;
  lineIntensityVariation?: number;
  waveAmplitudeVariation?: number;
  edgeFade?: number;
  speed?: number;
  intro?: boolean;
  isIntroActive?: boolean;
  isActive?: boolean;
  onReady?: (isReady: boolean) => void;
  className?: string;
  style?: CSSProperties;
}

const MAX_PIXEL_RATIO = 1.5;
const OVERFLOW_LINES = 8;
const FRAME_INTERVAL = 1000 / 30;

const hexToRgb = (color: string): string => {
  const value: string = color.replace('#', '');
  const normalized: string =
    value.length === 3
      ? value
          .split('')
          .map((character: string): string => character + character)
          .join('')
      : value;

  const red: number = Number.parseInt(normalized.slice(0, 2), 16);
  const green: number = Number.parseInt(normalized.slice(2, 4), 16);
  const blue: number = Number.parseInt(normalized.slice(4, 6), 16);

  return `${red} ${green} ${blue}`;
};

export const LineWaves = ({
  color = '#38bdf8',
  highlightColor = '#a5f3fc',
  lineCount = 54,
  lineWidth = 1,
  opacity = 1,
  baseIntensity = 0.34,
  shimmerIntensity = 1,
  lineIntensityVariation = 0,
  waveAmplitudeVariation = 0,
  edgeFade = 0,
  speed = 0.22,
  intro = false,
  isIntroActive = true,
  isActive = true,
  onReady,
  className,
  style,
}: LineWavesProps): ReactElement => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect((): (() => void) | undefined => {
    if (!isActive) {
      return undefined;
    }
    const canvas: HTMLCanvasElement | null = canvasRef.current;
    const container: HTMLElement | null = canvas?.parentElement ?? null;

    if (!canvas || !container) {
      return undefined;
    }

    const context: CanvasRenderingContext2D | null = canvas.getContext('2d', {
      desynchronized: true,
    });

    if (!context) {
      return undefined;
    }

    const baseRgb = hexToRgb(color);
    const highlightRgb = hexToRgb(highlightColor);

    const prefersReducedMotion: boolean = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let width: number = 0;
    let height: number = 0;
    let frame: number = 0;
    let startedAt: number | undefined;
    const introStartedAt: number = performance.now();
    let isVisible: boolean = false;
    let isDocumentVisible: boolean = !document.hidden;
    let lastDrawAt: number | undefined;
    let hasCanvasSize: boolean = false;
    let needsDraw: boolean = true;
    let sharedWave: Float64Array = new Float64Array();
    let xPositions: Float64Array = new Float64Array();
    let horizontalPositions: Float64Array = new Float64Array();
    let waveSinA: Float64Array = new Float64Array();
    let waveCosA: Float64Array = new Float64Array();
    let waveSinB: Float64Array = new Float64Array();
    let waveCosB: Float64Array = new Float64Array();

    const resize = (): boolean => {
      const bounds: DOMRect = container.getBoundingClientRect();
      const pixelRatio: number = Math.min(
        window.devicePixelRatio || 1,
        MAX_PIXEL_RATIO,
      );

      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);

      const canvasWidth: number = Math.round(width * pixelRatio);
      const canvasHeight: number = Math.round(height * pixelRatio);
      if (
        hasCanvasSize &&
        canvas.width === canvasWidth &&
        canvas.height === canvasHeight
      ) {
        return false;
      }

      const pointCount: number = Math.floor((width + 80) / 5) + 1;
      sharedWave = new Float64Array(pointCount);
      xPositions = new Float64Array(pointCount);
      horizontalPositions = new Float64Array(pointCount);
      waveSinA = new Float64Array(pointCount);
      waveCosA = new Float64Array(pointCount);
      waveSinB = new Float64Array(pointCount);
      waveCosB = new Float64Array(pointCount);

      for (let point = 0; point < pointCount; point += 1) {
        const x: number = point * 5 - 40;
        const horizontal: number = x / width;
        xPositions[point] = x;
        horizontalPositions[point] = horizontal;
        waveSinA[point] = Math.sin(horizontal * 8.4);
        waveCosA[point] = Math.cos(horizontal * 8.4);
        waveSinB[point] = Math.sin(horizontal * 17);
        waveCosB[point] = Math.cos(horizontal * 17);
      }

      canvas.width = canvasWidth;
      canvas.height = canvasHeight;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      hasCanvasSize = true;
      needsDraw = true;
      return true;
    };

    const draw = (time: number): void => {
      if (!width || !height) {
        return;
      }

      const elapsed: number = prefersReducedMotion
        ? 0
        : ((time - (startedAt ?? time)) / 1000) * speed;

      const introOpacity: number =
        !intro || prefersReducedMotion
          ? 1
          : isIntroActive
            ? Math.min(1, Math.max(0, (time - introStartedAt) / 900))
            : 0;

      const spacing: number = height / (lineCount - 1);
      const shimmerCenter: number = Math.sin(elapsed * 0.55) * 0.16;
      for (let point = 0; point < sharedWave.length; point += 1) {
        const horizontal: number = horizontalPositions[point]!;
        sharedWave[point] = Math.sin(horizontal * 3.2 + elapsed * 0.7) * 13;
      }

      context.clearRect(0, 0, width, height);
      context.lineWidth = lineWidth;
      context.lineCap = 'round';

      for (
        let index = -OVERFLOW_LINES;
        index < lineCount + OVERFLOW_LINES;
        index += 1
      ) {
        const progress: number = index / (lineCount - 1);
        const center: number = (progress - 0.5) * 2;
        const shimmer: number = Math.exp(
          -Math.pow(center - shimmerCenter, 2) * 11,
        );

        const shimmerOpacity: number = shimmer * shimmerIntensity;
        const lineIntensity: number =
          1 -
          Math.min(Math.max(lineIntensityVariation, 0), 1) *
            ((Math.sin(index * 2.17) + 1) / 2);

        const waveAmplitude: number =
          1 +
          Math.min(Math.max(waveAmplitudeVariation, 0), 1) *
            Math.sin(index * 1.31);

        const intensity: number =
          (baseIntensity + shimmerOpacity * (1 - baseIntensity)) *
          lineIntensity *
          opacity *
          introOpacity;

        const phaseA: number = elapsed * 2.2 + index * 0.23;
        const sinPhaseA: number = Math.sin(phaseA);
        const cosPhaseA: number = Math.cos(phaseA);
        const phaseB: number = -elapsed * 1.5 + index * 0.1;
        const sinPhaseB: number = Math.sin(phaseB);
        const cosPhaseB: number = Math.cos(phaseB);

        context.beginPath();
        const strokeRgb = shimmerOpacity > 0.38 ? highlightRgb : baseRgb;
        context.strokeStyle = `rgb(${strokeRgb} / ${intensity})`;

        for (let point = 0; point < sharedWave.length; point += 1) {
          const x: number = xPositions[point]!;
          const horizontal: number = horizontalPositions[point]!;
          const wave: number =
            (waveSinA[point]! * cosPhaseA + waveCosA[point]! * sinPhaseA) *
              18 *
              waveAmplitude +
            (waveSinB[point]! * cosPhaseB + waveCosB[point]! * sinPhaseB) *
              6 *
              waveAmplitude +
            sharedWave[point]!;

          const y: number =
            index * spacing + wave + (horizontal - 0.5) * height * -0.16;

          if (x === -40) {
            context.moveTo(x, y);
          } else {
            context.lineTo(x, y);
          }
        }

        context.stroke();
      }

      if (edgeFade > 0) {
        const fadeSize: number = Math.min(Math.max(edgeFade, 0), 0.5);
        const edgeGradient: CanvasGradient = context.createLinearGradient(
          0,
          0,
          width,
          0,
        );

        edgeGradient.addColorStop(0, 'rgb(0 0 0 / 0)');
        edgeGradient.addColorStop(fadeSize * 0.4, 'rgb(0 0 0 / 0.12)');
        edgeGradient.addColorStop(fadeSize * 0.75, 'rgb(0 0 0 / 0.7)');
        edgeGradient.addColorStop(fadeSize, 'rgb(0 0 0 / 1)');
        edgeGradient.addColorStop(1 - fadeSize, 'rgb(0 0 0 / 1)');
        edgeGradient.addColorStop(1 - fadeSize * 0.75, 'rgb(0 0 0 / 0.7)');
        edgeGradient.addColorStop(1 - fadeSize * 0.4, 'rgb(0 0 0 / 0.12)');
        edgeGradient.addColorStop(1, 'rgb(0 0 0 / 0)');

        context.save();
        context.globalCompositeOperation = 'destination-in';
        context.fillStyle = edgeGradient;
        context.fillRect(0, 0, width, height);
        context.restore();
      }
    };

    const canAnimate = (): boolean =>
      isVisible && isDocumentVisible && !prefersReducedMotion && speed > 0;

    const animate = (time: number): void => {
      startedAt ??= time;
      if (lastDrawAt === undefined || time - lastDrawAt >= FRAME_INTERVAL) {
        draw(time);
        lastDrawAt = time;
      }

      if (canAnimate()) {
        frame = window.requestAnimationFrame(animate);
      }
    };

    const restart = (): void => {
      window.cancelAnimationFrame(frame);
      if (needsDraw || (!prefersReducedMotion && speed > 0)) {
        lastDrawAt = performance.now();
        draw(lastDrawAt);
        needsDraw = false;
      }

      onReady?.(true);

      if (canAnimate()) {
        frame = window.requestAnimationFrame(animate);
      }
    };

    const onVisibilityChange = (): void => {
      isDocumentVisible = !document.hidden;
      if (isDocumentVisible && isVisible) {
        restart();
      } else {
        window.cancelAnimationFrame(frame);
      }
    };

    const resizeObserver: ResizeObserver = new ResizeObserver((): void => {
      if (resize() && isVisible && isDocumentVisible) {
        restart();
      }
    });

    const visibilityObserver: IntersectionObserver = new IntersectionObserver(
      ([entry]: IntersectionObserverEntry[]): void => {
        isVisible = entry?.isIntersecting ?? false;

        if (isVisible && isDocumentVisible) {
          restart();
        } else {
          window.cancelAnimationFrame(frame);
        }
      },
    );

    resizeObserver.observe(container);
    visibilityObserver.observe(container);
    document.addEventListener('visibilitychange', onVisibilityChange);
    resize();

    return (): void => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [
    baseIntensity,
    color,
    edgeFade,
    highlightColor,
    intro,
    isActive,
    isIntroActive,
    lineCount,
    lineIntensityVariation,
    lineWidth,
    opacity,
    onReady,
    shimmerIntensity,
    speed,
    waveAmplitudeVariation,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={style}
    />
  );
};
