"use client"

import { Dock, DockIcon } from "@/components/ui/dock"
import { BlurFade } from "@/components/ui/blur-fade"
import type { SocialLink } from "@/data/profile"

interface SocialLinksProps {
  links: SocialLink[]
}

export function SocialLinks({ links }: SocialLinksProps) {
  return (
    <BlurFade delay={0.5} inView>
      <Dock
        iconSize={40}
        iconMagnification={60}
        iconDistance={100}
        direction="middle"
        className="bg-white/80 border-gray-200 shadow-lg"
      >
        {links.map((link) => (
          <DockIcon key={link.name} className="bg-white/50 rounded-full p-2">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              className="flex items-center justify-center w-full h-full text-gray-700 hover:text-gray-900 transition-colors"
            >
              <link.icon className="w-5 h-5" />
            </a>
          </DockIcon>
        ))}
      </Dock>
    </BlurFade>
  )
}
