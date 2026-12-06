import type { ProjectText } from '../../projects'

const text: ProjectText = {
  title: 'OceENS',
  summary:
    'EPF’s new course-feedback platform: our team built its foundations, and every student of the school now uses it.',
  context:
    'Semester project at EPF, run in agile sprints from March to August 2026, with the school as the client. EPF wanted to replace its course-feedback tool: programme heads create surveys, students answer them, and the answers are exported, visualised and summarised by an LLM. Our team built the skeleton of the application, the data model and the website. The head of the major then took the project over, refined it and put it into production.',
  role: 'Team project of six students: I worked on every part. I built the first pages (home, settings), took part in the move from Flask to FastAPI, unified the database and the role handling at sign-in, added the dashboards showing survey participation, the answer visualisation and the CSV export, and fixed the LLM summary generator.',
  result:
    'A proof of concept that won the school over: completed by the head of the major, the platform is now used by all EPF students and programme heads. The code is public in the school’s organisation.',
  imageAlts: {},
}

export default text
