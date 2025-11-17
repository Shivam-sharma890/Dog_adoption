// ------------------ DOG DATA ------------------
let dogs = [
    {
        id: 1,
        name: "Max",
        breed: "Labrador",
        age: 3,
        gender: "Male",
        color: "Golden",
        status: "available",
        price: 500,
        description: "Friendly and energetic labrador who loves to play fetch and go for long walks.",
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1",
        temperament: "Playful, Friendly, Energetic",
        health: "Vaccinated, Neutered, Microchipped",
        traits: ["Good with kids", "Loves water", "Obedient"],
        adoptedDate: null
    },
    {
        id: 2,
        name: "Bella",
        breed: "German Shepherd",
        age: 2,
        gender: "Female",
        color: "Black and Tan",
        status: "available",
        price: 600,
        description: "Intelligent and protective German Shepherd. Highly trainable and loves mental tasks.",
        image: "https://wallpapers.com/images/hd/bright-german-shepherd-dog-az4sanyk2mebg0y7.jpg",
        temperament: "Loyal, Intelligent, Protective",
        health: "Vaccinated, Spayed, Microchipped",
        traits: ["Guard dog", "Highly trainable", "Active"],
        adoptedDate: null
    },
    {
        id: 3,
        name: "Charlie",
        breed: "Bulldog",
        age: 4,
        gender: "Male",
        color: "White",
        status: "available",
        price: 450,
        description: "Calm and gentle bulldog who enjoys relaxing at home.",
        image: "https://images.unsplash.com/photo-1560807707-8cc77767d783",
        temperament: "Calm, Gentle, Affectionate",
        health: "Vaccinated, Neutered, Microchipped",
        traits: ["Low energy", "Good with cats", "Apartment-friendly"],
        adoptedDate: null
    },
    {
        id: 4,
        name: "Luna",
        breed: "Golden Retriever",
        age: 1,
        gender: "Female",
        color: "Cream",
        status: "pending",
        price: 550,
        description: "Playful and affectionate, loves swimming and retrieving.",
        image: "https://images.unsplash.com/photo-1507149833265-60c372daea22",
        temperament: "Playful, Affectionate, Intelligent",
        health: "Vaccinated, Spayed, Microchipped",
        traits: ["Loves water", "Great retriever", "Family-friendly"],
        adoptedDate: null
    },
    {
        id: 5,
        name: "Jack",
        breed: "Husky",
        age: 2,
        gender: "Male",
        color: "Gray and White",
        status: "adopted",
        price: 650,
        description: "Energetic husky with striking blue eyes.",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a",
        temperament: "Energetic, Independent, Vocal",
        health: "Vaccinated, Neutered, Microchipped",
        traits: ["Cold weather lover", "Needs exercise", "Vocal"],
        adoptedDate: "2024-01-20"
    },
    {
        id: 6,
        name: "Buddy",
        breed: "Golden Retriever",
        age: 2,
        gender: "Male",
        color: "Golden",
        status: "adopted",
        price: 32000,
        description: "Friendly and loyal companion, great with families and loves outdoor activities.",
        image: "https://images.unsplash.com/photo-1554692918-08fa0fdc9db3",
        temperament: "Friendly, Loyal, Active",
        health: "Vaccinated, Neutered, Microchipped",
        traits: ["Family-friendly", "Loves outdoor", "Gentle"],
        adoptedDate: "2024-01-20"
    },
    {
        id: 7,
        name: "Milo",
        breed: "Pug",
        age: 3,
        gender: "Male",
        color: "Fawn",
        status: "available",
        price: 12000,
        description: "Playful and affectionate pug who loves attention and cuddles. Perfect for apartment living.",
        image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e",
        temperament: "Playful, Affectionate, Calm",
        health: "Vaccinated, Neutered, Microchipped",
        traits: ["Apartment-friendly", "Good with kids", "Low exercise needs"],
        adoptedDate: null
    },
    {
        id: 8,
        name: "Daisy",
        breed: "Labrador",
        age: 1,
        gender: "Female",
        color: "Yellow",
        status: "pending",
        price: 32000,
        description: "Energetic and friendly puppy who loves to play and learn new tricks.",
        image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b",
        temperament: "Energetic, Friendly, Intelligent",
        health: "Vaccinated, Spayed, Microchipped",
        traits: ["Puppy", "Quick learner", "Active"],
        adoptedDate: null
    },
    {
        id: 9,
        name: "Rocky",
        breed: "German Shepherd",
        age: 5,
        gender: "Male",
        color: "Black and Tan",
        status: "available",
        price: 22000,
        description: "Loyal and protective German Shepherd, well-trained and great with experienced owners.",
        image: "https://images.unsplash.com/photo-1517423738875-5ce310acd3da",
        temperament: "Loyal, Protective, Calm",
        health: "Vaccinated, Neutered, Microchipped",
        traits: ["Well-trained", "Protective", "Obedient"],
        adoptedDate: null
    },
    {
        id: 10,
        name: "Sophie",
        breed: "Beagle",
        age: 2,
        gender: "Female",
        color: "Tri-color",
        status: "pending",
        price: 12000,
        description: "Curious and friendly beagle who loves to explore and follow scents.",
        image: "https://images.unsplash.com/photo-1505628346881-b72b27e84530",
        temperament: "Curious, Friendly, Energetic",
        health: "Vaccinated, Spayed, Microchipped",
        traits: ["Good with kids", "Curious", "Active"],
        adoptedDate: null
    },
    {
        id: 11,
        name: "Cooper",
        breed: "Border Collie",
        age: 3,
        gender: "Male",
        color: "Black and White",
        status: "available",
        price: 29000,
        description: "Highly intelligent and active Border Collie, perfect for active owners.",
        image: "https://images.unsplash.com/photo-1551717743-49959800b1f6",
        temperament: "Intelligent, Active, Energetic",
        health: "Vaccinated, Neutered, Microchipped",
        traits: ["Highly intelligent", "Needs exercise", "Quick learner"],
        adoptedDate: null
    },
    {
        id: 12,
        name: "Zoe",
        breed: "Siberian Husky",
        age: 1,
        gender: "Female",
        color: "Gray and White",
        status: "available",
        price: 13000,
        description: "Energetic and playful husky puppy who loves cold weather.",
        image: "https://images.unsplash.com/photo-1551717743-49959800b1f6",
        temperament: "Energetic, Playful, Independent",
        health: "Vaccinated, Spayed, Microchipped",
        traits: ["Puppy", "Cold weather lover", "Needs exercise"],
        adoptedDate: null
    }
];



