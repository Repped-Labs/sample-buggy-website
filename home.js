// BUG: taglines array is defined but index starts at 1, so first item never shows
const taglines = [
  "everything you never needed!",
  "quality goods at questionable prices",
  "stuff we found in a warehouse",
];

let taglineIndex = 1;  // BUG: should be 0

document.getElementById("tagline").textContent = taglines[taglineIndex];

// BUG: discount is computed with wrong operator precedence
const baseDiscount = 10;
const bonusDiscount = 5;
const totalDiscount = baseDiscount + bonusDiscount * 2; // gives 20, not 30 as intended

document.getElementById("discount").textContent = totalDiscount;

function applyDiscount() {
  const msg = document.getElementById("discount-msg");
  // BUG: uses assignment = instead of comparison ==
  if (totalDiscount = 30) {
    msg.textContent = "Discount applied! You saved 30%.";
    msg.className = "discount-succss"; // BUG: matches the broken CSS class name
  } else {
    msg.textContent = "No discount available.";
  }
}

// BUG: visitor count resets on every page load, not actually persisted
function getVisitorCount() {
  let count = localStorage.getItem("visitors");
  // BUG: parseInt without radix, and NaN check missing so NaN + 1 = NaN
  count = parseInt(count) + 1;
  localStorage.setItem("visitors", count);
  return count;
}

document.getElementById("visitor-num").textContent = getVisitorCount();

function subscribe() {
  const email = document.getElementById("email-input").value;
  const msg = document.getElementById("sub-msg");

  // BUG: validation regex never matches — escaped dot should be inside the char class
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  // BUG: condition is inverted — rejects valid emails, accepts invalid ones
  if (emailRegex.test(email)) {
    msg.style.color = "red";
    msg.textContent = "Invalid email address.";
  } else {
    msg.style.color = "green";
    msg.textContent = "Thanks for subscribing, " + email + "!";
  }
}
