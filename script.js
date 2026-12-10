
/* --------------------------------
   1. Select the required elements
--------------------------------- */

const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

const prices = document.querySelectorAll(".price");
const billingUnits = document.querySelectorAll(".billing-unit");


/* --------------------------------
   2. Format prices in Indian Rupees
--------------------------------- */

const currencyFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
});


/* --------------------------------
   3. Update the billing period
--------------------------------- */

function setBillingPeriod(period) {

    // Update every plan's price
    prices.forEach((price) => {

        const amount = Number(price.dataset[period]);

        price.textContent = currencyFormatter.format(amount);

    });


    // Update the billing labels
    billingUnits.forEach((unit) => {

        unit.textContent =
            period === "monthly" ? "per month" : "per year";

    });


    // Update the selected button
    const isMonthly = period === "monthly";

    monthlyButton.classList.toggle("active", isMonthly);
    yearlyButton.classList.toggle("active", !isMonthly);


    // Update accessibility states
    monthlyButton.setAttribute("aria-pressed", String(isMonthly));
    yearlyButton.setAttribute("aria-pressed", String(!isMonthly));

}


/* --------------------------------
   4. Handle button interactions
--------------------------------- */

monthlyButton.addEventListener("click", () => {
    setBillingPeriod("monthly");
});

yearlyButton.addEventListener("click", () => {
    setBillingPeriod("yearly");
});


/* --------------------------------
   5. Set the default billing period
--------------------------------- */

setBillingPeriod("monthly");
