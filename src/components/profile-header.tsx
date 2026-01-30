"use client"

import Image from "next/image"
import { BlurFade } from "@/components/ui/blur-fade"
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text"

interface ProfileHeaderProps {
  name: string
  title: string
  bio: string
  avatar: string
}

export function ProfileHeader({ name, title, bio, avatar }: ProfileHeaderProps) {
  return (
    <div className="flex flex-col items-center text-center space-y-4">
      <BlurFade delay={0.1} inView>
        <div className="relative w-28 h-28 rounded-full overflow-hidden ring-4 ring-gray-100 shadow-lg">
          <Image
            src={avatar}
            alt={name}
            fill
            className="object-cover"
            priority
          />
        </div>
      </BlurFade>

      <BlurFade delay={0.2} inView>
        <AnimatedGradientText className="text-3xl font-bold">
          {name}
        </AnimatedGradientText>
      </BlurFade>

      <BlurFade delay={0.3} inView>
        <p className="text-lg text-gray-600 font-medium">{title}</p>
      </BlurFade>

      <BlurFade delay={0.4} inView>
        <p className="text-gray-500 max-w-xs leading-relaxed">{bio}</p>
      </BlurFade>
    </div>
  )
}
