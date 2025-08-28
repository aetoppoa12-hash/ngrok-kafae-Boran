function order(name, price) {
  alert(`คุณสั่ง ${name} ราคา ${price} บาท`);

  // ตัวอย่าง POST ไป server
  fetch("/linepay-webhook", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      transactionStatus: "SUCCESS",
      userId: "U1234567890", // ใส่ userId จริงจาก LINE
      product: name,
      price: price
    })
  })
  .then(res => console.log("Server response:", res.status))
  .catch(err => console.error(err));
}