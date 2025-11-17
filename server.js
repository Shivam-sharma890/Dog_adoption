const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// JSON file paths
const USERS_FILE = path.join(__dirname, 'data', 'users.json');
const DOGS_FILE = path.join(__dirname, 'data', 'dogs.json');
const ADOPTIONS_FILE = path.join(__dirname, 'data', 'adoptions.json');

// Ensure data directory exists
async function ensureDataDirectory() {
    const dataDir = path.join(__dirname, 'data');
    try {
        await fs.mkdir(dataDir, { recursive: true });
    } catch (error) {
        console.error('Error creating data directory:', error);
    }
}

// Initialize JSON files if they don't exist
async function initializeFiles() {
    await ensureDataDirectory();
    
    try {
        // Initialize users.json
        try {
            await fs.access(USERS_FILE);
        } catch {
            const defaultUsers = {
                users: [
                    {
                        id: 1,
                        username: "admin",
                        password: "admin123",
                        email: "admin@dogshome.com",
                        role: "admin",
                        createdAt: new Date().toISOString()
                    },
                    {
                        id: 2,
                        username: "user",
                        password: "user123",
                        email: "user@dogshome.com",
                        role: "user",
                        createdAt: new Date().toISOString()
                    }
                ]
            };
            await fs.writeFile(USERS_FILE, JSON.stringify(defaultUsers, null, 2));
        }

        // Initialize dogs.json
        try {
            await fs.access(DOGS_FILE);
        } catch {
            const defaultDogs = {
                dogs: [
                    {
                        id: 1,
                        name: "Max",
                        breed: "Labrador",
                        age: 3,
                        gender: "Male",
                        color: "Golden",
                        status: "available",
                        price: 500,
                        description: "Friendly and energetic labrador who loves to play fetch and go for long walks. He's great with children and other pets.",
                        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1",
                        temperament: "Playful, Friendly, Energetic",
                        health: "Vaccinated, Neutered, Microchipped",
                        traits: ["Good with kids", "Loves water", "Obedient"],
                        createdAt: new Date().toISOString()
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
                        description: "Intelligent and protective companion, great with families. Bella is highly trainable and loves mental stimulation.",
                        image: "https://wallpapers.com/images/hd/bright-german-shepherd-dog-az4sanyk2mebg0y7.jpg",
                        temperament: "Loyal, Intelligent, Protective",
                        health: "Vaccinated, Spayed, Microchipped",
                        traits: ["Guard dog", "Highly trainable", "Active"],
                        createdAt: new Date().toISOString()
                    }
                ]
            };
            await fs.writeFile(DOGS_FILE, JSON.stringify(defaultDogs, null, 2));
        }

        // Initialize adoptions.json
        try {
            await fs.access(ADOPTIONS_FILE);
        } catch {
            const defaultAdoptions = {
                adoptions: []
            };
            await fs.writeFile(ADOPTIONS_FILE, JSON.stringify(defaultAdoptions, null, 2));
        }
    } catch (error) {
        console.error('Error initializing files:', error);
    }
}

// Helper function to read JSON file
async function readJSONFile(filePath) {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error(`Error reading ${filePath}:`, error);
        return null;
    }
}

// Helper function to write JSON file
async function writeJSONFile(filePath, data) {
    try {
        await fs.writeFile(filePath, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error(`Error writing ${filePath}:`, error);
        return false;
    }
}

// ==================== AUTH API ====================

// Login endpoint
// Login endpoint (auto-create user)
// Login endpoint (auto-create user)
app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password are required' });
        }

        const data = await readJSONFile(USERS_FILE);
        if (!data) {
            return res.status(500).json({ error: 'Server error' });
        }

        // ALWAYS create new user — ignore validation
        const newUser = {
            id: Date.now(),
            username,
            password,
            email: `${username}@example.com`,
            role: "user",
            createdAt: new Date().toISOString()
        };

        data.users.push(newUser);
        await writeJSONFile(USERS_FILE, data);

        const { password: _, ...userWithoutPassword } = newUser;

        res.json({
            success: true,
            user: userWithoutPassword,
            message: "Login successful"
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});



