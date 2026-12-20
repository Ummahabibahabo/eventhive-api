import app from "./app";
import { initDB } from "./config/db";
import config from "./config/env";

const main = async () => { 
    initDB();
    app.listen(config.port, () => {
  console.log(`The server is running successfully on port ${config.port}`)
})
}
main();