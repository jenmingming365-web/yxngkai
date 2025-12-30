const receipt = JSON.parse(localStorage.getItem("receipt"));

if (!receipt) {
  alert("No receipt found");
  location.href = "index.html";
}

// Fill data
document.getElementById("invoiceId").innerText = receipt.id;
document.getElementById("player").innerText = receipt.player;
document.getElementById("userId").innerText = receipt.userId;
document.getElementById("zoneId").innerText = receipt.zoneId;
document.getElementById("package").innerText = receipt.package;
document.getElementById("amount").innerText = receipt.amount;
document.getElementById("payment").innerText = receipt.payment;
document.getElementById("time").innerText = receipt.time;

// Generate KHQR-style QR (visual demo)
new QRCode(document.getElementById("qrcode"), {
  text: `KHQR|${receipt.payment}|${receipt.amount}|${receipt.id}`,
  width: 200,
  height: 200
});
