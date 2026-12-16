import { Reveal } from '@/components/Reveal'
import { TeamMember } from '@/components/TeamMember'
import type {
  TeamInfoBlock as TeamInfoBlockProps,
  TeamMember as TeamMemberType,
} from '@/payload-types'
import { cn } from '@/utilities/ui'
import React from 'react'

/** One member per row. Each row pops in as it is scrolled to. */
export const TeamInfoBlock: React.FC<TeamInfoBlockProps & { className?: string }> = ({
  members,
  className,
}) => {
  if (!Array.isArray(members) || members.length === 0) return null

  return (
    <div className={cn('container flex max-w-5xl flex-col gap-12', className)}>
      {(members as TeamMemberType[]).map((member, index) => (
        <Reveal key={member.id} variant="pop">
          <TeamMember {...member} reverse={index % 2 === 1} />
        </Reveal>
      ))}
    </div>
  )
}
