
// TRAIN DATABASE (Demo Data)

const trains = [
    {
        number: "12301",
        name: "Rajdhani Express",
        from: "Delhi",
        to: "Kolkata",
        departure: "16:50",
        arrival: "10:00",
        duration: "17h 10m",
        seats: 45,
        fares: {
            Sleeper: 650,
            "3AC": 1450,
            "2AC": 2100,
            "1AC": 3500
        }
    },
    {
        number: "12309",
        name: "Rajdhani Express",
        from: "Delhi",
        to: "Mumbai",
        departure: "16:55",
        arrival: "08:35",
        duration: "15h 40m",
        seats: 32,
        fares: {
            Sleeper: 700,
            "3AC": 1550,
            "2AC": 2300,
            "1AC": 3800
        }
    },
    {
        number: "12303",
        name: "Poorva Express",
        from: "Delhi",
        to: "Kolkata",
        departure: "17:40",
        arrival: "11:30",
        duration: "17h 50m",
        seats: 28,
        fares: {
            Sleeper: 550,
            "3AC": 1250,
            "2AC": 1850,
            "1AC": 3100
        }
    },
    {
        number: "12506",
        name: "North East Express",
        from: "Delhi",
        to: "Patna",
        departure: "07:40",
        arrival: "20:15",
        duration: "12h 35m",
        seats: 50,
        fares: {
            Sleeper: 400,
            "3AC": 950,
            "2AC": 1400,
            "1AC": 2400
        }
    },
    {
        number: "12394",
        name: "Sampoorna Kranti Express",
        from: "Delhi",
        to: "Patna",
        departure: "17:30",
        arrival: "06:05",
        duration: "12h 35m",
        seats: 20,
        fares: {
            Sleeper: 450,
            "3AC": 1000,
            "2AC": 1500,
            "1AC": 2600
        }
    },
    {
        number: "12213",
        name: "Duronto Express",
        from: "Kolkata",
        to: "Mumbai",
        departure: "08:20",
        arrival: "14:10",
        duration: "29h 50m",
        seats: 35,
        fares: {
            Sleeper: 800,
            "3AC": 1800,
            "2AC": 2700,
            "1AC": 4200
        }
    }
];


// SEARCH TRAINS

document.getElementById("searchBtn").addEventListener("click", searchTrains);

function searchTrains() {

    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;
    const date = document.getElementById("date").value;
    const selectedClass = document.getElementById("class").value;

    if (!from || !to || !date) {
        alert("Please fill all booking details!");
        return;
    }

    if (from === to) {
        alert("Source and destination cannot be the same!");
        return;
    }

    if (date < localDate) {
        alert("Please select a valid journey date!");
        return;
    }

    const results = trains.filter(train =>
        train.from === from && train.to === to
    );

    displayTrains(results, selectedClass);

    document.getElementById("results").scrollIntoView({
        behavior: "smooth"
    });
}


// DISPLAY TRAIN RESULTS

function displayTrains(results, selectedClass) {

    const trainList = document.getElementById("trainList");

    trainList.innerHTML = "";

    if (results.length === 0) {

        trainList.innerHTML = `
            <div class="no-trains">
                <i class="fa-solid fa-train"></i>
                <h3>No trains found!</h3>
                <p>Try another route.</p>
            </div>
        `;

        return;
    }

    results.forEach(train => {

        const fare = train.fares[selectedClass];

        const card = document.createElement("div");

        card.className = "train-card";

        card.innerHTML = `
            <div class="train-header">

                <div>
                    <h3>${train.name}</h3>
                    <p>Train No: ${train.number}</p>
                </div>

                <span class="availability">
                    ${train.seats} Seats Available
                </span>

            </div>

            <div class="train-details">

                <div>
                    <h2>${train.departure}</h2>
                    <p>${train.from}</p>
                </div>

                <div class="journey-duration">
                    <p>${train.duration}</p>
                    <i class="fa-solid fa-arrow-right"></i>
                </div>

                <div>
                    <h2>${train.arrival}</h2>
                    <p>${train.to}</p>
                </div>

            </div>

            <div class="train-footer">

                <div>
                    <p>Class: ${selectedClass}</p>
                    <h3>₹${fare}</h3>
                </div>

                <button class="seat-btn">
                    Select Seats
                    <i class="fa-solid fa-arrow-right"></i>
                </button>

            </div>
        `;

        card.querySelector(".seat-btn").addEventListener("click", () => {
            selectTrain(train, selectedClass);
        });

        trainList.appendChild(card);

    });
}


// TEMPORARY SEAT SELECTION HANDLER

// CURRENT BOOKING INFORMATION

