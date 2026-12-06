import type { Profile } from '../content'

type HomeProps = {
  profile: Profile
}

export function Home({ profile }: HomeProps) {
  return (
    <section
      id="home"
      className="flex min-h-screen flex-col items-center justify-center gap-4 px-6"
    >
      <h1 className="text-5xl font-bold tracking-tight text-teal-900 sm:text-6xl">
        {profile.name}
      </h1>
      <p className="text-xl text-teal-700 sm:text-2xl">{profile.title}</p>
    </section>
  )
}
