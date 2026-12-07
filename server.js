const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    app: 'dmt75456-yarn-no-build-probe',
    runtimeNodeVersion: process.version,
    // PROBE_* variables visible to the running app (use test values only).
    probeVarsAtRuntime: Object.fromEntries(
      Object.entries(process.env).filter(([name]) => name.startsWith('PROBE_'))
    )
  });
});

app.listen(port, () => console.log('listening on ' + port));