let currentTrain = null;
let currentClass = "";
let selectedSeatNumbers = [];


// SELECT TRAIN

function selectTrain(train, selectedClass) {

    currentTrain = train;
    currentClass = selectedClass;

    selectedSeatNumbers = [];

    const seatSection = document.getElementById("seatSection");

    seatSection.style.display = "block";

    // Set coach according to selected class

    const coach = document.getElementById("coach");

    const coachNames = {
        Sleeper: ["S1", "S2", "S3"],
        "3AC": ["B1", "B2", "B3"],
        "2AC": ["A1", "A2"],
        "1AC": ["H1"]
    };

    coach.innerHTML = "";

    coachNames[selectedClass].forEach(name => {

        const option = document.createElement("option");

        option.value = name;
        option.textContent = `${selectedClass} - ${name}`;

        coach.appendChild(option);

    });

    document.getElementById("coachTitle").textContent =
        "Coach " + coach.value;

    generateSeats();

    seatSection.scrollIntoView({
        behavior: "smooth"
    });

}


// GENERATE SEAT LAYOUT

function generateSeats() {

    const seatLayout = document.getElementById("seatLayout");

    seatLayout.innerHTML = "";

    selectedSeatNumbers = [];

    // Demo booked seats

    const bookedSeats = [3, 8, 14, 22, 30];

    for (let i = 1; i <= 36; i++) {

        const seat = document.createElement("button");

        seat.className = "seat";
        seat.textContent = i;
        seat.type = "button";

        seat.dataset.seat = i;

        if (bookedSeats.includes(i)) {

            seat.classList.add("booked");
            seat.disabled = true;

        } else {

            seat.addEventListener("click", function () {

                toggleSeat(i, seat);

            });

        }

        seatLayout.appendChild(seat);

    }

    updateBookingSummary();

}


// SELECT OR DESELECT SEAT

function toggleSeat(seatNumber, seatElement) {

    const index = selectedSeatNumbers.indexOf(seatNumber);

    if (index !== -1) {

        selectedSeatNumbers.splice(index, 1);

        seatElement.classList.remove("selected");

    } else {

        if (selectedSeatNumbers.length >= 6) {

            alert("You can select a maximum of 6 seats!");

            return;

        }

        selectedSeatNumbers.push(seatNumber);

        seatElement.classList.add("selected");

    }

    updateBookingSummary();

}


// UPDATE FARE AND SELECTED SEATS

function updateBookingSummary() {

    const fare = currentTrain
        ? currentTrain.fares[currentClass]
        : 0;

    const total = fare * selectedSeatNumbers.length;

    document.getElementById("selectedSeats").textContent =
        selectedSeatNumbers.length > 0
            ? selectedSeatNumbers.join(", ")
            : "None";

    document.getElementById("totalFare").textContent =
        "₹" + total.toLocaleString("en-IN");

    document.getElementById("continueBtn").disabled =
        selectedSeatNumbers.length === 0;

}


// CHANGE COACH

document.getElementById("coach").addEventListener("change", function () {

    document.getElementById("coachTitle").textContent =
        "Coach " + this.value;

    generateSeats();

});


// CONTINUE TO PASSENGER DETAILS


// CONTINUE TO PASSENGER DETAILS

document.getElementById("continueBtn").addEventListener("click", function () {

    if (selectedSeatNumbers.length === 0) {
        alert("Please select at least one seat!");
        return;
    }

    generatePassengerForms();

    document.getElementById("passengerSection").style.display = "block";

    document.getElementById("passengerSection").scrollIntoView({
        behavior: "smooth"
    });

});


// GENERATE PASSENGER FORMS

function generatePassengerForms() {

    const container = document.getElementById("passengerForms");

    container.innerHTML = "";

    selectedSeatNumbers.forEach((seat, index) => {

        const card = document.createElement("div");

        card.className = "passenger-card";

        card.innerHTML = `
            <h3>Passenger ${index + 1} - Seat ${seat}</h3>

            <div class="passenger-grid">

                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text"
                        class="passenger-name"
                        placeholder="Enter full name"
                        maxlength="60"
                        required>
                </div>

                <div class="form-group">
                    <label>Age</label>
                    <input type="number"
                        class="passenger-age"
                        placeholder="Enter age"
                        min="1"
                        max="120"
                        required>
                </div>

                <div class="form-group">
                    <label>Gender</label>
                    <select class="passenger-gender" required>
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

            </div>
        `;

        container.appendChild(card);

    });

    updatePassengerSummary();

}


// UPDATE BOOKING SUMMARY