// ------------------ DOM ELEMENTS ------------------
let dogsContainer, searchInput, statusFilter, breedFilter, modal, closeModalBtn, adoptDogBtn;


// ------------------ RENDER DOG CARDS ------------------
function renderDogs(dogsArray) {
    dogsContainer.innerHTML = '';

    dogsArray.forEach((dog) => {
        const card = document.createElement("div");
        card.className = "dog-card";

        card.innerHTML = `
            <div class="dog-image">
                <img src="${dog.image}" alt="${dog.name}">
            </div>
            <div class="dog-info">
                <h3>${dog.name}</h3>
                <p class="dog-breed">${dog.breed}</p>
                <div class="dog-details">
                    <span><i class="fas fa-birthday-cake"></i> ${dog.age} years</span>
                    <span><i class="fas ${dog.gender === "Male" ? "fa-mars" : "fa-venus"}"></i> ${dog.gender}</span>
                </div>
                <div class="dog-price">
                    <strong>₹${dog.price}</strong>
                </div>
                <p class="dog-description">${dog.description}</p>

                <span class="dog-status status-${dog.status}">
                    ${dog.status.charAt(0).toUpperCase() + dog.status.slice(1)}
                </span>

                <div class="dog-actions">
                    <button class="btn btn-primary view-details" data-id="${dog.id}">
                        View Details
                    </button>
                </div>
            </div>
        `;

        dogsContainer.appendChild(card);
    });

    document.querySelectorAll(".view-details").forEach(btn => {
        btn.addEventListener("click", () => {
            const dogId = parseInt(btn.dataset.id);
            showDogDetails(dogId);
        });
    });
}


