const a: Number = 10
const name: String = "Sayoun"

type readFunction = {
    name: String,
    value: Number
}

const read = (data: readFunction) => {
    console.log(`Welcome ${data.name}, you have ${data.value} points`);
}

read({name: "Sayoun", value: 10})