import { Product } from "@/types";
import NoResults from "./ui/no-results";
import ProductCard from "./ui/product-card";

interface ProductListProps {
    title: string;
    items: Product[]
}

const ProductList: React.FC<ProductListProps> = ({
    title,
    items
}) => {
    return ( 
        <div className="space-y-4">
            <div className='flex justify-between items-center'>
                <h3 className="font-bold text-xl my-6">{title}</h3>
                <a className="text-base my-6 border-b-2 border-b-zinc-800 py-1">Lihat Semua Produk</a>
            </div>
            {items.length === 0 && <NoResults />}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.map((item) => (
                <ProductCard key={item.id} data={item} />
            ))}
            </div>
        </div>
     );
}
 
export default ProductList;