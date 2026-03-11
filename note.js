//=====================================================================//
// NODE.JS CORE BACKEND NOTES  (NOTES AS A CODE)
// Covers:
// modules, server creation, request & response,
// routing (url), method, headers,
// streams, buffers,
// file read/write,
// response handling
//=====================================================================//

/*
BACKEND FLOW OVERVIEW

1. import modules
2. create server
3. start server (listen)
4. receive request
5. read request info
      → url
      → method
      → headers
6. route request (url + method)
7. if request has body → read stream
8. collect chunks
9. convert chunks → buffer
10. buffer → string
11. process data
12. optional → read/write file
13. prepare response
14. send response

---------------------------

CLIENT REQUEST
      ↓
REQUEST OBJECT
      ↓
STREAM (data events)
      ↓
CHUNKS
      ↓
BUFFER.concat()
      ↓
STRING (toString())
      ↓
PROCESS DATA
      ↓
FILE SYSTEM (optional)
      ↓
RESPONSE
      ↓
BROWSER(SERVER)

Your brain now follows one straight river instead of many branches. 🌊
Node receives request data as streams, not as a full body.

*/

//---------------------------------------------------------------------//
// 1. IMPORT MODULES
//---------------------------------------------------------------------//

/*
Node.js provides built-in modules.
They are imported using require().
*/

const http = require("http"); // create HTTP server
const fs = require("fs"); // file system operations

//---------------------------------------------------------------------//
// 2. CREATE SERVER
//---------------------------------------------------------------------//

/*
http.createServer()

Creates a server that listens for client requests.

request  → data coming from client
response → data sent back to client
*/

const server = http.createServer((request, response) => {});

//---------------------------------------------------------------------//
// 3. REQUEST OBJECT
//---------------------------------------------------------------------//

/*
request object contains information about the incoming request
from the browser.
*/

request.url; // requested path
request.method; // request method
request.headers; // request headers

/*
Example

GET /read
POST /message
*/

//---------------------------------------------------------------------//
// 4. RESPONSE OBJECT
//---------------------------------------------------------------------//

/*
response object sends data back to the browser.
*/

response.write(); // send partial response
response.end(); // finish response
response.setHeader(); // set response header
response.writeHead(); // set status + headers together
response.statusCode; // set HTTP status code

//---------------------------------------------------------------------//
// 5. ROUTING (URL HANDLING)
//---------------------------------------------------------------------//

/*
Routing means executing different logic
depending on the requested URL.
*/

const url = request.url;

if (url === "/") {
  // home page
} else if (url === "/message") {
  // form submission
} else if (url === "/read") {
  // read saved data
}

//---------------------------------------------------------------------//
// 6. REQUEST METHOD
//---------------------------------------------------------------------//

/*
request.method identifies the HTTP method used.
*/

const method = request.method;

/*
Common HTTP methods

GET    → retrieve data
POST   → send data
PUT    → update data
DELETE → remove data
*/

if (method === "POST") {
  // handle form data
}

//---------------------------------------------------------------------//
// 7. HEADERS
//---------------------------------------------------------------------//

/*
Headers describe metadata about request or response.
*/

request.headers; // incoming headers
response.setHeader(name, value); // outgoing headers

/*
Common Response Headers
*/

response.setHeader("Content-Type", "text/html");
response.setHeader("Location", "/");
response.setHeader("Cache-Control", "no-cache");

/*
Content-Type examples

text/html
application/json
text/plain
*/

//---------------------------------------------------------------------//
// 8. STATUS CODES
//---------------------------------------------------------------------//

/*
HTTP status codes indicate request result.
*/

response.statusCode = 200; // success
response.statusCode = 302; // redirect
response.statusCode = 404; // not found
response.statusCode = 500; // server error

//---------------------------------------------------------------------//
// 9. REDIRECT RESPONSE
//---------------------------------------------------------------------//

/*
Redirect user to another route.
*/

response.statusCode = 302;
response.setHeader("Location", "/");

