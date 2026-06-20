#Generics

function getNumber(arr: number[]): number {
    return arr[0];
}

function getString(arr: string[]): string {
    return arr[0];
}

It becomes unmaintainable at scale.

interface ApiResponse<T> {
    data: T;
    status: number;
}

......>
Now this becomes reusable across all APIs:

type User = { id: number; name: string };

const userResponse: ApiResponse<User> = {
    data: { id: 1, name: "Alice" },
    status: 200
};
type Product = { id: number; price: number };

const productResponse: ApiResponse<Product> = {
    data: { id: 101, price: 99 },
    status: 200
}; —fully type-safe in both cases.

@ This is powerful beacuse: 
1. Reusability
2. Type safety
3. Scalability