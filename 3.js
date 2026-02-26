function averagePrice(products) {
    if (products.length === 0) return 0;

    let total = products.reduce((sum, item) => sum + item.price, 0);
    return total / products.length;
}

const items = [
    { product: 'apple', price: 50 },
    { product: 'banana', price: 30 },
    { product: 'orange', price: 40 }
];

console.log('Средняя цена:', averagePrice(items));