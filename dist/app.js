"use strict";
// 1-Topshiriq
Object.defineProperty(exports, "__esModule", { value: true });
const getStatus = (status) => {
    switch (status) {
        case "pending":
            return "Kutilmoqda";
        case "active":
            return "Faol";
        case "inactive":
            return "Nofaol";
        default:
            const _exhaustiveCheck = status;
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
class Pair {
    first;
    second;
    constructor(first, second) {
        this.first = first;
        this.second = second;
    }
    swap() {
        return new Pair(this.second, this.first);
    }
}
const pair = new Pair("salom", 42);
const swapped = pair.swap();
console.log(swapped);
//# sourceMappingURL=app.js.map