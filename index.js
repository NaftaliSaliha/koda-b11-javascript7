function newPromise(name, time) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(name)
        }, time)
    })
    .catch((e) => {
        console.error(e)
        throw e
    })
}

newPromise("John", 1500).then((result) => {
    console.log(result)
    return newPromise("Ed", 2000)
}).then((result) => {
    console.log(result)
    return newPromise("Jane", 500)
}).then((result) => {
    console.log(result)
}).catch((e) => {
    console.error("Error:", e)
})