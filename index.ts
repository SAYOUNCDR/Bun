import figlet from 'figlet';

const Server = Bun.serve({
    port: 3000,
    routes: {
        "/": () => new Response("Hello World"),
        "/figlet": () => {
            const body = figlet.textSync("Kya haal h");
            return new Response(body);
        }
    }
})


console.log(`Listening on ${Server.url}`);