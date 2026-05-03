// 1-Topshiriq

// interface Profile {
//   username: string;
//   bio: string;
//   avatarUrl?: string;
// }

// const getAvatar = (profile: Profile): string => {
//   return profile.avatarUrl ?? "default.png";
// };

// // console.log(getAvatar({ username: "ali", bio: "developer" }));
// console.log(
//   getAvatar({ username: "vali", bio: "designer", avatarUrl: "vali.png" }),
// );

// 2-TOPSHIRIQ

// interface Config {
//   readonly host: string;
//   readonly port: number;
// }

// const config: Config = {
//   host: "localhost",
//   port: 3000,
// };
// config.host = "example.com";

// 3-TOPSHIRIQ

type Status = "pending" | "active" | "inactive";

const getStatus = (status: Status): string => {
  switch (status) {
    case "pending":
      return "Kutilmoqda";
    case "active":
      return "Faol";
    case "inactive":
      return "Nofaol";
    default:
      const _exhaustiveCheck: never = status;
      return _exhaustiveCheck;
  }
};

// console.log(getStatus("pending"));
// console.log(getStatus("active"));
// console.log(getStatus("inactive"));

// 4-TOPSHIRIQ

// const getUserInfo = (): [string, number] => {
//   return ["Ali Karimov", 25];
// };

// const [name, age] = getUserInfo();

// console.log(name);
// console.log(age);

// 5-TOPSHIRIQ

// type Day =
//   | "Monday"
//   | "Tuesday"
//   | "Wednesday"
//   | "Thursday"
//   | "Friday"
//   | "Saturday"
//   | "Sunday";

// const isWeekend = (day: Day): boolean => {
//   return day === "Saturday" || day === "Sunday";
// };
// console.log(isWeekend("Saturday"));
// console.log(isWeekend("Monday"));

// 6-TOPSHIRIQ

// const getFirst = <T>(arr: T[]): T | null => arr[0] ?? null;

// console.log(getFirst([10, 20, 30]));
// console.log(getFirst(["ali", "vali"]));
// console.log(getFirst([]));

// 7-TOPSHIRIQ

// interface User {
//   name: string;
//   email: string;
//   age: number;
// }

// const updateUser = (user: User, updates: Partial<User>): User => {
//   return { ...user, ...updates };
// };

// const user = { name: "Ali", email: "ali@mail.com", age: 22 };

// console.log(updateUser(user, { age: 23 }));

// 8-TOPSHIRIQ

// const wordCount = (words: string[]): Record<string, number> => {
//   const result: Record<string, number> = {};

//   for (const word of words) {
//     result[word] = (result[word] ?? 0) + 1;
//   }
//   return result;
// };
// console.log(wordCount(["ali", "vali", "ali", "ali"]));

// 9-TOPSHIRIQ

// class Pair<T, U> {
//   constructor(
//     public first: T,
//     public second: U,
//   ) {}

//   swap(): Pair<U, T> {
//     return new Pair(this.second, this.first);
//   }
// }
// const pair = new Pair("salom", 42);
// const swapped = pair.swap();
// console.log(swapped);

// 10-TOPSHIRIQ

// interface Animal {
//   name: string;
//   sound: string;
// }

// interface Pet extends Animal {
//   owner: string;
// }

// const describePet = (pet: Pet): string => {
//   return `${pet.owner}ning ${pet.name} isimli uy hayvoni bor, u ${pet.sound} deydi`;
// };

// console.log(describePet({ name: "Mitti", sound: "miyov", owner: "Aziz" }));

// 11-TOPSHIRIQ

// interface Flyable {
//   fly(): string;
// }

// interface Swimmable {
//   swim(): string;
// }

// class Duck implements Flyable, Swimmable {
//   fly(): string {
//     return "Men uchyapman!";
//   }

//   swim(): string {
//     return "Men suzayapman!";
//   }
// }

// const duck = new Duck();

// console.log(duck.fly());
// console.log(duck.swim());

// 12-TOPSHIRIQ

// interface Product {
//   id: number;
//   name: string;
//   price: number;
//   description: string;
//   category: string;
// }

// type ProductPreview = Pick<Product, "name" | "price">;

// const preview: ProductPreview = {
//   name: "Kitob",
//   price: 25000,
// };

// 13-TOPSHIRIQ

// interface Product {
//   id: number;
//   name: string;
//   price: number;
//   description: string;
//   category: string;
// }

// type NewProduct = Omit<Product, "id">;

// let nextId = 1;

// const creatProduct = (product: NewProduct): Product => {
//   return {
//     id: nextId++,
//     ...product,
//   };
// };

// console.log(
//   creatProduct({
//     name: "Daftar",
//     price: 5000,
//     description: "...",
//     category: "Kantselyariya",
//   }),
// );

// 14-TOPSHIRIQ

interface Car {
  brand: string;
  speed: number;
}

interface Bike {
  brand: string;
  gears: number;
}

function isCar(vehicle: Car | Bike): vehicle is Car {
  return (vehicle as Car).speed !== undefined;
}

function describe(vehicle: Car | Bike) {
  if (isCar(vehicle)) {
    console.log(`Mashina: ${vehicle.brand}, tezlik: ${vehicle.speed}`);
  } else {
    console.log(`Velosiped: ${vehicle.brand}, viteslar: ${vehicle.gears}`);
  }
}

describe({ brand: "BMW", speed: 220 });
describe({ brand: "BMX", gears: 18 });
