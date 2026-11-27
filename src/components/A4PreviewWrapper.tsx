import { ReactNode, useEffect, useRef, useState } from 'react';
import { PreviewMode } from '../types';

interface A4PreviewWrapperProps {
  mode: PreviewMode;
  forceMobileWidth?: boolean;
  children: ReactNode;
}

const A4_DESIGN_WIDTH = 800;

/**
 * Wraps the preview sheet:
 * - In 'auto-fit' mode, proportionally scales the 800px A4 layout whenever the
 *   available container width is narrower than 800px (e.g., on mobile), while
 *   keeping print output at native unscaled A4 dimensions.
 * - In 'responsive' mode, lets the child layout flow natively at 100% width.
 */
export function A4PreviewWrapper({
  mode,
  forceMobileWidth = false,
  children,
}: A4PreviewWrapperProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(A4_DESIGN_WIDTH);
  const [sheetHeight, setSheetHeight] = useState<number>(1040);

  useEffect(() => {
    const outerEl = outerRef.current;
    if (!outerEl) return;

    const updateWidth = () => {
      setContainerWidth(outerEl.clientWidth || A4_DESIGN_WIDTH);
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(outerEl);
    return () => observer.disconnect();
  }, [mode, forceMobileWidth]);

  useEffect(() => {
    const sheetEl = sheetRef.current;
    if (!sheetEl) return;

    const updateHeight = () => {
      setSheetHeight(sheetEl.offsetHeight || 1040);
    };
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(sheetEl);
    return () => observer.disconnect();
  }, [mode, forceMobileWidth, children]);

  const shouldScale = mode === 'auto-fit' && containerWidth < A4_DESIGN_WIDTH;
  const scale = shouldScale ? containerWidth / A4_DESIGN_WIDTH : 1;

  return (
    <div
      className={
        forceMobileWidth
          ? 'lg:col-span-8 flex justify-center print:block print:w-full print:col-span-12'
          : 'lg:col-span-8 print:block print:w-full print:col-span-12'
      }
    >
      <div
        ref={outerRef}
        className={
          forceMobileWidth
            ? 'w-full max-w-[390px] mx-auto border-[6px] border-gray-800 rounded-[28px] p-2 bg-gray-900 shadow-2xl print:max-w-none print:border-0 print:rounded-none print:p-0 print:bg-white print:shadow-none'
            : 'w-full'
        }
      >
        <div
          className={
            forceMobileWidth
              ? 'w-full rounded-[20px] overflow-hidden bg-gray-100 print:rounded-none print:overflow-visible print:bg-white'
              : 'w-full'
          }
          style={
            shouldScale
              ? {
                  height: `${Math.ceil(sheetHeight * scale)}px`,
                  overflow: 'hidden',
                }
              : undefined
          }
        >
          <div
            ref={sheetRef}
            className="origin-top-left print:!transform-none print:!w-full"
            style={
              shouldScale
                ? {
                    width: `${A4_DESIGN_WIDTH}px`,
                    transform: `scale(${scale})`,
                  }
                : undefined
            }
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
