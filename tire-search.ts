import productsData = require('./data/product_data.json')

interface Product {
    id: string;
    name: string;
    slug: string;
    width: number;
    aspectRatio: number;
    diameter: number;
    brand: string;
    season: string;
    model: string;
    price: number;
    currency: string;
    quantityAvailable: number;
}

interface TireSize {
    width: number;
    aspectRatio: number;
    diameter: number;
}

interface Attribute {
    brand?: string;
    season?: string;
    model?: string;
    quantityAvailable?: number;
}

function filterProducts(products: Product[], filterCriteria: Attribute) {

    console.log(`Filtering products ...`);

    const filteredProducts = products.filter(product =>
        (!filterCriteria.brand || product.brand === filterCriteria.brand) &&
        (!filterCriteria.season || product.season === filterCriteria.season) &&
        (!filterCriteria.model || product.model === filterCriteria.model) &&
        (filterCriteria.quantityAvailable == undefined || product.quantityAvailable >= filterCriteria.quantityAvailable)
    );

    return filteredProducts;
}

function searchProducts(searchCriteria: TireSize[], products: Product[]) {
    const filterCriteria: any = [
        { brand: "Bridgestone", season: "Summer", quantityAvailable: 2 },
        { brand: "Continental", season: "All-Season" },
        { brand: "Michelin", season: "Winter", model: "Alpin 6", quantityAvailable: 4 }] //test cases for filtering products based on brand ,season model and quantityAvailable
        
    for (const [index, criteria] of searchCriteria.entries()) {
        const filteredProducts = products.filter(product =>
            product.width === criteria.width &&
            product.aspectRatio === criteria.aspectRatio &&
            product.diameter === criteria.diameter && product.quantityAvailable > 0
        );

        if (filteredProducts.length === 0) {
            console.log(`No products found for size ${criteria.width}/${criteria.aspectRatio}R${criteria.diameter}.`);
            continue;
        }

        console.log(`Results for ${criteria.width}/${criteria.aspectRatio}R${criteria.diameter}:`, filteredProducts);

        const filtered = filterProducts(filteredProducts, filterCriteria[index]);
        if (filtered.length === 0) {
            console.log(`No filtered results for ${criteria.width}/${criteria.aspectRatio}R${criteria.diameter}. Please try different search criteria.`);
            continue;
        }

        console.log( `Filtered Results for ${criteria.width}/${criteria.aspectRatio}R${criteria.diameter}:` , filtered);
    }

}


function main() {
    console.log("Tire Search and Filter Application");
    const products: Product[] = productsData;
    const searchCriteria = [ //test cases for initial search 
        { width: 205, aspectRatio: 55, diameter: 16, },
        { width: 225, aspectRatio: 45, diameter: 17 },
        { width: 225, aspectRatio: 45, diameter: 17 }];

    searchProducts(searchCriteria, products);

}

main();