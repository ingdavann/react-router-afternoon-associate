export type ProductType = {
    id: number;
    title: string;
    description: string;
    price: number;
    images: string[];
    category: CategoryType;
}

export type CategoryType = {
    id: number;
    name: string;
    image: string;
    slug: string;
}