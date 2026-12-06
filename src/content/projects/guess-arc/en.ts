import type { ProjectText } from '../../projects'

const text: ProjectText = {
  title: 'GUESS.ARC',
  summary:
    'An ongoing research project for a client, a fellow student: predicting what happens in the next One Piece chapter from the previous ones.',
  context:
    'Semester project at EPF, started in September 2026 and still ongoing, for a client who is a fellow student. It is a research project: from One Piece chapters 1 to n, predict the events of chapter n+1. One rule shapes every choice: at chapter t, the model may only know what a reader knows at chapter t, otherwise its scores are misleading. The data comes from the series’ English wiki, processed in bronze, silver and gold layers.',
  role: 'Team project of four students: I worked on every part, mostly the research. With the team, I chose the architecture: a chain of steps (text, entities, events, knowledge graph) merged and then read by a recurrent network (GRU), each step having to prove its worth through an ablation. I led the chapter vectorisation: after comparing several options, we kept a pre-trained encoder, frozen and run locally: it lets no future information leak in and runs without a GPU. I also led the knowledge graph research: a study of the papers on temporal graphs and on relationships between fictional characters, then a proposed graph that remembers, chapter after chapter, who is linked to whom.',
  result:
    'The data is ready and checked for every published chapter: text, entities and chapter vectors. The research has already steered the project: the team dropped a first approach that guessed names with generic tools and now relies on the wiki’s own links, and the knowledge graph will only be kept if it really improves the prediction. Event extraction, then the model, come next.',
  imageAlts: {
    pipeline:
      'Diagram of the planned pipeline, in French. The texts of chapters 1 to t go through text vectorisation, entity extraction and event extraction, then a knowledge graph, a narrative state and a fusion step, before a GRU and a classifier predict the events of chapter t+1. Chapter t+1 stays hidden and is only used to score the model (F1, precision@K).',
  },
}

export default text
