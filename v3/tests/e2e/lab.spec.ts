import {expect,test} from "@playwright/test";

test("motion index, accessible samples and real page lift",async({page,isMobile})=>{
 const errors:string[]=[];page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
 await page.goto("/lab");await expect(page.locator(".study")).toHaveCount(14);
 await expect(page.locator("#r1 h1")).toBeVisible();
 await page.locator("#r4").scrollIntoViewIfNeeded();
 await page.getByRole("button",{name:"Reveal colour"}).click();
 await expect(page.getByRole("button",{name:"Back to duotone"})).toHaveAttribute("aria-pressed","true");
 const glError=await page.locator(".lab-gpu").evaluate(el=>(el as HTMLCanvasElement).getContext("webgl2")?.getError() ?? 0);
 expect(glError).toBe(0);
 await page.locator("#r7").scrollIntoViewIfNeeded();
 if(isMobile)expect(await page.locator(".strip-window").evaluate(e=>e.scrollWidth>e.clientWidth)).toBe(true);
 const field=page.locator(".drag-field");await field.scrollIntoViewIfNeeded();await field.focus();
 const first=field.locator(".drag-tile").first();const before=await first.evaluate(e=>e.getAttribute("style"));
 await page.keyboard.press("ArrowRight");await expect.poll(()=>first.getAttribute("style")).not.toBe(before);
 await page.keyboard.press("Escape");await expect(page.locator(".drag-list .drag-tile")).toHaveCount(48);
 await page.locator("[data-lift-link]").click();await expect(page).toHaveURL(/\/lab\/print$/);await expect(page.locator(".print-info h1")).toBeVisible();
 await page.goBack();await expect(page).toHaveURL(/\/lab(#.*)?$/);await expect(page.locator("#r14 [data-lift-image]")).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 expect(errors).toEqual([]);
});
test("reduced motion keeps the strips, counts and all three stills readable",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});await page.setViewportSize({width:390,height:844});
 await page.goto("/lab");await expect(page.locator(".slats")).toBeHidden();await expect(page.locator(".lab-gpu")).toBeHidden();
 await expect(page.locator("#r10 strong").first()).toHaveAttribute("aria-label","227");
 await page.getByRole("link",{name:"Hero stills",exact:true}).click();await expect(page.locator(".still")).toHaveCount(3);await expect(page.locator(".still-lede p").first()).toHaveText("Computer Science student building machine-learning systems.");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

