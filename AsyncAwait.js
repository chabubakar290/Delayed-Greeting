let name = "Ali";

function getGreeting(name) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Hi, " + name);
        }, 1000);
    });
}

async function delayedGreeting(name) {
    let message = await getGreeting(name);
    console.log(message);
}

delayedGreeting(name);