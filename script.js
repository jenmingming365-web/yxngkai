/**********************************************************
 * CONFIG (FRONTEND-ONLY)
 **********************************************************/
const BOT_TOKEN = "8571574417:AAGdL7S4h9Sem08_0opR-9PqRv22Q5fyYro";
const CHAT_ID = "-1003586309194";

/**********************************************************
 * DIAMOND STOCK
 **********************************************************/
const DIAMONDS_GLOBAL = [
  { name: "5 Diamonds", price: 0.20 },
  { name: "10 Diamonds", price: 0.40 },
  { name: "20 Diamonds", price: 0.75 },
  { name: "50 Diamonds", price: 1.20 },
  { name: "86 Diamonds", price: 1.49 },
  { name: "170 Diamonds", price: 2.99 },
  { name: "257 Diamonds", price: 3.99 },
  { name: "344 Diamonds", price: 4.99 },
  { name: "429 Diamonds", price: 5.99 },
  { name: "514 Diamonds", price: 6.99 },
  { name: "706 Diamonds", price: 8.99 },
  { name: "878 Diamonds", price: 10.99 },
  { name: "1000 Diamonds", price: 12.99 },
  { name: "1500 Diamonds", price: 17.99 },
  { name: "2000 Diamonds", price: 23.99 },
  { name: "2500 Diamonds", price: 28.99 },
  { name: "3000 Diamonds", price: 34.99 },
  { name: "4000 Diamonds", price: 45.99 },
  { name: "5000 Diamonds", price: 56.99 },
  { name: "Weekly Pass", price: 2.00 },
  { name: "Twilight Pass", price: 7.00 },
  { name: "Starlight Member", price: 12.00 }
];

const DIAMONDS_PH_MY_SG = [
  { name: "5 Diamonds", price: 0.18 },
  { name: "10 Diamonds", price: 0.35 },
  { name: "20 Diamonds", price: 0.70 },
  { name: "50 Diamonds", price: 1.10 },
  { name: "86 Diamonds", price: 1.39 },
  { name: "172 Diamonds", price: 2.79 },
  { name: "257 Diamonds", price: 3.69 },
  { name: "344 Diamonds", price: 4.59 },
  { name: "429 Diamonds", price: 5.49 },
  { name: "514 Diamonds", price: 6.39 },
  { name: "706 Diamonds", price: 8.49 },
  { name: "878 Diamonds", price: 10.49 },
  { name: "1000 Diamonds", price: 12.49 },
  { name: "1500 Diamonds", price: 16.99 },
  { name: "2000 Diamonds", price: 22.99 },
  { name: "2500 Diamonds", price: 27.99 },
  { name: "3000 Diamonds", price: 33.99 }
];

/**********************************************************
 * PAGE DETECTION
 **********************************************************/
function getDiamondStock() {
  return location.pathname.includes("ph-my-sg")
    ? DIAMONDS_PH_MY_SG
    : DIAMONDS_GLOBAL;
}

/**********************************************************
 * TOTAL SYSTEM (FIXED)
 **********************************************************/
let selectedDiamond = null;

const diamondList = document.getElementById("diamondList");
const totalAmount = document.getElementById("totalAmount");
const buyBtn = document.getElementById("buyNowBtn");

/* Render diamond packages */
if (diamondList) {
  getDiamondStock().forEach(pkg => {
    const div = document.createElement("div");
    div.className = "diamond-item";
    div.textContent = `${pkg.name} – $${pkg.price.toFixed(2)}`;

    div.onclick = () => {
      document
        .querySelectorAll(".diamond-item")
        .forEach(d => d.classList.remove("selected"));

      div.classList.add("selected");
      selectedDiamond = pkg;
      updateTotal();
    };

    diamondList.appendChild(div);
  });
}

/* Update total safely */
function updateTotal() {
  if (!selectedDiamond) {
    totalAmount.textContent = "$0.00";
    buyBtn.disabled = true;
    return;
  }

  totalAmount.textContent = `$${selectedDiamond.price.toFixed(2)}`;
  buyBtn.disabled = false;
}

/**********************************************************
 * CHECK ID (REAL API VERIFY)
 **********************************************************/
