import index from "./index.html";
import figlet from "figlet";
const server = Bun.serve({
  port: 3000,
  routes: {
    "/": index,
    "/figlet": () => {
      const body = figlet.textSync("Hello Bun");
      return new Response(body);
    },
  },
});

console.log(`hello, i am listening you at ${server.url}`);
