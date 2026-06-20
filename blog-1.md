#any:
When we use any, we are essentially telling TypeScript: “Stop checking this value. I’ll handle it.”

That sounds flexible, but it removes all safety guarantees. 

let info: any;

info = "rafee";
info.toFixed(); //runtime crash but no error at compile time

=> TypeScript allows it because any disables checking entirely



#unknown:

let info: unknown;
info = "rafee";
 info.toFixed(); // Error: Object is of type 'unknown'

TypeScript forces us to narrow the type before using it. Type narrowing is how TypeScript refines unknown into a specific type.

function printANum(param: unknown) {
    if (typeof param === "string") {
        console.log(param.toUpperCase()); //  safe
    }
};



