import type { ProjectText } from '../../projects'

const text: ProjectText = {
  title: 'Stack Overflow tag suggestion',
  summary:
    'A proof of concept that suggests tags for a Stack Overflow question from its title, comparing a classic model with a fine-tuned BERT.',
  context:
    'Course project at EPF. The goal: read the title of a Stack Overflow question and suggest up to 5 tags, each with a confidence score. The POC succeeds if a model gets at least 85% of its suggested tags right (precision) while making a suggestion for at least 50% of questions (coverage). Two approaches are compared on the same data split: a classic model (TF-IDF and logistic regression) and a fine-tuned BERT-family model.',
  role: 'I built the whole pipeline: data preparation and a fixed train/validation/test split, both models, the tuning of each model’s confidence threshold on validation, the test-set evaluation, and a small web app to train the models with live progress and compare their suggestions side by side.',
  result:
    'Neither model reached both targets, and the report says so. The classic model is the better one: 87.9% precision with suggestions for 43.8% of questions, against 83.3% and 31.1% for DistilBERT (trained on CPU). The report lists the next steps in order of expected gain: averaging both models, training a larger BERT on a GPU, and one threshold per tag.',
  imageAlts: {
    results:
      'Bar chart of the test results. Precision: classic model 87.9%, BERT model 83.3%, target 85%. Coverage: classic model 43.8%, BERT model 31.1%, target 50%.',
  },
}

export default text
