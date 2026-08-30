import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";

const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
const documentStart = readme.indexOf("<!DOCTYPE html>");

if (documentStart === -1) {
  throw new Error("README.md does not contain an HTML document.");
}

const html = readme.slice(documentStart).trimStart();

if (!html.trimEnd().endsWith("</html>")) {
  throw new Error("The HTML document in README.md is incomplete.");
}

const outputDirectory = new URL("../public/", import.meta.url);
await mkdir(outputDirectory, { recursive: true });
await writeFile(new URL("index.html", outputDirectory), html, "utf8");
await copyFile(new URL("../CNAME", import.meta.url), new URL("CNAME", outputDirectory));