const checkIdBtn = document.getElementById("checkIdBtn");
const userIdInput = document.getElementById("userId");
const zoneIdInput = document.getElementById("zoneId");
const usernameDisplay = document.querySelector(".username-display");

checkIdBtn.addEventListener("click", async () => {
  const uid = userIdInput.value.trim();
  const zid = zoneIdInput.value.trim();

  if (!uid || !zid) {
    showError("❌ Please enter User ID and Zone ID");
    return;
  }

  usernameDisplay.textContent = "⏳ Checking player...";
  usernameDisplay.style.color = "#ffaa00";

  try {
    const res = await fetch(
      `/api/checkUser?user_id=${uid}&zone_id=${zid}`
    );

    if (!res.ok) {
      throw new Error("Network error");
    }

    const data = await res.json();

    // zttopup API format
    if (data.status === true && data.username) {
      usernameDisplay.textContent = `✅ Player Name: ${data.username}`;
      usernameDisplay.style.color = "#00c853";
    } else {
      showError("❌ Player not found");
    }
  } catch (err) {
    console.error(err);
    showError("❌ Unable to verify player. Try again.");
  }
});

function showError(msg) {
  usernameDisplay.textContent = msg;
  usernameDisplay.style.color = "#ff4d4f";
}


/**********************************************************
 * BUY NOW
 **********************************************************/
if (buyBtn) {
  buyBtn.onclick = () => {
    const payment = document.querySelector("input[name='payment']:checked");
    const agree = document.getElementById("agreeTerms").checked;

    if (!selectedDiamond || !payment || !agree || !usernameDisplay.dataset.player) {
      alert("Please complete all fields");
      return;
    }

    document.getElementById("qrTotal").textContent =
      `$${selectedDiamond.price.toFixed(2)}`;

    document.getElementById("paymentModal").style.display = "flex";
  };
}

/**********************************************************
 * PAYMENT CONFIRM
 **********************************************************/
const paidBtn = document.getElementById("paidBtn");

if (paidBtn) {
  paidBtn.onclick = async () => {

    /* ===============================
       BUILD RECEIPT OBJECT
    =============================== */
    const receipt = {
      id: "YK" + Date.now(),
      game: "Mobile Legend Top-Up | Yxng Kai – Topup",
      userId: userIdInput.value,
      zoneId: zoneIdInput.value,
      player: usernameDisplay.dataset.player,
      package: selectedDiamond.name,
      amount: selectedDiamond.price.toFixed(2),
      payment: document.querySelector("input[name='payment']:checked").value,
      status: "PAID",
      time: new Date().toLocaleString()
    };

    /* ===============================
       SAVE RECEIPT
    =============================== */
    localStorage.setItem("receipt", JSON.stringify(receipt));

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(receipt);
    localStorage.setItem("orders", JSON.stringify(orders));

    /* ===============================
       TELEGRAM MESSAGE (PUT HERE ✅)
    =============================== */
    const msg = `
🧾 *PAYMENT RECEIPT*
━━━━━━━━━━━━━━
🎮 Game: ${receipt.game}

👤 Player: ${receipt.player}
🆔 User ID: ${receipt.userId}
🌍 Zone ID: ${receipt.zoneId}

💎 Package: ${receipt.package}
💵 Amount: $${receipt.amount}
🏦 Payment: ${receipt.payment}

✅ Status: ${receipt.status}
🕒 Time: ${receipt.time}
`;

    try {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: msg,
          parse_mode: "Markdown"
        })
      });
    } catch (err) {
      console.error("Telegram error:", err);
    }

    /* ===============================
       REDIRECT TO RECEIPT
    =============================== */
    location.href = "receipt.html";
  };
}
/**********************************************************
 * TERMS MODAL
 **********************************************************/
const termsModal = document.getElementById("termsModal");
const agreeTerms = document.getElementById("agreeTerms");

document.querySelector(".terms-check a").onclick = e => {
  e.preventDefault();
  termsModal.style.display = "flex";
};

function closeTerms() {
  termsModal.style.display = "none";
}

agreeTerms.addEventListener("change", () => {
  buyBtn.disabled = !agreeTerms.checked || !selectedDiamond;
});