function updatePassengerSummary() {

    document.getElementById("summaryTrain").textContent =
        currentTrain.name + " (" + currentTrain.number + ")";

    document.getElementById("summaryRoute").textContent =
        currentTrain.from + " → " + currentTrain.to;

    document.getElementById("summaryCoach").textContent =
        document.getElementById("coach").value;

    document.getElementById("summarySeats").textContent =
        selectedSeatNumbers.join(", ");

    const fare =
        currentTrain.fares[currentClass] * selectedSeatNumbers.length;

    document.getElementById("summaryFare").textContent =
        "₹" + fare.toLocaleString("en-IN");

}


// CONFIRM PASSENGER DETAILS

document.getElementById("confirmDetailsBtn").addEventListener("click", function () {

    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();

    // Validate contact details
    if (!/^[6-9]\d{9}$/.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number!");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email address!");
        return;
    }

    // Collect passenger details
    const passengerCards = document.querySelectorAll(".passenger-card");

    const passengers = [];

    for (let i = 0; i < passengerCards.length; i++) {

        const card = passengerCards[i];

        const name = card.querySelector(".passenger-name").value.trim();
        const age = Number(card.querySelector(".passenger-age").value);
        const gender = card.querySelector(".passenger-gender").value;

        if (!name || age < 1 || age > 120 || !gender) {
            alert("Please enter valid details for all passengers!");
            return;
        }

        passengers.push({
            name: name,
            age: age,
            gender: gender,
            seat: selectedSeatNumbers[i]
        });
    }

    // Calculate total fare
    const fare = currentTrain.fares[currentClass] *
        selectedSeatNumbers.length;

    // Create booking object
    const bookingDetails = {

        train: currentTrain,

        travelClass: currentClass,

        coach: document.getElementById("coach").value,

        seats: selectedSeatNumbers,

        passengers: passengers,

        mobile: mobile,

        email: email,

        fare: fare,

        journeyDate: document.getElementById("date").value

    };

    // Save temporary booking
    sessionStorage.setItem(
        "pendingBooking",
        JSON.stringify(bookingDetails)
    );

    // Show payment section
    document.getElementById("paymentAmount").textContent =
        "₹" + fare.toLocaleString("en-IN");

    document.getElementById("paymentSection").style.display = "block";

    document.getElementById("paymentSection").scrollIntoView({
        behavior: "smooth"
    });

});




// DATE RESTRICTION

const dateInput = document.getElementById("date");

const today = new Date();

const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localDate;
dateInput.value = localDate;


// SWAP SOURCE AND DESTINATION

document.querySelector(".swap-icon").addEventListener("click", () => {

    const from = document.getElementById("from");
    const to = document.getElementById("to");

    const temp = from.value;

    from.value = to.value;
    to.value = temp;

});

// PAYMENT METHOD HANDLING

const paymentOptions = document.querySelectorAll(
    'input[name="payment"]'
);

const paymentInput = document.getElementById("paymentInput");

function updatePaymentField() {

    const method = document.querySelector(
        'input[name="payment"]:checked'
    ).value;

    if (method === "UPI") {

        paymentInput.innerHTML = `
            <label>UPI ID</label>
            <input type="text" id="paymentReference"
            placeholder="example@upi">
        `;

    } else if (method === "Card") {

        paymentInput.innerHTML = `
            <label>Card Number (Demo)</label>
            <input type="text" id="paymentReference"
            placeholder="Enter 16-digit card number"
            maxlength="19" inputmode="numeric">
        `;

    } else {

        paymentInput.innerHTML = `
            <label>Bank Name</label>
            <select id="paymentReference">
                <option value="">Select Bank</option>
                <option>SBI</option>
                <option>HDFC Bank</option>
                <option>ICICI Bank</option>
                <option>Axis Bank</option>
            </select>
        `;

    }

}

paymentOptions.forEach(option => {

    option.addEventListener("change", updatePaymentField);

});


// GENERATE BOOKING REFERENCE

function generatePNR() {

    return "RB" + Date.now().toString().slice(-10);

}


// COMPLETE DEMO PAYMENT

