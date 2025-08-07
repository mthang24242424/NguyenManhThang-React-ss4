"use strict";
let listProduct = [
    {
        id: "1",
        name: "Áo sơ mi",
        price: 200,
        category: {
            id: "A01",
            name: "Thời trang nam"
        },
        discount: 0.9
    },
    {
        id: "2",
        name: "Áo dài",
        price: 100,
        category: {
            id: "A02",
            name: "Thời trang nữ"
        },
    },
    {
        id: "3",
        name: "Áo khoác",
        price: 300,
        category: {
            id: "A03",
            name: "All"
        },
        discount: 0.95
    }
];
const getFinalPrice = (product) => {
    if (product.discount) {
        product.price = product.price * product.discount;
    }
    return product.price;
};
const printProductInfo = (product) => {
    console.log(`Tên: ${product.name}
Giá gốc: ${product.price}
Giá sau giảm: ${getFinalPrice(product)}
Danh mục: ${product.category.name}`);
};
printProductInfo(listProduct[0]);
printProductInfo(listProduct[1]);
printProductInfo(listProduct[2]);
