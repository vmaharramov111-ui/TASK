let insan = {
    ad: "Kenan",
    soyad: "Memmedov",
    yas: 22
};

let keys = Object.keys(insan);

keys.unshift(25);

keys.pop();
keys.pop();

console.log(keys.length);

keys.unshift(30);

keys.pop();

let reqemler = keys.map(element => element + 40);

reqemler.forEach(element => {
    console.log(element);
});