document.getElementById("payBtn").addEventListener("click", function () {

    const bookingText = sessionStorage.getItem("pendingBooking");

    if (!bookingText) {
        alert("Booking details not found. Please complete passenger details.");
        return;
    }

    const booking = JSON.parse(bookingText);

    const method = document.querySelector(
        'input[name="payment"]:checked'
    ).value;

    const reference = document.getElementById(
        "paymentReference"
    ).value.trim();

    if (!reference) {
        alert("Please enter your payment details.");
        return;
    }

    if (method === "UPI" &&
        !/^[\w.-]+@[\w.-]+$/.test(reference)) {

        alert("Please enter a valid demo UPI ID.");
        return;
    }

    if (method === "Card" &&
        !/^(?:\d{4}[- ]?){3}\d{4}$/.test(reference)) {

        alert("Please enter a valid 16-digit demo card number.");
        return;
    }

    if (method === "Net Banking" &&
        !["SBI", "HDFC Bank", "ICICI Bank", "Axis Bank"].includes(reference)) {

        alert("Please select a bank.");
        return;
    }

    // Simulated payment success

    const finalBooking = {
        ...booking,
        pnr: generatePNR(),
        paymentMethod: method,
        status: "Confirmed",
        bookingDate: new Date().toLocaleDateString("en-IN")
    };

    saveAndDisplayTicket(finalBooking);

});


// SAVE BOOKING AND DISPLAY TICKET

function saveAndDisplayTicket(booking) {

    let bookings = JSON.parse(
        localStorage.getItem("railbookBookings") || "[]"
    );

    bookings.push(booking);

    localStorage.setItem(
        "railbookBookings",
        JSON.stringify(bookings)
    );

    sessionStorage.removeItem("pendingBooking");
    sessionStorage.removeItem("pendingBooking");

    displayBookings();

    displayTicket(booking);

    displayTicket(booking);

}


// DISPLAY E-TICKET

function displayTicket(booking) {

    const ticketContent = document.getElementById("ticketContent");

    const passengersHTML = booking.passengers.map(passenger => `

        <tr>
            <td>${escapeHTML(passenger.name)}</td>
            <td>${passenger.age}</td>
            <td>${escapeHTML(passenger.gender)}</td>
            <td>${passenger.seat}</td>
        </tr>

    `).join("");

    ticketContent.innerHTML = `

        <div class="ticket-paper">

            <div class="ticket-heading">

                <div>
                    <h2><i class="fa-solid fa-train"></i> RailBook</h2>
                    <p>Electronic Railway Ticket</p>
                </div>

                <div class="pnr-box">
                    <p>Booking Reference</p>
                    <strong>${booking.pnr}</strong>
                </div>

            </div>

            <div class="ticket-body">

                <div class="ticket-route">

                    <div>
                        <h2>${escapeHTML(booking.train.from)}</h2>
                        <p>Departure: ${booking.train.departure}</p>
                    </div>

                    <i class="fa-solid fa-arrow-right"></i>

                    <div>
                        <h2>${escapeHTML(booking.train.to)}</h2>
                        <p>Arrival: ${booking.train.arrival}</p>
                    </div>

                </div>

                <div class="ticket-info-grid">

                    <div class="ticket-info">
                        <span>Train Name</span>
                        <strong>${escapeHTML(booking.train.name)}</strong>
                    </div>

                    <div class="ticket-info">
                        <span>Train Number</span>
                        <strong>${escapeHTML(booking.train.number)}</strong>
                    </div>

                    <div class="ticket-info">
                        <span>Travel Class</span>
                        <strong>${escapeHTML(booking.travelClass)}</strong>
                    </div>

                    <strong>${escapeHTML(booking.journeyDate || "-")}</strong>

                    <div class="ticket-info">
                        <span>Journey Date</span>
                        <strong>${document.getElementById("date").value}</strong>
                    </div>

                    <div class="ticket-info">
                        <span>Booking Date</span>
                        <strong>${booking.bookingDate}</strong>
                    </div>

                    <div class="ticket-info">
                        <span>Mobile</span>
                        <strong>${escapeHTML(booking.mobile)}</strong>
                    </div>

                    <div class="ticket-info">
                        <span>Payment Method</span>
                        <strong>${escapeHTML(booking.paymentMethod)}</strong>
                    </div>

                </div>

                <h3>Passenger Information</h3>

                <table class="ticket-passengers">

                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Gender</th>
                            <th>Seat</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${passengersHTML}
                    </tbody>

                </table>

                <div class="ticket-fare">
                    Total Paid: ₹${booking.fare.toLocaleString("en-IN")}
                </div>

                <p><strong>Status:</strong> ${booking.status}</p>

            </div>

        </div>

    `;

    document.getElementById("paymentSection").style.display = "none";

    document.getElementById("ticketSection").style.display = "block";

    document.getElementById("ticketSection").scrollIntoView({
        behavior: "smooth"
    });

}


// BASIC HTML ESCAPING FOR USER-ENTERED TEXT

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);

}


// PRINT / SAVE TICKET AS PDF

document.getElementById("printTicketBtn").addEventListener("click", function () {

    window.print();

});


// START NEW BOOKING

