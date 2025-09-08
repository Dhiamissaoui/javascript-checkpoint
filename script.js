console.log("Bonjour")

var name = "Marwen"

console.log(name)


var a = "Jihen"

console.log(a)


console.log(typeof (a))

console.log(a.length)


var c = 1995

console.log(c)

console.log(typeof (c))

var s = "1995"

console.log(typeof (s))

var e = true

console.log(e)

console.log(typeof (e))

var t = [5, 2, 3, 1.3, "Jihen"]


console.log(t)

console.log(t[4])


console.log(typeof (t))

console.log(t.length)



var djeja = { name: "Jihen", age: 18 }

console.log(djeja)

console.log(djeja.name)

console.log(typeof (djeja))

console.log(Object.keys(djeja))

console.log(Object.values(djeja))

console.log(Object.entries(djeja))


var c

console.log(c)

console.log(typeof (c))

var d = null

console.log(typeof (d))

var a = 5
var b = 2

console.log(a + b)

var result = a - b

console.log(result)

console.log(a * b)

console.log(a / b)

console.log(a % b)

a++

console.log(a)

a = a + b

console.log(a)

a--

console.log(a)

a += 3

console.log(a)

a = a + 3

console.log(a)

a -= 2

console.log(a)

a /= 5

console.log(a)

console.log(a ** 2)



console.log(a > b)

console.log(a == b)

console.log(a == c)

var comp = a === c

console.log(comp)


console.log(a != c)

console.log(a !== c)


console.log(a == c && a > b)

console.log(a == c || a > b)


var age = 10


if (age < 18) {
    console.log("Mineur")
} else if (age < 60) {
    console.log("Adulte")
} else {
    console.log("Vieux")
}

var sum = 0

for (var i = 0; i < t.length; i++) {
    //  console.log(i)
    //  console.log("le contenue de la case "+ i + " est " +t[i])

    sum = sum + t[i]

}

console.log(sum)

var t = [2, 4, 8, 7]

// for(var faycel in t){
//   console.log(t[faycel])
// }

var sum = 0

for (var fathi of t) {
    sum += fathi
}

console.log(sum)



var t = [2, 4, 8, 7]

// for(var faycel in t){
//   console.log(t[faycel])
// }

var sum = 0

for (var fathi of t) {
    sum += fathi
}

console.log(sum)



function Somme(a, b) {
    var res = a + b
    return res
}

console.log(Somme(2, 8))

var result = Somme(3, 9)

console.log(result)

console.log(Somme(2, 18))

console.log(Somme(22, 8))

function SayHello() {
    return "Bonjour"
}


for (var i = 1; i <= 10; i++) {
    console.log(SayHello())
}