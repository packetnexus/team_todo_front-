export interface MemberSummary {
  id: number
  name: string
}

export interface Member {
  id: number
  name: string
  createdBy: MemberSummary
  updatedBy: MemberSummary
  createdAt: string
  updatedAt: string
}

export interface ListMemberResponse {
  members: Member[]
}

export interface CreateMemberRequest {
  name: string
}

export interface UpdateMemberRequest {
  name: string
}
