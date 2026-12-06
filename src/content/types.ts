// One shared shape for both languages: TypeScript refuses an English or French
// content file that misses a field.
export type Language = 'en' | 'fr'

export type Profile = {
  name: string
  title: string
}

export type Content = {
  profile: Profile
}
