interface Foydalanuvchi {
  id: number;
  ism: string;
  faol: boolean;
}

let user1: Foydalanuvchi = {
  id: 1,
  ism: "Sardor",
  faol: true
};

let user2: Foydalanuvchi = {
  id: 2,
  ism: "Aziz",
  faol: false
};

console.log(user1);
console.log(user2);
