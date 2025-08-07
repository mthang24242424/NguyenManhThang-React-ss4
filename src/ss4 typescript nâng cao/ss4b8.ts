type Product2 = {
    readonly id: string,
    name: string,
    price: number
}

type OrderItem = {
   product: Product2,
   quantity: number 
}

type Order = {
    orderId: string,
    customerName: string,
    items: OrderItem[],
    note?: string
}

let order: Order = {
    orderId: "#ORD001",
    customerName: "Nguyễn Văn A",
    items: [
        {
            product: {
                id: "A001",
                name: "Áo sơ mi",
                price: 250000
            },
            quantity: 2
        },
        {
            product: {
                id: "Q001",
                name: "Quần tây",
                price: 400000
            },
            quantity: 1
        },
    ],
    note: "Giao sau 18h"
}

const calculateOrderTotal = (order: Order):number =>{
    let total = 0;
    for (const item of order.items) {
        total += item.product.price * item.quantity;
    }
    return total;
}

const printOrder = (order: Order): void => {
    console.log(`Đơn hàng: ${order.orderId}`);
    console.log(`Khách hàng: ${order.customerName}`);
    console.log("Sản phẩm:");
    for (const item of order.items) {
        const name = item.product.name;
        const quantity = item.quantity;
        const totalPrice = item.product.price * quantity;
        console.log(`- ${name} x ${quantity} -> ${totalPrice} VND`);
    }
    console.log(`Tổng cộng: ${calculateOrderTotal(order)} VND`);
    if (order.note) {
        console.log(`Ghi chú: ${order.note}`);
    }
}

printOrder(order);