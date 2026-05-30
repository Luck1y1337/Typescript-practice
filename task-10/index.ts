type Natija = 
  | { holat: "ok"; qiymat: number }
  | { holat: "xato"; xabar: string };

function check(natija: Natija) {
  if (natija.holat === "ok") {
    return natija.qiymat;
  } else {
    return natija.xabar;
  }
}

let n1: Natija = { holat: "ok", qiymat: 100 };
let n2: Natija = { holat: "xato", xabar: "xatolik yuz berdi" };

console.log(check(n1));
console.log(check(n2));