document.getElementById("newBookingBtn").addEventListener("click", function () {

    window.location.reload();

});

// ========================================
// PHASE 6: MY BOOKINGS
// ========================================


// DISPLAY ALL SAVED BOOKINGS

function displayBookings(filteredBookings = null) {

    const bookingList = document.getElementById("bookingList");

    const allBookings = JSON.parse(
        localStorage.getItem("railbookBookings") || "[]"
    );

    const bookingsToDisplay = filteredBookings !== null
        ? filteredBookings
        : allBookings.map((booking, index) => ({
            ...booking,
            originalIndex: index
        }));

    bookingList.innerHTML = "";

    // Check whether bookings exist

    if (bookingsToDisplay.length === 0) {

        bookingList.innerHTML = `
            <div class="no-bookings">
                <i class="fa-solid fa-ticket"></i>
                <h3>No Bookings Found</h3>
                <p>Your booking records will appear here.</p>
            </div>
        `;

        return;
    }

    // Create booking cards

    bookingsToDisplay.forEach(booking => {

        const card = document.createElement("div");

        card.className = "saved-booking-card";

        const status = booking.status || "Confirmed";

        card.innerHTML = `

            <h3>
                ${escapeHTML(booking.train.name)}
            </h3>

            <p>
                <strong>PNR:</strong>
                ${escapeHTML(booking.pnr)}
            </p>

            <p>
                <strong>Route:</strong>
                ${escapeHTML(booking.train.from)}
                → 
                ${escapeHTML(booking.train.to)}
            </p>

            <p>
                <strong>Journey Date:</strong>
                ${escapeHTML(booking.journeyDate || "-")}
            </p>

            <p>
                <strong>Coach:</strong>
                ${escapeHTML(booking.coach)}
            </p>

            <p>
                <strong>Seats:</strong>
                ${escapeHTML(booking.seats.join(", "))}
            </p>

            <p>
                <strong>Total Fare:</strong>
                ₹${Number(booking.fare).toLocaleString("en-IN")}
            </p>

            <span class="booking-status"
                style="${status === "Cancelled" ? "background:#fee2e2;color:#b91c1c;" : ""}">
                ${escapeHTML(status)}
            </span>

            <div class="booking-actions">

                <button
                    class="view-booking-btn"
                    data-index="${booking.originalIndex}">
                    View Ticket
                </button>

                ${status !== "Cancelled"
                ? `<button
                        class="cancel-booking-btn"
                        data-index="${booking.originalIndex}">
                        Cancel Booking
                    </button>`
                : ""
            }

            </div>

        `;

        bookingList.appendChild(card);

    });

}


// VIEW TICKET AND CANCEL BOOKING

document.getElementById("bookingList").addEventListener("click", function (event) {

    const allBookings = JSON.parse(
        localStorage.getItem("railbookBookings") || "[]"
    );

    // VIEW TICKET

    const viewButton = event.target.closest(".view-booking-btn");

    if (viewButton) {

        const index = Number(viewButton.dataset.index);

        const booking = allBookings[index];

        if (booking) {

            displayTicket(booking);

        }

        return;
    }

    // CANCEL BOOKING

    const cancelButton = event.target.closest(".cancel-booking-btn");

    if (cancelButton) {

        const index = Number(cancelButton.dataset.index);

        const booking = allBookings[index];

        if (!booking || booking.status === "Cancelled") {
            return;
        }

        const confirmCancel = confirm(
            "Are you sure you want to cancel this booking?"
        );

        if (confirmCancel) {

            booking.status = "Cancelled";

            localStorage.setItem(
                "railbookBookings",
                JSON.stringify(allBookings)
            );

            alert("Your demo booking has been cancelled!");

            displayBookings();

        }

    }

});


// SEARCH BOOKING USING PNR

document.getElementById("searchBookingBtn").addEventListener("click", function () {

    const searchValue = document.getElementById("bookingSearch")
        .value.trim().toLowerCase();

    if (!searchValue) {

        alert("Please enter a PNR number!");

        return;
    }

    const allBookings = JSON.parse(
        localStorage.getItem("railbookBookings") || "[]"
    );

    const filteredBookings = allBookings
        .map((booking, index) => ({
            ...booking,
            originalIndex: index
        }))
        .filter(booking =>
            booking.pnr.toLowerCase() === searchValue
        );

    displayBookings(filteredBookings);

});


// SHOW ALL BOOKINGS

document.getElementById("showAllBookingsBtn").addEventListener("click", function () {

    document.getElementById("bookingSearch").value = "";

    displayBookings();

});


// LOAD BOOKINGS WHEN PAGE OPENS

displayBookings();


