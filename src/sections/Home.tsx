import type { Profile } from '../content'

type HomeProps = {
  profile: Profile
}

// The top of the home page: who Maxime is and what he is looking for.
export function Home({ profile }: HomeProps) {
  return (
    <section
      id="home"
      className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center"
    >
      {/* width/height: the browser keeps the room for the photo before it loads,
          so the text below does not jump. */}
      <img
        src={profile.photo.src}
        alt={profile.photo.alt}
        width={512}
        height={512}
        className="mb-2 size-40 rounded-full object-cover shadow-lg ring-4 ring-teal-100 sm:size-48"
      />
      <h1 className="text-5xl font-bold tracking-tight text-teal-900 sm:text-6xl">
        {profile.name}
      </h1>
      <p className="text-xl text-teal-700 sm:text-2xl">{profile.title}</p>
      <p className="max-w-xl text-lg text-slate-600">{profile.lookingFor}</p>
    </section>
  )
}
