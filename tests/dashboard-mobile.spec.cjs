const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:393,height:873},deviceScaleFactor:2,isMobile:true,hasTouch:true});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("http://127.0.0.1:4173/",{waitUntil:"networkidle"});
 await page.locator("#menuBtn").click();
 await page.getByRole("link",{name:/Generated Videos/i}).click();
 await page.waitForSelector("#videoStorageList");
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth);
 assert.equal(overflow,false,"mobile viewport should not have horizontal overflow");
 await page.evaluate(async()=>{
   const blob=new Blob(["fake video bytes"],{type:"video/webm"});
   await window.MoneyDecoded.addGeneratedVideo(blob,{name:"qa-mobile.webm",prompt:"mobile storage test"});
 });
 await page.getByText("qa-mobile.webm").waitFor();
 await page.locator("#selectAllVideos").check();
 page.once("dialog",d=>d.accept());
 await page.getByRole("button",{name:"Delete Selected"}).click();
 await page.waitForTimeout(250);
 await page.getByText(/No videos generated yet/i).waitFor();
 assert.deepEqual(errors,[],"no uncaught browser errors");
 await browser.close();
 console.log("PASS: mobile viewport, IndexedDB save, select-all and delete-selected flow");
})().catch(e=>{console.error(e);process.exit(1)});
