// ScamSentry service worker: ONLY receives items the user deliberately shares via Android's Share menu.
// It stores them briefly in this browser's cache; the page reads and deletes them. Nothing is sent to any server.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method==="POST"&&u.pathname.endsWith("/share-target")){
    e.respondWith((async()=>{
      const fd=await e.request.formData(),c=await caches.open("ss-share");
      const text=["title","text","url"].map(k=>fd.get(k)).filter(x=>typeof x==="string"&&x).join("\n");
      await c.put(new URL("shared-text",self.registration.scope),new Response(JSON.stringify({text})));
      const f=fd.get("image");
      if(f&&f.size)await c.put(new URL("shared-image",self.registration.scope),new Response(f,{headers:{"Content-Type":f.type||"image/png"}}));
      return Response.redirect(new URL("index.html#share-received",self.registration.scope).href,303);
    })());
  }
});
