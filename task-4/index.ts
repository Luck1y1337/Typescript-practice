function chiqar(qiymat: string | number): string {
  if (typeof qiymat === "string") {
    return qiymat.toUpperCase();
  } else {
    let kopaytir = qiymat * 2;
    return kopaytir.toString();
  }
}

console.log(chiqar("salom"));
console.log(chiqar(5));
