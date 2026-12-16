import fs from "node:fs/promises";
import { pages, pageInfo, structuredData, SITE, NAME, SOCIAL_IMAGE, renderPage } from "../dist-ssr/entry-prerender.js";

const html=await fs.readFile("dist/index.html","utf8");
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const json=v=>JSON.stringify(v).replace(/</g,"\\u003c");
const meta=(key,value,type="name")=>`<meta ${type}="${esc(key)}" content="${esc(value)}" />`;
function head(path) {
 const p=pageInfo(path);
 return [
  `<title>${esc(p.title)}</title>`,
  meta("description",p.description),meta("robots",p.robots),
  `<link rel="canonical" href="${esc(p.url)}" />`,
  ...Object.entries({"og:type":"website","og:title":p.title,"og:description":p.description,"og:url":p.url,"og:site_name":NAME,"og:locale":"en_IN","og:image":SOCIAL_IMAGE,"og:image:width":"1200","og:image:height":"630","og:image:type":"image/jpeg","og:image:alt":"Smart Packaging Solutions — custom corrugated packaging in Bengaluru"}).map(([k,v])=>meta(k,v,"property")),
  ...Object.entries({"twitter:card":"summary_large_image","twitter:title":p.title,"twitter:description":p.description,"twitter:image":SOCIAL_IMAGE,"twitter:image:alt":"Smart Packaging Solutions — custom corrugated packaging in Bengaluru"}).map(([k,v])=>meta(k,v)),
  `<script id="sps-structured-data" type="application/ld+json">${json(structuredData(path)??{})}</script>`
 ].join("\n    ");
}
if(!html.includes("<!-- SEO_START -->")||!html.includes('<div id="root"></div>'))throw new Error("Build HTML template markers are missing");
for(const path of [...Object.keys(pages),"/404"]){
 const content=await renderPage(path);
 if(!content.includes("<main")||!content.includes("<h1")||content.length<1000)throw new Error("Incomplete prerender: "+path+" ("+content.length+" characters)");
 const rendered=html.replace(/<!-- SEO_START -->[\s\S]*?<!-- SEO_END -->/,()=>head(path)).replace('<div id="root"></div>',()=>'<div id="root">'+content+'</div>');
 const target=path==="/"?"dist/index.html":`dist${path}.html`;
 await fs.writeFile(target,rendered);
 console.log("Prerendered",path,Buffer.byteLength(rendered),"bytes");
}
const sitemap=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(pages).map(p=>"  <url><loc>"+esc(pageInfo(p).url)+"</loc></url>").join("\n")}\n</urlset>\n`;
await fs.writeFile("dist/sitemap.xml",sitemap);
