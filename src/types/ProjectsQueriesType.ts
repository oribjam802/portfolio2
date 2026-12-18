export type ProjectId =
  | 'ucc'
  | 'kyotoEternity'
  | 'navinavihoken'
  | 'navikuru'
  | 'aqualox'
  | 'kanpaikobe'
  | 'loccitane'
  | 'seibo'

export type ProjectType = {
  corporateTitle: string
  corporateTitleEn: string
  siteLang: string
  whet: string
  charge: string[]
  imgLogo: string
  imgHero: string
  images?: string[]
  slug?: string
  link?: string
  goalTitle: string[]
  goalDescription: string[]
  technologies: string[]
  resultTitle: string[]
  resultDescription: string[]
  termTitle: string[]
  termDescription: string[]
  pointTitle: string[]
  pointDescription: string[]
}

export type ProjectsQueriesType = ProjectType & { id: ProjectId }

export type ProjectOtherType = {
  images: string[]
}
