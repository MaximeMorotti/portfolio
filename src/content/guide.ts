// The longest question the Guide accepts, in characters. One value for both sides:
// the page stops typing there (src/sections/Guide.tsx) and the Worker refuses a longer
// question (worker/index.ts). The rules of the Guide state it in each language.
export const maxQuestionLength = 1_000
