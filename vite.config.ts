import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from "vite-tsconfig-paths";
import { traeBadgePlugin } from 'vite-plugin-trae-solo-badge';
import fs from "node:fs/promises";
import path from "node:path";

function booksApiPlugin(): Plugin {
  let writeQueue = Promise.resolve();

  async function readJsonFile(filePath: string): Promise<string | null> {
    try {
      return await fs.readFile(filePath, "utf8");
    } catch (err) {
      const e = err as NodeJS.ErrnoException;
      if (e.code === "ENOENT") return null;
      throw err;
    }
  }

  async function getBooksJson(
    rootDir: string,
  ): Promise<{ json: string; source: "db" | "seed" }> {
    const dbPath = path.join(rootDir, "books.db.json");
    const db = await readJsonFile(dbPath);
    if (db !== null) return { json: db, source: "db" };

    const seedPath = path.join(rootDir, "src", "data", "books.seed.json");
    const seed = await readJsonFile(seedPath);
    return { json: seed ?? "[]", source: "seed" };
  }

  async function saveBooksJson(rootDir: string, rawJson: string): Promise<void> {
    const dbPath = path.join(rootDir, "books.db.json");
    const next = JSON.stringify(JSON.parse(rawJson), null, 2);
    await fs.writeFile(dbPath, `${next}\n`, "utf8");
  }

  function attach(server: { middlewares: any; config: { root: string } }) {
    server.middlewares.use(async (req: any, res: any, next: any) => {
      const reqUrl = req.url as string | undefined;
      if (!reqUrl) return next();

      const url = new URL(reqUrl, "http://localhost");
      if (url.pathname !== "/api/books") return next();

      if (req.method === "GET") {
        try {
          const { json, source } = await getBooksJson(server.config.root);
          res.statusCode = 200;
          res.setHeader("content-type", "application/json; charset=utf-8");
          res.setHeader("x-books-source", source);
          res.end(json);
        } catch {
          res.statusCode = 500;
          res.setHeader("content-type", "application/json; charset=utf-8");
          res.end(JSON.stringify({ error: "failed_to_read_books" }));
        }
        return;
      }

      if (req.method === "PUT") {
        const chunks: Buffer[] = [];
        req.on("data", (c: Buffer) => chunks.push(c));
        req.on("end", () => {
          const body = Buffer.concat(chunks).toString("utf8");
          writeQueue = writeQueue
            .then(async () => saveBooksJson(server.config.root, body))
            .then(
              () => {
                res.statusCode = 204;
                res.end();
              },
              () => {
                res.statusCode = 400;
                res.setHeader("content-type", "application/json; charset=utf-8");
                res.end(JSON.stringify({ error: "invalid_books_payload" }));
              },
            );
        });
        req.on("error", () => {
          res.statusCode = 400;
          res.setHeader("content-type", "application/json; charset=utf-8");
          res.end(JSON.stringify({ error: "invalid_request_body" }));
        });
        return;
      }

      res.statusCode = 405;
      res.setHeader("allow", "GET, PUT");
      res.end();
    });
  }

  return {
    name: "books-api",
    configureServer(server) {
      attach(server as any);
    },
    configurePreviewServer(server) {
      attach(server as any);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  build: {
    sourcemap: 'hidden',
  },
  plugins: [
    react({
      babel: {
        plugins: [
          'react-dev-locator',
        ],
      },
    }),
    traeBadgePlugin({
      variant: 'dark',
      position: 'bottom-right',
      prodOnly: true,
      clickable: true,
      clickUrl: 'https://www.trae.ai/solo?showJoin=1',
      autoTheme: true,
      autoThemeTarget: '#root'
    }), 
    tsconfigPaths(),
    booksApiPlugin()
  ],
})
