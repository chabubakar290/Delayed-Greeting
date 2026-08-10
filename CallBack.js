let name = "Ali";

let callback = (msg) => console.log(msg);

function delayedGreeting(name, callback) {
    setTimeout(() => {
        callback("Hi, " + name);
    }, 1000);
}

delayedGreeting(name, callback);