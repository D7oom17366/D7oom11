const customerName =
    document.getElementById("customerName");

const customerAmount =
    document.getElementById("customerAmount");

const addCustomer =
    document.getElementById("addCustomer");


const unpaidList =
    document.getElementById("unpaidList");

const partialList =
    document.getElementById("partialList");

const paidList =
    document.getElementById("paidList");

const allCustomersList =
    document.getElementById("allCustomersList");


const unpaidTotal =
    document.getElementById("unpaidTotal");

const partialTotal =
    document.getElementById("partialTotal");

const paidTotal =
    document.getElementById("paidTotal");


const allCustomersTotal =
    document.getElementById("allCustomersTotal");

const unpaidCustomersTotal =
    document.getElementById("unpaidCustomersTotal");

const partialCustomersTotal =
    document.getElementById("partialCustomersTotal");

const paidCustomersTotal =
    document.getElementById("paidCustomersTotal");



/* =========================
   LOAD DATA
========================= */

let customers =
    JSON.parse(
        localStorage.getItem("D7oomCustomers")
    ) || [];



/* =========================
   SAVE DATA
========================= */

function saveCustomers() {

    localStorage.setItem(
        "D7oomCustomers",
        JSON.stringify(customers)
    );

}



/* =========================
   DISPLAY
========================= */

function displayCustomers() {

    unpaidList.innerHTML = "";
    partialList.innerHTML = "";
    paidList.innerHTML = "";
    allCustomersList.innerHTML = "";


    let unpaidSum = 0;
    let partialSum = 0;
    let paidSum = 0;


    let unpaidCount = 0;
    let partialCount = 0;
    let paidCount = 0;



    customers.forEach(function(customer, index) {


        /* =========================
           ALL CUSTOMERS
        ========================= */

        const allCard =
            createCustomerCard(
                customer,
                index,
                true
            );

        allCustomersList.appendChild(allCard);



        /* =========================
           UNPAID
        ========================= */

        if (customer.status === "unpaid") {

            unpaidCount++;

            unpaidSum += customer.amount;

            const card =
                createCustomerCard(
                    customer,
                    index,
                    false
                );

            unpaidList.appendChild(card);

        }



        /* =========================
           PARTIAL
        ========================= */

        else if (customer.status === "partial") {

            partialCount++;

            partialSum +=
                customer.amount -
                customer.paidAmount;

            const card =
                createCustomerCard(
                    customer,
                    index,
                    false
                );

            partialList.appendChild(card);

        }



        /* =========================
           PAID
        ========================= */

        else if (customer.status === "paid") {

            paidCount++;

            paidSum += customer.amount;

            const card =
                createCustomerCard(
                    customer,
                    index,
                    false
                );

            paidList.appendChild(card);

        }

    });



    /* TOTALS */

    unpaidTotal.textContent =
        unpaidSum + " ريال";

    partialTotal.textContent =
        partialSum + " ريال";

    paidTotal.textContent =
        paidSum + " ريال";


    allCustomersTotal.textContent =
        customers.length;

    unpaidCustomersTotal.textContent =
        unpaidCount;

    partialCustomersTotal.textContent =
        partialCount;

    paidCustomersTotal.textContent =
        paidCount;



    /* EMPTY */

    if (unpaidList.children.length === 0) {

        unpaidList.innerHTML =
            '<div class="empty">لا يوجد عملاء هنا</div>';

    }


    if (partialList.children.length === 0) {

        partialList.innerHTML =
            '<div class="empty">لا يوجد عملاء هنا</div>';

    }


    if (paidList.children.length === 0) {

        paidList.innerHTML =
            '<div class="empty">لا يوجد عملاء هنا</div>';

    }


    if (allCustomersList.children.length === 0) {

        allCustomersList.innerHTML =
            '<div class="empty">لم تتم إضافة أي عميل بعد</div>';

    }

}



/* =========================
   CREATE CUSTOMER CARD
========================= */

