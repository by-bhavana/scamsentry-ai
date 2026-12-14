Optional local picture reading (OCR). NOT included, NOT tested by the author.
Put these files here (from the free tesseract.js project, Apache-2.0):
  vendor/tesseract/tesseract.min.js
  vendor/tesseract/worker.min.js
  vendor/tesseract/tesseract-core*.wasm.js (all files from the tesseract.js-core package)
  vendor/tesseract/lang/eng.traineddata.gz  (and hin / tel / tam / mar .traineddata.gz if wanted)
Then run the local server (see README). Browsers block this from file://, so double-clicking index.html cannot read pictures.
