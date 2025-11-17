// ===================== GET URL PARAMETERS =====================
function getURLParams() {
    const params = new URLSearchParams(window.location.search);
    return {
        dogName: params.get('dogName') || '',
        dogBreed: params.get('dogBreed') || '',
        dogPrice: params.get('dogPrice') || '0'
    };
}

// ===================== PREFILL DOG INFO =====================
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = getURLParams();

    if (urlParams.dogName) {
        const dogNameInput = document.getElementById('dogName');
        if (dogNameInput) dogNameInput.value = urlParams.dogName;
    }

    if (urlParams.dogBreed) {
        const dogTypeSelect = document.getElementById('dogType');
        if (dogTypeSelect) {
            for (let option of dogTypeSelect.options) {
                if (option.text === urlParams.dogBreed) {
                    dogTypeSelect.value = option.text;
                    break;
                }
            }
        }
    }
});

// ===================== ADOPTION FORM SUBMIT =====================
document.getElementById("adoptionForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const urlParams = getURLParams();
    const dogPrice = parseFloat(urlParams.dogPrice) || 0;

    // Collect form data
    const formData = {
        id: Date.now(),
        adopterName: document.getElementById("adopterName")?.value.trim() || '',
        email: document.getElementById("email")?.value.trim() || '',
        phone: document.getElementById("phone")?.value.trim() || '',
        address: document.getElementById("address")?.value.trim() || '',
        dogName: document.getElementById("dogName")?.value.trim() || '',
        dogBreed: document.getElementById("dogType")?.value || '',
        adoptionDate: document.getElementById("adoptionDate")?.value || '',
        feedback: document.getElementById("feedback")?.value.trim() || '',
        dogPrice: dogPrice,
        status: 'completed',
        createdAt: new Date().toISOString()
    };

    // Validate required fields
    if (!formData.adopterName || !formData.email || !formData.dogName || !formData.dogBreed) {
        alert("Please fill all required fields!");
        return;
    }

    // Generate invoice ID
    const invoiceId = `DOG-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
    formData.invoiceId = invoiceId;

    // Calculate total amount
    const adoptionFee = dogPrice;
    const vaccinationMedical = 75.00;
    const microchipping = 25.00;
    const starterKit = 50.00;
    const totalAmount = adoptionFee + vaccinationMedical + microchipping + starterKit;

    formData.invoiceDetails = {
        adoptionFee,
        vaccinationMedical,
        microchipping,
        starterKit,
        totalAmount
    };

    // Show confirmation message
    const confirmationMessage = document.getElementById("confirmationMessage");
    const adoptionForm = document.getElementById("adoptionForm");

    if (confirmationMessage) {
        confirmationMessage.style.display = "block";
        confirmationMessage.innerHTML = `
            <h3>✅ Adoption Successful!</h3>
            <p>Your adoption information has been saved successfully.</p>
            <p><strong>Invoice ID:</strong> ${formData.invoiceId}</p>
            <p>Redirecting to invoice...</p>
        `;
    }
    if (adoptionForm) adoptionForm.style.display = "none";
    confirmationMessage?.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // ===================== SAVE INTO BACKEND =====================
    try {
        const response = await fetch("http://localhost:3001/api/adoptions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        });

        if (!response.ok) {
            throw new Error("Failed to save adoption data");
        }

        const savedAdoption = await response.json();
        console.log("Adoption saved to backend:", savedAdoption);

        localStorage.setItem("adoptionData", JSON.stringify(savedAdoption));

    } catch (error) {
        console.error("Error saving adoption:", error);

        localStorage.setItem("adoptionData", JSON.stringify(formData));
        alert("⚠️ Could not connect to server. Data saved locally only.");
    }

    // Redirect to invoice page after 2 sec
    setTimeout(() => {
        window.location.href = "invoice.html";
    }, 2000);
});
