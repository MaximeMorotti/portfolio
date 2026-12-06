import type { ProjectText } from '../../projects'

const text: ProjectText = {
  title: '7th Continent',
  summary:
    'A Sentinel-2 satellite imagery pipeline that detects and tracks the floating debris the Motagua River carries into the Gulf of Honduras.',
  context:
    'Remote sensing course project at EPF (September 2026). The Pacific’s “7th continent” of plastic cannot be seen from Sentinel-2: in the open ocean, microplastics are far smaller than a pixel. So we looked at where that plastic comes from: rivers. The Motagua, in Guatemala, carries up to about 20,000 tonnes of plastic a year into the Gulf of Honduras, where heavy rains leave lines of floating debris several kilometres long.',
  role: 'In pair with Léopold Stiffel, main contributor. I set up the notebook and the data access (parameters, Sentinel Hub requests, cloud, land and sun-glint masks) and mapped the sediment plume. Léopold handled debris detection and its separation from Sargassum. We did the literature review, the multi-date tracking, the validation and the demo together.',
  result:
    'A single Jupyter notebook that goes from parameters to an interactive layered map: it maps the river plume, detects floating matter (FDI index, Biermann et al., 2020), separates debris from Sargassum, dates its first detection in the rainy season, measures its drift, and checks the results against the MARIDA annotated dataset.',
  imageAlts: {
    pipeline:
      'Pipeline diagram: starting from Sentinel-2 images of the Motagua River mouth, five steps follow one another. 1, the sediment plume (NDTI index). 2, floating matter (FDI index). 3, debris separated from Sargassum (FDI × NDVI). 4, tracking over the season (first detection, drift). 5, validation against the MARIDA annotated dataset. It all ends in an interactive layered map.',
  },
}

export default text
