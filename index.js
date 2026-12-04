function newPromise(name, time) {
    return new Promise((resolve, reject) => {
        if(typeof name == "string"){
            setTimeout(() => {
                resolve(name)
            }, time)
        } else{
            reject("Name is not string")
        }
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

async function newQueue() {
    try {
        let result = await newPromise("John", 1500)
        console.log(result)
        result = await newPromise("Ed", 2000)
        console.log(result)
        result = await newPromise("Jane", 500)
        console.log(result)
    } catch(err) {
        console.log(err)
    }
}

newQueue()