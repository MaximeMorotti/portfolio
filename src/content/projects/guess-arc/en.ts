import type { ProjectText } from '../../projects'

const text: ProjectText = {
  title: 'GUESS.ARC',
  summary:
    'An ongoing research project for a private client: predicting what happens in the next One Piece chapter from the previous ones.',
  context:
    'Semester project at EPF, started in September 2026 and still ongoing, for a private client. It is a research project: from One Piece chapters 1 to n, predict the content of chapter n+1. One rule shapes the whole project: at chapter t, the model may only know what a reader knows at chapter t, otherwise its scores are misleading. The data comes from the series’ English wiki, processed in bronze, silver and gold layers; the planned model is a recurrent network (GRU).',
  role: 'Team project of four students: I worked on every part. I checked that the data source was usable, set the project up, rebuilt the pipeline on a clean base up to the silver layer when the team dropped its first approach, and drove quality: requirements validated with the client, tests run on every change (CI) and documentation.',
  result:
    'All 1,193 published chapters are ingested and checked. Entity extraction finds 2,534 entities (characters, places, crews…) and 67,923 mentions, with an estimated precision of 97.8% and 116 automated tests. Recall (53.9%, target 95%) is still open, mostly limited by the source text. Modelling is the next step.',
  imageAlts: {
    pipeline:
      'Diagram of the planned pipeline, in French. The texts of chapters 1 to t go through text vectorisation, entity extraction and event extraction, then a knowledge graph, a narrative state and a fusion step, before a GRU and a classifier predict the events of chapter t+1. Chapter t+1 stays hidden and is only used to score the model (F1, precision@K).',
  },
}

export default text
