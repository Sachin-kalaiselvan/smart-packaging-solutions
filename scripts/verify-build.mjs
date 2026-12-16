import assert from "node:assert/strict";
import fs from "node:fs";
const origin="https://www.smartpackagingsolutions.in";
const paths=["/","/products","/services","/about","/pricing","/contact","/privacy"];
const titles=new Set();
for(const path of [...paths,"/404"]){
 const file=path==="/"?"dist/index.html":"dist"+path+".html";
 const html=fs.readFileSync(file,"utf8");
 assert.match(html,/<main[\s>]/,path+" main missing");
 assert.match(html,/<h1[\s>]/,path+" heading missing");
 assert.match(html,/<meta name="description" content="[^"]+"/,path+" description missing");
 assert(html.includes(`rel="canonical" href="${origin + path}"`),path+" canonical wrong");
 assert(html.includes(`property="og:image" content="${origin}/brand/social-preview.jpg"`),path+" image unknown");
 const title=html.match(/<title>(.*?)<\/title>/)?.[1];
 assert(title&&!titles.has(title),path+" title missing or duplicated");titles.add(title);
 const data=html.match(/<script id="sps-structured-data" type="application\/ld\+json">(.*?)<\/script>/s)?.[1];
 assert(data, path+" missing structured data");
 assert.doesNotThrow(()=>JSON.parse(data));
 assert(html.includes(path==="/404"?"content=\"noindex, follow\"":"content=\"index, follow, max-image-preview:large\""));
 for(const match of html.matchAll(/(?:src|href)="(\/assets\/[^"#?]+)"/g))assert(fs.existsSync("dist"+match[1]),"Missing build asset "+match[1]);
}
for(const path of paths)assert(fs.readFileSync("dist/sitemap.xml","utf8").includes("<loc>"+origin+path+"</loc>"),path+" not in sitemap");
assert(fs.readFileSync("dist/robots.txt","utf8").includes(origin+"/sitemap.xml"));
for(const name of ["favicon.ico","brand/social-preview.jpg","brand/logo.jpg","brand/favicon-32.png","brand/favicon-48.png","brand/apple-touch-icon.png","brand/icon-192.png","brand/icon-512.png","site.webmanifest"])assert(fs.existsSync("dist/"+name),name+" missing");
assert(fs.readFileSync("dist/index.html","utf8").includes("Questions, answered."));
console.log("Verified static HTML, metadata, canonical URLs, JSON-LD, sitemap, icons, social image and deployment assets.");