function createCustomerCard(
    customer,
    index,
    allCustomers
) {

    const card =
        document.createElement("div");

    card.className = "customer";


    const info =
        document.createElement("div");

    info.className =
        "customer-info";


    const name =
        document.createElement("div");

    name.className =
        "customer-name";

    name.textContent =
        customer.name;


    const amount =
        document.createElement("div");

    amount.className =
        "customer-amount";



    /* TEXT */

    if (customer.status === "unpaid") {

        amount.textContent =
            "المطلوب: " +
            customer.amount +
            " ريال";

    }


    else if (customer.status === "partial") {

        amount.innerHTML =
            "المبلغ الأصلي: " +
            customer.amount +
            " ريال<br>" +

            "دفع: " +
            customer.paidAmount +
            " ريال<br>" +

            "المتبقي: " +
            (
                customer.amount -
                customer.paidAmount
            ) +
            " ريال";

    }


    else {

        amount.textContent =
            "تم دفع: " +
            customer.amount +
            " ريال";

    }



    info.appendChild(name);

    info.appendChild(amount);



    /* STATUS */

    const status =
        document.createElement("span");

    status.className =
        "status " +
        customer.status;


    if (customer.status === "unpaid") {

        status.textContent =
            "لم يدفع";

    }


    else if (customer.status === "partial") {

        status.textContent =
            "دفع جزء";

    }


    else {

        status.textContent =
            "دفع كامل";

    }


    info.appendChild(status);


    card.appendChild(info);



    /* =========================
       ALL CUSTOMERS
    ========================= */

    if (allCustomers) {

        return card;

    }



    /* ACTIONS */

    const actions =
        document.createElement("div");

    actions.className =
        "customer-actions";



    /* =========================
       UNPAID BUTTONS
    ========================= */

    if (customer.status === "unpaid") {


        /* ADD DEBT */

        const addDebt =
            createButton(
                "＋ زيادة المبلغ",
                "add-debt-btn"
            );

        addDebt.onclick =
            function() {

                addDebtToCustomer(index);

            };


        actions.appendChild(addDebt);



        /* PARTIAL */

        const partial =
            createButton(
                "دفع جزء",
                "partial-btn"
            );

        partial.onclick =
            function() {

                payPartial(index);

            };


        actions.appendChild(partial);



        /* PAID */

        const pay =
            createButton(
                "تم الدفع",
                "pay-btn"
            );

        pay.onclick =
            function() {

                markAsPaid(index);

            };


        actions.appendChild(pay);



        /* DELETE */

        const del =
            createButton(
                "حذف",
                "delete-btn"
            );

        del.onclick =
            function() {

                deleteCustomer(index);

            };


        actions.appendChild(del);

    }



    /* =========================
       PARTIAL BUTTONS
    ========================= */

    else if (customer.status === "partial") {


        /* PAY MORE */

        const partial =
            createButton(
                "دفع جزء",
                "partial-btn"
            );

        partial.onclick =
            function() {

                payPartial(index);

            };


        actions.appendChild(partial);



        /* COMPLETE */

        const pay =
            createButton(
                "تم الدفع",
                "pay-btn"
            );

        pay.onclick =
            function() {

                markAsPaid(index);

            };


        actions.appendChild(pay);



        /* DELETE */

        const del =
            createButton(
                "حذف",
                "delete-btn"
            );

        del.onclick =
            function() {

                deleteCustomer(index);

            };


        actions.appendChild(del);

    }



    /* =========================
       PAID BUTTON
    ========================= */

    else if (customer.status === "paid") {


        const newDebt =
            createButton(
                "＋ مديونية جديدة",
                "add-debt-btn"
            );

        newDebt.onclick =
            function() {

                addNewDebt(index);

            };


        actions.appendChild(newDebt);

    }



    card.appendChild(actions);


    return card;

}



/* =========================
   CREATE BUTTON
========================= */

function createButton(
    text,
    className
) {

    const button =
        document.createElement("button");

    button.textContent = text;

    button.className =
        "action-btn " +
        className;

    return button;

}



/* =========================
   ADD CUSTOMER
========================= */

addCustomer.onclick =
    function() {

        const name =
            customerName.value.trim();

        const amount =
            Number(
                customerAmount.value
            );


        if (
            name === "" ||
            !amount ||
            amount <= 0
        ) {

            alert(
                "⚠️ اكتب اسم العميل والمبلغ بشكل صحيح"
            );

            return;

        }


        customers.push({

            name: name,

            amount: amount,

            paidAmount: 0,

            status: "unpaid"

        });


        saveCustomers();

        displayCustomers();


        customerName.value = "";

        customerAmount.value = "";

    };



/* =========================
   PAY FULL
========================= */

function markAsPaid(index) {

    customers[index].paidAmount =
        customers[index].amount;

    customers[index].status =
        "paid";


    saveCustomers();

    displayCustomers();

}



/* =========================
   PAY PARTIAL
========================= */

function payPartial(index) {

    const customer =
        customers[index];


    const remaining =
        customer.amount -
        customer.paidAmount;


    const value =
        Number(
            prompt(
                "كم المبلغ الذي دفعه العميل الآن؟\n\nالمتبقي: " +
                remaining +
                " ريال"
            )
        );


    if (
        !value ||
        value <= 0
    ) {

        return;

    }


    if (value > remaining) {

        alert(
            "⚠️ المبلغ أكبر من المبلغ المتبقي"
        );

        return;

    }


    customer.paidAmount += value;


    if (
        customer.paidAmount >=
        customer.amount
    ) {

        customer.paidAmount =
            customer.amount;

        customer.status =
            "paid";

    }

    else {

        customer.status =
            "partial";

    }


    saveCustomers();

    displayCustomers();

}



/* =========================
   ADD DEBT TO UNPAID
========================= */

function addDebtToCustomer(index) {

    const customer =
        customers[index];


    const value =
        Number(
            prompt(
                "كم المبلغ الإضافي؟"
            )
        );


    if (
        !value ||
        value <= 0
    ) {

        return;

    }


    customer.amount += value;


    saveCustomers();

    displayCustomers();

}



/* =========================
   NEW DEBT FOR PAID
========================= */

function addNewDebt(index) {

    const customer =
        customers[index];


    const value =
        Number(
            prompt(
                "أدخل مبلغ المديونية الجديدة للعميل " +
                customer.name
            )
        );


    if (
        !value ||
        value <= 0
    ) {

        return;

    }


    customer.amount = value;

    customer.paidAmount = 0;

    customer.status = "unpaid";


    saveCustomers();

    displayCustomers();

}



/* =========================
   DELETE
========================= */

function deleteCustomer(index) {

    const customer =
        customers[index];


    const confirmDelete =
        confirm(
            "هل تريد حذف العميل:\n\n" +
            customer.name +
            "؟"
        );


    if (!confirmDelete) {

        return;

    }


    customers.splice(index, 1);


    saveCustomers();

    displayCustomers();

}



/* =========================
   LOAD
========================= */

displayCustomers();