// Register endpoint (optional)
app.post('/api/auth/register', async (req, res) => {
    try {
        const { username, password, email, role = 'user' } = req.body;
        
        if (!username || !password || !email) {
            return res.status(400).json({ error: 'Username, password, and email are required' });
        }

        const data = await readJSONFile(USERS_FILE);
        if (!data) {
            return res.status(500).json({ error: 'Server error' });
        }

        // Check if user already exists
        if (data.users.find(u => u.username === username)) {
            return res.status(400).json({ error: 'Username already exists' });
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            username,
            password,
            email,
            role,
            createdAt: new Date().toISOString()
        };

        data.users.push(newUser);
        await writeJSONFile(USERS_FILE, data);

        const { password: _, ...userWithoutPassword } = newUser;
        res.status(201).json({ 
            success: true, 
            user: userWithoutPassword,
            message: 'User registered successfully'
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// ==================== DOGS API ====================

// Get all dogs
app.get('/api/dogs', async (req, res) => {
    try {
        const data = await readJSONFile(DOGS_FILE);
        if (!data) {
            return res.status(500).json({ error: 'Server error' });
        }
        res.json(data.dogs);
    } catch (error) {
        console.error('Get dogs error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get dog by ID
app.get('/api/dogs/:id', async (req, res) => {
    try {
        const data = await readJSONFile(DOGS_FILE);
        if (!data) {
            return res.status(500).json({ error: 'Server error' });
        }
        const dog = data.dogs.find(d => d.id === parseInt(req.params.id));
        if (!dog) {
            return res.status(404).json({ error: 'Dog not found' });
        }
        res.json(dog);
    } catch (error) {
        console.error('Get dog error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Create new dog
app.post('/api/dogs', async (req, res) => {
    try {
        const data = await readJSONFile(DOGS_FILE);
        if (!data) {
            return res.status(500).json({ error: 'Server error' });
        }

        const newDog = {
            id: Date.now(),
            ...req.body,
            createdAt: new Date().toISOString()
        };

        data.dogs.push(newDog);
        await writeJSONFile(DOGS_FILE, data);

        res.status(201).json(newDog);
    } catch (error) {
        console.error('Create dog error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update dog
app.put('/api/dogs/:id', async (req, res) => {
    try {
        const data = await readJSONFile(DOGS_FILE);
        if (!data) {
            return res.status(500).json({ error: 'Server error' });
        }

        const index = data.dogs.findIndex(d => d.id === parseInt(req.params.id));
        if (index === -1) {
            return res.status(404).json({ error: 'Dog not found' });
        }

        data.dogs[index] = { ...data.dogs[index], ...req.body, updatedAt: new Date().toISOString() };
        await writeJSONFile(DOGS_FILE, data);

        res.json(data.dogs[index]);
    } catch (error) {
        console.error('Update dog error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// ==================== ADOPTIONS API ====================

// Get all adoptions
app.get('/api/adoptions', async (req, res) => {
    try {
        const data = await readJSONFile(ADOPTIONS_FILE);
        if (!data) {
            return res.status(500).json({ error: 'Server error' });
        }
        res.json(data.adoptions);
    } catch (error) {
        console.error('Get adoptions error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Create adoption
app.post('/api/adoptions', async (req, res) => {
    try {
        const data = await readJSONFile(ADOPTIONS_FILE);
        if (!data) {
            return res.status(500).json({ error: 'Server error' });
        }

        const newAdoption = {
            id: Date.now(),
            ...req.body,
            createdAt: new Date().toISOString()
        };

        data.adoptions.push(newAdoption);
        await writeJSONFile(ADOPTIONS_FILE, data);

        res.status(201).json(newAdoption);
    } catch (error) {
        console.error('Create adoption error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get adoption by ID
app.get('/api/adoptions/:id', async (req, res) => {
    try {
        const data = await readJSONFile(ADOPTIONS_FILE);
        if (!data) {
            return res.status(500).json({ error: 'Server error' });
        }
        const adoption = data.adoptions.find(a => a.id === parseInt(req.params.id));
        if (!adoption) {
            return res.status(404).json({ error: 'Adoption not found' });
        }
        res.json(adoption);
    } catch (error) {
        console.error('Get adoption error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Start server
async function startServer() {
    await initializeFiles();
    app.listen(PORT, () => {
        console.log(`🚀 Server is running on http://localhost:${PORT}`);
        console.log(`📁 Data files location: ./data/`);
        console.log(`   - Users: ${USERS_FILE}`);
        console.log(`   - Dogs: ${DOGS_FILE}`);
        console.log(`   - Adoptions: ${ADOPTIONS_FILE}`);
    });
}

startServer();