//---------------------------------------------------------------------//
// 10. STREAMS (REQUEST DATA)
//---------------------------------------------------------------------//

/*
In Node.js request body arrives as streams.

Data is received in small chunks
instead of one complete block.
*/

request.on("data", (chunk) => {});

/*
Common stream events
*/

request.on("data", callback); // data chunk received
request.on("end", callback); // stream finished
request.on("error", callback); // error occurred

//---------------------------------------------------------------------//
// 11. COLLECT DATA CHUNKS
//---------------------------------------------------------------------//

/*
Store chunks inside an array.
*/

let dataChunks = [];

request.on("data", (chunk) => {
  dataChunks.push(chunk);
});

//---------------------------------------------------------------------//
// 12. BUFFER
//---------------------------------------------------------------------//

/*
Buffer is temporary memory used to store binary data.

Multiple chunks are merged into a single buffer.
*/

// Buffer
let value1 = "ABC";
let bufferValue = Buffer.from(value1); // value in Hexadecimal

let value2 = " XYZ";
let bufferValue2 = Buffer.from(value2); // value in Hexadecimal

let combineBuffer = Buffer.concat([bufferValue, bufferValue2]); // Takes value in array
console.log(bufferValue);
console.log(bufferValue2);
console.log(combineBuffer);
console.log(combineBuffer.toString());

let buffer = Buffer.concat(dataChunks);

/*
Example buffer

<Buffer 75 73 65 72 6e 61 6d 65>
*/

//---------------------------------------------------------------------//
// 13. BUFFER METHODS
//---------------------------------------------------------------------//

/*
Convert binary buffer into readable string.
*/

buffer.toString();

// Example

let formData = buffer.toString();

/*
Example result

username=Pritam
*/

//---------------------------------------------------------------------//
// 14. PROCESS FORM DATA
//---------------------------------------------------------------------//

/*
Form data arrives as key=value.
*/

const formValues = formData.split("=")[1];

// Result

/*
Pritam
*/

//---------------------------------------------------------------------//
// 15. FILE SYSTEM (WRITE FILE)
//---------------------------------------------------------------------//

/*
fs.writeFile()

Creates or overwrites a file.
*/

fs.writeFile("file.txt", data, (err) => {});

/*
Parameters

file path
data
callback
*/

//---------------------------------------------------------------------//
// 16. APPEND FILE
//---------------------------------------------------------------------//

/*
Adds data to end of file without overwriting.
*/

fs.appendFile("file.txt", "new data", (err) => {});

//---------------------------------------------------------------------//
// 17. READ FILE
//---------------------------------------------------------------------//

/*
fs.readFile()

Reads data from a file.
*/

fs.readFile("file.txt", (err, data) => {});

/*
Returned data is Buffer.
Convert using toString().
*/

data.toString();

//---------------------------------------------------------------------//
// 18. SEND RESPONSE
//---------------------------------------------------------------------//

/*
Send data to browser.
*/

response.write("<h1>Hello</h1>");
response.end();

// Example

response.end(`<h1>${data.toString()}</h1>`);

//---------------------------------------------------------------------//
// 19. START SERVER
//---------------------------------------------------------------------//

/*
server.listen()

Starts server on given port.
*/

server.listen(3000, () => {
  console.log("server running");
});

/*
Server URL

http://localhost:3000
*/

//---------------------------------------------------------------------//
// NODE.JS CORE BACKEND NOTES COMPLETED
//---------------------------------------------------------------------//

/*
REVISION QUESTIONS

Q1 What is a Buffer in Node.js?
   Temporary memory for storing binary data.

Q2 What is a Stream?
   A method of processing data piece by piece.

Q3 Why use request.on("data") and request.on("end")?
   Because request body arrives as chunks.

Q4 Difference between request and response?
   request  → client → server
   response → server → client

Q5 Difference between writeFile and appendFile?
   writeFile  → overwrite file
   appendFile → add data to end

Q6 What does response.setHeader() do?
   Sets metadata about the response.

Q7 What is routing?
   Executing different logic based on URL.

*/
