// ========== HEADER USER SECTION & LOGOUT ==========

function handleLogout() {
    localStorage.removeItem("user");
    updateUserSection();
}

function updateUserSection() {
    const userSection = document.getElementById("userSection");
    if (!userSection) return;

    const userStr = localStorage.getItem("user");
    if (!userStr) {
        userSection.innerHTML = `
            <a href="login.html" class="login-btn-header">
                <i class="fas fa-sign-in-alt"></i> Login
            </a>
        `;
        return;
    }

    try {
        const user = JSON.parse(userStr);
        const username = user.username || "User";

        userSection.innerHTML = `
            <div class="user-info-section">
                <i class="fas fa-user-circle" style="font-size: 1.5rem;"></i>
                <span class="user-name">${username}</span>
            </div>
            <button class="logout-btn" onclick="handleLogout()">
                <i class="fas fa-sign-out-alt"></i> Logout
            </button>
        `;
    } catch (e) {
        console.error("Error parsing user data:", e);
        userSection.innerHTML = `
            <a href="login.html" class="login-btn-header">
                <i class="fas fa-sign-in-alt"></i> Login
            </a>
        `;
    }
}

window.handleLogout = handleLogout;

// ========== DATE HELPER ==========

function getCurrentDate() {
    const now = new Date();
    return now.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

// ========== LOAD ADOPTION DATA INTO INVOICE ==========

function loadAdoptionData() {
    const adoptionDataStr = localStorage.getItem("adoptionData");
    if (!adoptionDataStr) {
        console.warn("No adoptionData found in localStorage");
        return;
    }

    let adoptionData;
    try {
        adoptionData = JSON.parse(adoptionDataStr);
    } catch (e) {
        console.error("Error parsing adoptionData:", e);
        return;
    }

    // ---- Invoice ID & Date ----
    const idSpan = document.getElementById("invoiceId");
    if (idSpan) {
        idSpan.textContent = adoptionData.invoiceId || "--";
    }

    const dateSpan = document.getElementById("invoiceDate");
    if (dateSpan) {
        const date = adoptionData.adoptionDate
            ? new Date(adoptionData.adoptionDate).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric"
              })
            : getCurrentDate();
        dateSpan.textContent = date;
    }

    // ---- Adopter Information ----
    const adopterNameEl = document.getElementById("adopterName");
    const adopterEmailEl = document.getElementById("adopterEmail");
    const adopterPhoneEl = document.getElementById("adopterPhone");
    const adopterAddressEl = document.getElementById("adopterAddress");

    if (adopterNameEl) adopterNameEl.textContent = adoptionData.adopterName || "--";
    if (adopterEmailEl) adopterEmailEl.textContent = adoptionData.email || "--";
    if (adopterPhoneEl) adopterPhoneEl.textContent = adoptionData.phone || "--";
    if (adopterAddressEl) adopterAddressEl.textContent = adoptionData.address || "--";

    // ---- Dog Information ----
    const dogNameEl = document.getElementById("dogName");
    const dogBreedEl = document.getElementById("dogBreed");
    const dogAdoptionDateEl = document.getElementById("dogAdoptionDate");
    const dogImageEl = document.getElementById("dogImage");

    if (dogNameEl) dogNameEl.textContent = adoptionData.dogName || "--";
    if (dogBreedEl) dogBreedEl.textContent = adoptionData.dogBreed || "--";
    if (dogAdoptionDateEl) dogAdoptionDateEl.textContent = adoptionData.adoptionDate || "--";

    // We never stored image in form.js, so just fallback placeholder
    if (dogImageEl) {
        if (adoptionData.dogImage) {
            dogImageEl.src = adoptionData.dogImage;
        } else {
            dogImageEl.src = "https://via.placeholder.com/250x180?text=Dog+Image";
        }
    }

    // ---- Payment Summary ----
    const details = adoptionData.invoiceDetails;
    if (details) {
        const feeAdoptionEl = document.getElementById("feeAdoption");
        const feeVaccinationEl = document.getElementById("feeVaccination");
        const feeMicrochipEl = document.getElementById("feeMicrochip");
        const feeStarterKitEl = document.getElementById("feeStarterKit");
        const feeTotalEl = document.getElementById("feeTotal");

        if (feeAdoptionEl)
            feeAdoptionEl.textContent = `₹${details.adoptionFee.toFixed(2)}`;
        if (feeVaccinationEl)
            feeVaccinationEl.textContent = `₹${details.vaccinationMedical.toFixed(2)}`;
        if (feeMicrochipEl)
            feeMicrochipEl.textContent = `₹${details.microchipping.toFixed(2)}`;
        if (feeStarterKitEl)
            feeStarterKitEl.textContent = `₹${details.starterKit.toFixed(2)}`;
        if (feeTotalEl)
            feeTotalEl.textContent = `₹${details.totalAmount.toFixed(2)}`;
    }
}

