"use client"
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";
import { ReactNode } from "react";

interface FadeInProps {
  children: ReactNode
}

export function FadeIn({ children }: FadeInProps) {
  const ref = useScrollAnimation<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className="opacity-0 touch-pan-y [&.animate-in]:animate-fade-in-up"
    >
      {children}
    </div>
  )
}

interface StaggerContainerProps {
  children: ReactNode
  className?: string
}

export function StaggerContainer({ children, className = "" }: StaggerContainerProps) {
  const ref = useScrollAnimation<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={`
        [&>*]:opacity-0 [&>*]:translate-y-[30px] [&>*]:touch-pan-y
        [&.animate-in>*]:animate-stagger-item
        [&.animate-in>*:nth-child(1)]:[animation-delay:0.05s]
        [&.animate-in>*:nth-child(2)]:[animation-delay:0.1s]
        [&.animate-in>*:nth-child(3)]:[animation-delay:0.15s]
        [&.animate-in>*:nth-child(4)]:[animation-delay:0.2s]
        [&.animate-in>*:nth-child(5)]:[animation-delay:0.25s]
        [&.animate-in>*:nth-child(6)]:[animation-delay:0.3s]
        [&.animate-in>*:nth-child(7)]:[animation-delay:0.35s]
        [&.animate-in>*:nth-child(8)]:[animation-delay:0.4s]
        [&.animate-in>*:nth-child(9)]:[animation-delay:0.45s]
        [&.animate-in>*:nth-child(10)]:[animation-delay:0.5s]
        [&.animate-in>*:nth-child(11)]:[animation-delay:0.55s]
        [&.animate-in>*:nth-child(12)]:[animation-delay:0.6s]
        [&.animate-in>*:nth-child(13)]:[animation-delay:0.65s]
        [&.animate-in>*:nth-child(14)]:[animation-delay:0.7s]
        [&.animate-in>*:nth-child(15)]:[animation-delay:0.75s]
        [&.animate-in>*:nth-child(16)]:[animation-delay:0.8s]
        [&.animate-in>*:nth-child(17)]:[animation-delay:0.85s]
        [&.animate-in>*:nth-child(18)]:[animation-delay:0.9s]
        [&.animate-in>*:nth-child(19)]:[animation-delay:0.95s]
        [&.animate-in>*:nth-child(20)]:[animation-delay:1s]
        [&.animate-in>*:nth-child(21)]:[animation-delay:1.05s]
        [&.animate-in>*:nth-child(22)]:[animation-delay:1.1s]
        ${className}
      `}
    >
      {children}
    </div>
  )
}

interface StaggerItemProps {
  children: ReactNode
  className?: string
}

export function StaggerItem({ children }: StaggerItemProps) {
  return <>{children}</>
}

export function ScaleIn({ children }: FadeInProps) {
  const ref = useScrollAnimation<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className="opacity-0 touch-pan-y [&.animate-in]:animate-scale-in"
    >
      {children}
    </div>
  )
}