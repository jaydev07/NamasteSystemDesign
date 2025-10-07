
// Check if the Service Worker is supported on browser
if (navigator.serviceWorker) {

    // Register your Service Worker
    navigator.serviceWorker.register("./sw.js", { scope: "./" })
        .then((res) => {
            console.log("Service Worker registered successfully");
        })
        .catch(err => {
            console.log(err);
        });
}