"use client"

import { BlurFade } from "@/components/ui/blur-fade"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import type { ContactButton } from "@/data/profile"

interface ContactButtonsProps {
  buttons: ContactButton[]
}

export function ContactButtons({ buttons }: ContactButtonsProps) {
  return (
    <div className="flex flex-col gap-3 w-full">
      {buttons.map((button, index) => (
        <BlurFade key={button.label} delay={0.6 + index * 0.1} inView>
          <a href={button.url} className="block w-full">
            <ShimmerButton
              className="w-full py-4 text-base font-medium"
              shimmerColor="#6366f1"
              background="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
              borderRadius="12px"
            >
              <span className="flex items-center justify-center gap-2">
                <button.icon className="w-5 h-5" />
                {button.label}
              </span>
            </ShimmerButton>
          </a>
        </BlurFade>
      ))}
    </div>
  )
}
