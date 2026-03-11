const fs = require("fs");

const requestHandler = (request, response) => {
    const url = request.url;
    const method = request.method;
    response.setHeader("Content-Type", "text/html");
    if (url === "/") {
      response.end(
        `<form action="/message" method="POST">
                <label>Name:</label>
                <input type="text" name="username"></input>
                <button type="submit">Add</button>
                <a href="/read">Read Saved Name</a>
            </form>`,
      );
    } else {
      if (request.url === "/message") {
        response.setHeader("Content-Type", "text/html");
        let dataChunks = [];
        request.on("data", (chunks) => {
          console.log(chunks);
          dataChunks.push(chunks);
        });
        request.on("end", () => {
          let buffer = Buffer.concat(dataChunks);
          console.log(buffer);

          let formData = buffer.toString();
          console.log(formData);

          const formValues = formData.split("=")[1];

          fs.writeFile("formValues.txt", formValues, (err) => {
            response.statusCode = 302; // redirected
            response.setHeader("location", "/");
            response.end();
          });
        });
      } else {
        if (request.url === "/read") {
          fs.readFile("formValues.txt", (err, data) => {
            console.log("reading the data:" + data.toString());
            response.end(`<h1>${data.toString()}</h1>`);
          });
        }
      }
    }
}

const anotherFunction = () => {
    console.log("Export another Function CHECK");
}
module.exports = {
    handler:requestHandler,
    checkFunction:anotherFunction
};

// another way to export
// module.exports.handler = requestHandler;
// module.exports.checkFunction= anotherFunction;

// another way to export
// exports.handler = requestHandler;
// exports.checkFunction= anotherFunction;
