const route = require("./route");
const http = require("http");

route.checkFunction();  // CHECK IMPORT MULTIPLE FUNCTION
const server = http.createServer(route.handler);
server.listen(3000, () => {
  console.log("server is running");
});
