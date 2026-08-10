let name = "Ali";
//Promise based function
function delayedGreeting(name) {
    return new Promise((resolve) => {
        setTimeout(() => {
            
            resolve("Hi, " + name);
        }, 1000);
    });
}

delayedGreeting(name).then((msg) => {
    console.log(msg);
});