// ========== INIT ==========

document.addEventListener("DOMContentLoaded", () => {
    updateUserSection();
    loadAdoptionData();
});

// ========== PDF DOWNLOAD (your existing logic kept as-is) ==========

function downloadInvoice() {
    try {
        if (typeof html2pdf === "undefined") {
            console.warn("html2pdf library not loaded yet");
            alert("PDF library is loading. Please try again in a moment.");
            return;
        }

        const invoiceContainer = document.querySelector(".container");
        if (!invoiceContainer) {
            alert("Invoice content not found!");
            return;
        }

        const invoiceIdElement = document.getElementById("invoiceId");
        let invoiceId = (invoiceIdElement && invoiceIdElement.textContent) || "DOG-INVOICE";
        invoiceId = invoiceId.replace(/[^a-zA-Z0-9-_]/g, "_");
        const filename = `${invoiceId}_Receipt.pdf`;

        const options = {
            margin: [10, 10, 10, 10],
            filename,
            image: { type: "jpeg", quality: 0.98 },
            html2canvas: {
                scale: 2,
                useCORS: true,
                logging: false,
                backgroundColor: "#ffffff",
                scrollX: 0,
                scrollY: 0
            },
            jsPDF: { unit: "mm", format: "a4", orientation: "portrait", compress: true },
            pagebreak: { mode: ["avoid-all", "css", "legacy"] }
        };

        const downloadBtn = document.querySelector(".btn-primary");
        const navLinks = document.querySelector("nav.nav-links");
        const invoiceActions = document.querySelector(".invoice-actions");
        const userSection = document.querySelector(".user-section");

        const original = {
            btnText: downloadBtn ? downloadBtn.innerHTML : "",
            btnDisabled: downloadBtn ? downloadBtn.disabled : false,
            navDisplay: navLinks ? navLinks.style.display : "",
            actionsDisplay: invoiceActions ? invoiceActions.style.display : "",
            userDisplay: userSection ? userSection.style.display : ""
        };

        if (downloadBtn) {
            downloadBtn.disabled = true;
            downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating PDF...';
            downloadBtn.style.cursor = "wait";
        }
        if (navLinks) navLinks.style.display = "none";
        if (invoiceActions) invoiceActions.style.display = "none";
        if (userSection) userSection.style.display = "none";

        setTimeout(() => {
            html2pdf()
                .set(options)
                .from(invoiceContainer)
                .save()
                .then(() => {
                    if (navLinks) navLinks.style.display = original.navDisplay;
                    if (invoiceActions) invoiceActions.style.display = original.actionsDisplay;
                    if (userSection) userSection.style.display = original.userDisplay;
                    if (downloadBtn) {
                        downloadBtn.disabled = original.btnDisabled;
                        downloadBtn.innerHTML = original.btnText;
                        downloadBtn.style.cursor = "";
                    }
                    showNotification("PDF downloaded successfully!", "success");
                })
                .catch(err => {
                    console.error("Error generating PDF:", err);
                    if (navLinks) navLinks.style.display = original.navDisplay;
                    if (invoiceActions) invoiceActions.style.display = original.actionsDisplay;
                    if (userSection) userSection.style.display = original.userDisplay;
                    if (downloadBtn) {
                        downloadBtn.disabled = original.btnDisabled;
                        downloadBtn.innerHTML = original.btnText;
                        downloadBtn.style.cursor = "";
                    }
                    const usePrint = confirm("Error generating PDF. Use browser Print instead?");
                    if (usePrint) window.print();
                });
        }, 100);
    } catch (err) {
        console.error("Unexpected error in downloadInvoice:", err);
        alert("Unexpected error. Try Print instead.");
    }
}

// ========== SIMPLE TOAST NOTIFICATION ==========

function showNotification(message, type) {
    const notification = document.createElement("div");
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === "success" ? "#4caf50" : "#f44336"};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), 3000);
}
