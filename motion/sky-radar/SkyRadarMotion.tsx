/*! Radar · Motion version · Motionmart · Sky pack · © 2026 Motionmart. MIT License. */
'use client';
// npm i motion  ·  motion.dev, React 18+
import { forwardRef, type ComponentProps, type ComponentRef } from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import SkyRadar from './SkyRadar';

type MotionProps = Pick<
  HTMLMotionProps<'div'>,
  'initial' | 'animate' | 'exit' | 'whileInView' | 'whileHover' | 'whileTap' | 'viewport' | 'transition' | 'variants' | 'custom' | 'layout' | 'layoutId' | 'onAnimationStart' | 'onAnimationComplete'
>;

export type SkyRadarMotionProps = ComponentProps<typeof SkyRadar> & MotionProps & { /** Class for the motion.div around it. */ motionClassName?: string };

/**
 * SkyRadar inside a motion.div: animate it in, out (inside AnimatePresence) and on scroll with Motion props.
 * The motion inside SkyRadar still runs on its own engine; the ref gives you its API.
 * Wrap your app in <MotionConfig reducedMotion="user"> so Motion respects reduced motion as well.
 *
 *   <SkyRadarMotion
 *     initial={{ opacity: 0, y: 32 }}
 *     whileInView={{ opacity: 1, y: 0 }}
 *     viewport={{ once: true, amount: 0.3 }}
 *     transition={{ type: 'spring', bounce: 0, duration: 0.7 }}
 *   />
 */
export const SkyRadarMotion = forwardRef<ComponentRef<typeof SkyRadar>, SkyRadarMotionProps>(function SkyRadarMotion(
  { initial, animate, exit, whileInView, whileHover, whileTap, viewport, transition, variants, custom, layout, layoutId, onAnimationStart, onAnimationComplete, motionClassName, ...props },
  ref,
) {
  return (
    <motion.div
      className={motionClassName}
      initial={initial}
      animate={animate}
      exit={exit}
      whileInView={whileInView}
      whileHover={whileHover}
      whileTap={whileTap}
      viewport={viewport}
      transition={transition}
      variants={variants}
      custom={custom}
      layout={layout}
      layoutId={layoutId}
      onAnimationStart={onAnimationStart}
      onAnimationComplete={onAnimationComplete}
    >
      <SkyRadar ref={ref} {...props} />
    </motion.div>
  );
});

export default SkyRadarMotion;
