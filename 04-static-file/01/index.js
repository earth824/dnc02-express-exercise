import express from 'express';

const app = express();

app.listen(8000, () =>
  console.log('static-file-01 server running on port: 8000')
);
