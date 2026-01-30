"use client"

import Image from "next/image"
import { BlurFade } from "@/components/ui/blur-fade"
import { BorderBeam } from "@/components/ui/border-beam"
import type { Company } from "@/data/profile"

interface CompanyInfoProps {
  company: Company
}

export function CompanyInfo({ company }: CompanyInfoProps) {
  return (
    <BlurFade delay={0.9} inView>
      <a
        href={company.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <div className="relative bg-white rounded-xl p-6 shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
          <BorderBeam
            size={120}
            duration={8}
            colorFrom="#667eea"
            colorTo="#764ba2"
          />
          <div className="flex items-center gap-4">
            <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 border border-gray-100">
              <Image
                src={company.logo}
                alt={company.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-gray-900">{company.name}</h3>
              <p className="text-sm text-gray-500">{company.description}</p>
            </div>
          </div>
        </div>
      </a>
    </BlurFade>
  )
}
