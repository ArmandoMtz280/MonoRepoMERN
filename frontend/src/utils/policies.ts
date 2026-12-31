import type { Project, TeamMember } from "@/types";



export const isManger = (managerId: Project["manager"], userId: TeamMember["_id"]) => {
    return managerId === userId
}