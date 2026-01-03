function getFirst<T>(array: T[]): T | undefined {
    return array[0];
}

function getLast<T>(array: T[]): T | undefined {
    return array[array.length - 1];
}

function isEmpty<T>(array: T[]): boolean {
    return array.length === 0;
}

type User = {
    name: string,
    surname: string,
    email: string,
}

let first = getFirst(["blibli", "blabla", "blublu"])
let last = getLast<User>([{
    name: "Marek",
    surname: "Szpara",
    email: "MarekSzpara@Szpara.Szpara"
}, {
        name: "Marek",
        surname: "Szpara",
        email: "MarekSzpara@Szpara.com"
    }])
let empty = isEmpty([]);

console.log(first);
console.log(last);
console.log(empty);

