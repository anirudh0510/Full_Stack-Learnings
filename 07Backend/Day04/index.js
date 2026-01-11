const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("Hello behen ke lode");
  } else if (req.url === "/contact") {
    res.end("This is our contact page. welcome");
  } else {
    res.end("Page not fount Bhosdk");
  }
});

//listen
server.listen(4000, () => {
  console.log("I am listening at port NUmber 4000");
});
