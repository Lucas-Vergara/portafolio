import { chromium } from "playwright";
import fs from "node:fs";
const dir = process.argv[2];
const files = fs.readdirSync(dir).filter(f=>f.endsWith(".jpg")).sort();
const html = `<body style="margin:0;display:grid;grid-template-columns:repeat(4,480px);gap:8px;font:16px sans-serif">${files.map(f=>`<div><img src="file://${dir}/${f}" style="width:480px;display:block;border:1px solid #ccc"><b>${f}</b></div>`).join("")}</body>`;
fs.writeFileSync("/tmp/hoja/h.html", html);
const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1960,height:800}});
await p.goto("file:///tmp/hoja/h.html"); await p.waitForTimeout(500);
await p.screenshot({path:"/tmp/hoja/hoja.jpg",fullPage:true,type:"jpeg",quality:70}); await b.close();
