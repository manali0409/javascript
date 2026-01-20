function invoicegenrate() {

    const name = document.getElementById("cname").value;
    const type = document.getElementById("ptype").value;
    const productname = document.getElementById("pname").value;
    const quantity = document.getElementById("pq").value;
    const prize = document.getElementById("pprize").value;
    const CGST = document.getElementById("cgst").value;
    const SGST = document.getElementById("sgst").value;

    // Calculate total
    const totalPrice = (parseFloat(prize) * parseInt(quantity)) + parseFloat(CGST) + parseFloat(SGST);

    // Use jsPDF to create the PDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Invoice", 90, 20);

    doc.setFontSize(12);
    doc.text(`Customer Name: ${name}`, 20, 40);
    doc.text(`Product Type: ${type}`, 20, 50);
    doc.text(`Product Name: ${productname}`, 20, 60);
    doc.text(`Quantity: ${quantity}`, 20, 70);
    doc.text(`Product Price (₹): ${prize}`, 20, 80);
    doc.text(`CGST (₹): ${CGST}`, 20, 90);
    doc.text(`SGST (₹): ${SGST}`, 20, 100);
    doc.text(`-----------------------------`, 20, 110);
    doc.text(`Total Amount (₹): ${totalPrice}`, 20, 120);

    // Save the PDF
    doc.save("invoice.pdf");
}
