
import { jsPDF } from "jspdf";

const formatCurrency = (amount) =>
    `INR ${Number(amount || 0).toLocaleString("en-IN")}`;

export const generateInvoice = (order) => {
    const doc = new jsPDF();

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    const left = 15;
    const right = pageWidth - 15;
    let y = 20;

    const addLine = (position) => {
        doc.setDrawColor(220, 220, 220);
        doc.line(left, position, right, position);
    };

    const checkPageSpace = (requiredSpace = 10) => {
        if (y + requiredSpace > pageHeight - 20) {
            doc.addPage();
            y = 20;
        }
    };

    const addLabelValue = (label, value) => {
        checkPageSpace(10);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text(label, left, y);

        doc.setFont("helvetica", "bold");
        doc.setTextColor(30, 30, 30);
        doc.text(String(value), right, y, { align: "right" });

        y += 8;
    };

    // Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(249, 115, 22);
    doc.text("QUICKEEE", left, y);

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text("ORDER INVOICE", right, y, { align: "right" });

    y += 12;
    addLine(y);
    y += 12;

    // Order Information
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(30, 30, 30);
    doc.text("Order Information", left, y);

    y += 9;

    addLabelValue("Order ID", order.orderId);
    addLabelValue(
        "Order Date",
        new Date(order.createdAt).toLocaleDateString("en-IN")
    );
    addLabelValue("Order Status", order.status);
    addLabelValue("Payment Method", order.paymentMethod.toUpperCase());

    y += 4;
    addLine(y);
    y += 12;

    // Delivery Address
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(30, 30, 30);
    doc.text("Delivery Address", left, y);

    y += 9;

    const addressLines = [
        order.address.name,
        `${order.address.house}, ${order.address.street}`,
        `${order.address.city}, ${order.address.state} - ${order.address.pincode}`,
        `Phone: ${order.address.phone}`,
    ];

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(90, 90, 90);

    addressLines.forEach((line) => {
        checkPageSpace(8);
        doc.text(String(line), left, y);
        y += 7;
    });

    y += 5;
    addLine(y);
    y += 12;

    // Products
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(30, 30, 30);
    doc.text("Purchased Items", left, y);

    y += 10;

    const drawTableHeader = () => {
        doc.setFillColor(249, 115, 22);
        doc.rect(left, y - 5, pageWidth - 30, 10, "F");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(9);
        doc.setTextColor(255, 255, 255);

        doc.text("Product", left + 3, y + 1);
        doc.text("Variant", 100, y + 1);
        doc.text("Qty", 133, y + 1, { align: "center" });
        doc.text("Price", right - 3, y + 1, { align: "right" });

        y += 12;
    };

    drawTableHeader();

    order.items.forEach((item) => {
        const productName = doc.splitTextToSize(item.name, 75);
        const rowHeight = Math.max(productName.length * 5, 10);

        checkPageSpace(rowHeight + 8);

        if (y === 20) {
            drawTableHeader();
        }

        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(50, 50, 50);

        doc.text(productName, left + 3, y);
        doc.text(String(item.variant || "-"), 100, y);
        doc.text(String(item.quantity), 133, y, { align: "center" });

        doc.text(
            formatCurrency(item.price * item.quantity),
            right - 3,
            y,
            { align: "right" }
        );

        y += rowHeight + 4;
        addLine(y);
        y += 6;
    });

    // Price Summary
    y += 5;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(30, 30, 30);
    doc.text("Price Summary", left, y);

    y += 10;

    addLabelValue("Total MRP", formatCurrency(order.price.totalMRP));
    addLabelValue(
        "Product Discount",
        `- ${formatCurrency(order.price.productDiscount)}`
    );
    addLabelValue(
        "Coupon Discount",
        `- ${formatCurrency(order.price.couponDiscount)}`
    );
    addLabelValue(
        "Delivery Fee",
        formatCurrency(order.price.deliveryFee)
    );

    y += 3;
    addLine(y);
    y += 10;

    checkPageSpace(20);

    doc.setFillColor(255, 247, 237);
    doc.roundedRect(left, y - 6, pageWidth - 30, 18, 2, 2, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(30, 30, 30);
    doc.text("Amount Payable", left + 3, y + 5);

    doc.setTextColor(249, 115, 22);
    doc.text(
        formatCurrency(order.price.amountPayable),
        right - 3,
        y + 5,
        { align: "right" }
    );

    // Footer
    const footerY = pageHeight - 15;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(130, 130, 130);
    doc.text(
        "Thank you for shopping with Quickeee!",
        pageWidth / 2,
        footerY,
        { align: "center" }
    );

    doc.save(`Quickeee-Invoice-${order.orderId}.pdf`);
};
