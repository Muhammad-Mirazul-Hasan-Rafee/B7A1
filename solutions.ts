//............................ Problem 1 solution.....................

function filterEvenNumbers(arrNum: number[]) {
    return arrNum.filter(num => num % 2 === 0);
};

//............................ Problem 2 solution.....................

function reverseString(inputStr: string): string {
    let newString = "";
    for (let i = inputStr.length - 1; i >= 0; i--) {
        newString += inputStr[i];
    }
    return newString;
};

//............................ Problem 3 solution.....................
 type StringOrNumber = number | string;
 const checkType = (num: StringOrNumber) =>{
    if(typeof num === "number"){
       return "Number";
    }
    else{
        return "String" ;
    }
 };
 checkType('Rafee');

 //............................ Problem 4 solution.....................
const getProperty = <T> (info: T, key: keyof T) =>{
   return info[key];
};
const user = { id: 1, name: "John Doe", age: 21 };
getProperty(user, "name");


 //............................ Problem 5 solution.....................

interface Book {
    title: string;
    author: string;
    publishedYear: number;
};
const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
const toggleReadStatus =  (myBook : Book)=>{
    return{
        ...myBook,
        isRead: true,
    };
};

toggleReadStatus(myBook);


 //............................ Problem 6 solution.....................
class Person{
    name: string;
    age: number;

    constructor(name:string, age:number){
        this.name = name;
        this.age = age;
    };
};

// creating a subclass Student
class Student extends Person{
    grade: string;

    constructor(name: string, age: number, grade: string){
        super(name, age);
        this.grade = grade;
    };

    getDetails(): string{
           return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    };
};

const student = new Student("Alice", 20, "A");
student.getDetails();

 //............................ Problem 7 solution.....................

const getIntersection = (arr1: number[], arr2: number[]): number[] => {
    const newArr: number[] = [];

    for (let i = 0; i < arr1.length; i++) {
        if (arr2.includes(arr1[i])) {
            newArr.push(arr1[i]);
        }
    }
    return newArr;
};
getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);
