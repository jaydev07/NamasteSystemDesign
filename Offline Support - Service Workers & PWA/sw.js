const CACHE_NAME = "demo/v4";

const CACHE_FILES = [
    "index.html",
    "index.css",
    "script.js"
];

self.addEventListener('install', (event) => {

    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            cache.addAll(CACHE_FILES);
        })
    )
});

self.addEventListener('activate', (event) => {

    // Cleanup useless caches
    event.waitUntil(
        caches.keys().then(keyList => {

            return Promise.all(
                keyList.map(key => {
                    if (key !== CACHE_NAME) {
                        return caches.delete(key);
                    }
                })
            );
        })
    )
});

self.addEventListener('fetch', (event) => {

    //Offline experience
    // 1. Fetch from the network
    // 2. Update my cache and return the response
    // 3. If Network is Off than use cache as a backup
    event.respondWith(
        fetch(event.request)
            .then(res => {
                
                // Update Cache
                const cloneData = res.clone();
                caches.open(CACHE_NAME).then(cache => {
                    cache.put(event.request, cloneData);
                })

                console.log("Returning from network");
                return res;
            })
            .catch(() => {

                // Return from cache
                return caches.match(event.request).then((file) => file);
            })
    );
});