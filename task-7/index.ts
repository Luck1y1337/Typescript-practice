interface Asos {
  id: number;
  nom: string;
}

interface Kengaytma extends Asos {
  tavsif: string;
}

let k1: Kengaytma = {
  id: 1,
  nom: "Telefon",
  tavsif: "Yangi telefon"
};

console.log(k1);
