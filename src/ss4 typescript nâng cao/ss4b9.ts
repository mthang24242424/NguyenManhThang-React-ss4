interface Product3  {
    readonly id: string,
    name: string,
    price: number,
}

interface OrderItem3 {
    product: Product3,
    quantity: number,
    note?: string
}

interface Order3 {
    orderId: string, // đơn hàng id
    customerName: string,
    items: OrderItem3[],
    deliveryAddress: string,
    isPaid: boolean
}

interface Invoice {
    invoiceId: string, // hóa đơn id
    orders: Order3[],
    createAt: Date
}

const calculateInvoiceTotal = (invoice: Invoice): number => {
    let total = 0;
    for (const order of invoice.orders) {
        for (const item of order.items) {
            total += item.product.price * item.quantity;
        }
    }
    return total;
};

const getUnpaidOrders = (invoice: Invoice): Order3[] => {
    const unpaidOrders: Order3[] = [];
    for (const order of invoice.orders) {
        if (!order.isPaid) {
            unpaidOrders.push(order);
        }
    }
    return unpaidOrders;
};

const printInvoice = (invoice: Invoice): void => {
    const createdDate = invoice.createAt.toISOString().split("T")[0];
    console.log(`HÓA ĐƠN: #${invoice.invoiceId} - Ngày tạo: ${createdDate}`);
    console.log("\n------------------------------");

    for (const order of invoice.orders) {
        console.log(`\nĐƠN HÀNG: #${order.orderId} - ${order.customerName}`);

        for (const item of order.items) {
            const itemName = item.product.name;
            const quantity = item.quantity;
            const price = item.product.price;
            const noteText = item.note ? ` (note: ${item.note})` : "";
            const totalPrice = price * quantity;

            console.log(`- ${itemName} × ${quantity} → ${price} VND${noteText}`);
        }

        let orderTotal = 0;
        for (const item of order.items) {
            orderTotal += item.product.price * item.quantity;
        }

        console.log(`\nTổng đơn: ${orderTotal.toLocaleString()} VND`);
        console.log(`\nTrạng thái: ${order.isPaid ? "ĐÃ THANH TOÁN" : "CHƯA THANH TOÁN"}`);
    }

    const grandTotal = calculateInvoiceTotal(invoice);
    console.log(`\n>> Tổng cộng hóa đơn: ${grandTotal.toLocaleString()} VND`);
};

let invoice: Invoice = {
    invoiceId: "INV001",
    createAt: new Date("2024-05-14"),
    orders: [
        {
            orderId: "ORD001",
            customerName: "Nguyễn Văn A",
            deliveryAddress: "Hà Nội",
            isPaid: true,
            items: [
                { product: { id: "P1", name: "Áo sơ mi", price: 500_000 }, quantity: 2 },
                { product: { id: "P2", name: "Quần jean", price: 400_000 }, quantity: 1 }
            ]
        },
        {
            orderId: "ORD002",
            customerName: "Trần Thị B",
            deliveryAddress: "TP.HCM",
            isPaid: false,
            items: [
                { product: { id: "P3", name: "Váy hoa", price: 700_000 }, quantity: 1, note: "size M" }
            ]
        }
    ]
};

printInvoice(invoice);