// ------------------ SHOW DOG DETAILS MODAL ------------------
function showDogDetails(dogId) {
    const dog = dogs.find(d => d.id === dogId);
    if (!dog) return;

    // Fill Modal Data
    document.getElementById("modalDogName").textContent = dog.name;
    document.getElementById("modalDogImage").src = dog.image;
    document.getElementById("modalDogBreed").textContent = dog.breed;
    document.getElementById("modalDogAge").textContent = `${dog.age} years`;
    document.getElementById("modalDogGender").textContent = dog.gender;
    document.getElementById("modalDogColor").textContent = dog.color;
    document.getElementById("modalDogTemperament").textContent = dog.temperament;
    document.getElementById("modalDogHealth").textContent = dog.health;
    document.getElementById("modalDogDescription").textContent = dog.description;
    document.getElementById("modalDogPrice").textContent = `₹${dog.price}`;

    // Fill Traits
    const traits = document.querySelectorAll(".trait");
    traits.forEach((t, i) => {
        if (dog.traits[i]) {
            t.style.display = "inline-block";
            t.textContent = dog.traits[i];
        } else {
            t.style.display = "none";
        }
    });

    // FIXED ADOPT BUTTON
    adoptDogBtn.onclick = function () {
        const user = localStorage.getItem("user");

        if (!user) {
            alert("Please login first to adopt a dog!");
            window.location.href = "login.html";
            return;
        }

        let savedDogs = JSON.parse(localStorage.getItem("dogs")) || dogs;

        const index = savedDogs.findIndex(d => d.id === dog.id);
        if (index !== -1) {
            savedDogs[index].status = "adopted";
            savedDogs[index].adoptedDate = new Date().toISOString().split("T")[0];
        }

        localStorage.setItem("dogs", JSON.stringify(savedDogs));

        window.location.href =
            `form.html?dogName=${encodeURIComponent(dog.name)}&dogBreed=${encodeURIComponent(dog.breed)}&dogPrice=${encodeURIComponent(dog.price)}`;
    };

    modal.style.display = "block";
}


// ------------------ FILTER DOGS ------------------
function filterDogs() {
    const search = searchInput.value.toLowerCase();
    const status = statusFilter.value;
    const breed = breedFilter.value;

    const filtered = dogs.filter(d => {
        return (
            (d.name.toLowerCase().includes(search) ||
             d.breed.toLowerCase().includes(search)) &&

            (status === "" || d.status === status) &&
            (breed === "" || d.breed === breed)
        );
    });

    renderDogs(filtered);
}


// ------------------ USER LOGIN DISPLAY ------------------
function updateUserSection() {
    const userSection = document.getElementById("userSection");
    const user = localStorage.getItem("user");

    if (!user) {
        userSection.innerHTML = `
            <a href="login.html" class="login-btn-header">
                <i class="fas fa-sign-in-alt"></i> Login
            </a>`;
        return;
    }

    const userData = JSON.parse(user);

    userSection.innerHTML = `
        <div class="user-info">
            <i class="fas fa-user-circle" style="font-size: 1.5rem;"></i>
            <span class="user-name">${userData.username}</span>
        </div>
        <button class="logout-btn" onclick="handleLogout()">
            <i class="fas fa-sign-out-alt"></i> Logout
        </button>
    `;
}


// ------------------ LOGOUT ------------------
function handleLogout() {
    localStorage.removeItem("user");
    updateUserSection();
}


// ------------------ INITIALIZE PAGE ------------------
document.addEventListener("DOMContentLoaded", async function () {
    dogsContainer = document.getElementById("dogs-container");
    searchInput = document.getElementById("search-input");
    statusFilter = document.getElementById("filter-status");
    breedFilter = document.getElementById("filter-breed");
    modal = document.getElementById("dogModal");
    closeModalBtn = document.getElementById("closeModal");
    adoptDogBtn = document.getElementById("adoptDogBtn");

    updateUserSection();
    renderDogs(dogs);

    searchInput.addEventListener("input", filterDogs);
    statusFilter.addEventListener("change", filterDogs);
    breedFilter.addEventListener("change", filterDogs);

    closeModalBtn.onclick = () => modal.style.display = "none";
    window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };
});
