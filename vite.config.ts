import { defineConfig } from "vite";

export default defineConfig({
    plugins: [
        {
            name: "reload-compiled-game",
            handleHotUpdate({ file, server }) {
                if (!file.endsWith("/public/game.js")) {
                    return;
                }

                server.ws.send({ type: "full-reload" });
                return [];
            },
        },
    ],
});
