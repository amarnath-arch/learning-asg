import cluster from "cluster";

import os from "os";
import app from ".";

const numCPUs = os.cpus().length;

if (cluster.isPrimary) {
  console.log("Master : ", process.pid);

  // spawn workers
  for (let i = 0; i < numCPUs; ++i) {
    cluster.fork();
  }
} else {
  app.listen(3000, () => {
    console.log(process.pid, "listening on port 3000");
  });
}
