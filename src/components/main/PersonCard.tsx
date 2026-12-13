import Image from "next/image";
import { TeamMember } from "../../types";

import { Mail as MailIcon } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./SocialIcons";

interface PersonCardProps {
    member: TeamMember;
    roleOverride?: string | null;
    hideRole?: boolean;
}

export default function PersonCard({ member, roleOverride, hideRole = false }: PersonCardProps) {
    const displayRole = roleOverride || (member.role.includes("Birim") ? `${member.unit} ${member.role}` : member.role);

    return (
        <div className="flex flex-col items-center group text-center">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-brand-surface mb-4 border border-brand-text/5 overflow-hidden relative transition-colors duration-500 group-hover:border-brand-primary/30 shadow-lg">
                {member.photo && member.photo.startsWith("/") ? (
                    <Image src={member.photo} alt="" fill sizes="(max-width: 768px) 112px, 128px" className="object-cover" style={{ objectPosition: member.photoPosition }} />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-brand-primary-light text-3xl font-semibold bg-brand-surface-light" aria-hidden="true">
                        {member.name.split(" ").map(part => part[0]).slice(0, 2).join("")}
                    </div>
                )}
            </div>

            <h3 className="text-base md:text-lg font-bold text-brand-text leading-tight">{member.name}</h3>

            {!hideRole && (
                <p className="text-brand-muted text-xs md:text-sm mt-1">{displayRole}</p>
            )}

            <div className="flex gap-4 mt-3 opacity-60 md:group-hover:opacity-100 transition-opacity duration-300">
                {member.github && member.github !== "#" && (
                    <a aria-label={`${member.name} GitHub`} href={member.github} target="_blank" rel="noreferrer" className="grid size-11 place-items-center rounded-md text-brand-muted hover:text-brand-text transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary-light">
                        <GithubIcon size={16} />
                    </a>
                )}
                {member.linkedin && member.linkedin !== "#" && (
                    <a aria-label={`${member.name} LinkedIn`} href={member.linkedin} target="_blank" rel="noreferrer" className="grid size-11 place-items-center rounded-md text-brand-muted hover:text-brand-text transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary-light">
                        <LinkedinIcon size={16} />
                    </a>
                )}
                {member.instagram && member.instagram !== "#" && (
                    <a aria-label={`${member.name} Instagram`} href={member.instagram} target="_blank" rel="noreferrer" className="grid size-11 place-items-center rounded-md text-brand-muted hover:text-brand-text transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary-light">
                        <InstagramIcon size={16} />
                    </a>
                )}
                {member.email && member.email !== "#" && (
                    <a aria-label={`${member.name} E-posta`} href={`mailto:${member.email}`} className="grid size-11 place-items-center rounded-md text-brand-muted hover:text-brand-text transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary-light">
                        <MailIcon size={16} />
                    </a>
                )}
            </div>
        </div>
    );
}
