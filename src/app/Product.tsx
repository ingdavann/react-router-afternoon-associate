import { useEffect, useState } from "react";
import type { ProductType } from "../types/productType";
import ProductCard from "../components/cards/ProductCard";


export default function Product() {
    const BASE_URL = "https://api.escuelajs.co/api/v1/"

    const [products, setProducts] = useState<ProductType[]>([]);

    useEffect(() => {
        fetch(`${BASE_URL}products`)
            .then(res => res.json())
            .then(data => setProducts(data))
    }, [])
    console.log(products);

  return (
    <div>
      <h2>Product List</h2>
      <div className="grid grid-cols-4 gap-3">
      {
        products.map(product => (
            <ProductCard
            key={product.id}
            id={product.id}
            title={product.title}
            description={product.description}
            price={product.price}
            images={product.images}
            category={product.category}
            />
        ))
      }
      </div>
    </div>
  )
}
