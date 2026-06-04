/**
 * Storage Management Utility
 * Handles all interactions with the browser's localStorage.
 * Acts as a centralized data access layer for the application.
 */

const STORAGE_KEYS = {
    USERS: 'book_app_users',
    CURRENT_USER: 'book_app_current_user',
    BOOKS: 'book_app_books'
};

/**
 * Initializes the application data structure in localStorage
 * if they don't already exist.
 */
function initStorage() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.BOOKS)) {
        localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify([]));
    }

    // Seed data (Add/Update)
    seedData();
}

/**
 * Populates the app with example data.
 * Updates existing seed data with new seller info if found.
 */
function seedData() {
    let users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    let books = JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKS) || '[]');

    // 1. Define Indian Sellers
    const sellers = [
        {
            id: 'user_rahul',
            name: 'YASH LAAD',
            email: 'rahul.sharma@example.com',
            phone: '+91 98765 43210',
            password: 'password'
        },
        {
            id: 'user_priya',
            name: 'Priya Patel',
            email: 'priya.patel@example.com',
            phone: '+91 91234 56789',
            password: 'password'
        },
        {
            id: 'user_amit',
            name: 'Amit Kumar',
            email: 'amit.kumar@example.com',
            phone: '+91 99887 76655',
            password: 'password'
        }
    ];

    // Add sellers if not exist
    let usersUpdated = false;
    sellers.forEach(seller => {
        if (!users.some(u => u.id === seller.id)) {
            users.push(seller);
            usersUpdated = true;
        }
    });
    if (usersUpdated) {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }

    // 2. Define Example Books distributed among sellers
    const exampleBooks = [
        // Seller: Rahul
        {
            id: 'book_101',
            title: 'The Great Gatsby',
            author: 'F. Scott Fitzgerald',
            category: 'Fiction',
            condition: 'Good',
            price: 12.50, // Legacy USD match, logic handles display
            description: 'A classic novel of the Jazz Age. The cover satisfies the requirement of being an image URL.',
            image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800',
            sellerId: sellers[0].id,
            sellerName: sellers[0].name,
            sellerEmail: sellers[0].email,
            sellerPhone: sellers[0].phone,
            datePosted: new Date().toISOString()
        },
        // Seller: Priya
        {
            id: 'book_102',
            title: 'Introduction to Algorithms',
            author: 'Thomas H. Cormen',
            category: 'Education',
            condition: 'New',
            price: 4500.00,
            description: 'Comprehensive textbook on algorithms. Essential for CS students.',
            image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800',
            sellerId: sellers[1].id,
            sellerName: sellers[1].name,
            sellerEmail: sellers[1].email,
            sellerPhone: sellers[1].phone,
            datePosted: new Date().toISOString()
        },
        // Seller: Amit
        {
            id: 'book_103',
            title: 'Sapiens: A Brief History of Humankind',
            author: 'Yuval Noah Harari',
            category: 'History',
            condition: 'Good',
            price: 1800.00,
            description: 'A thought-provoking exploration of human history.',
            image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800',
            sellerId: sellers[2].id,
            sellerName: sellers[2].name,
            sellerEmail: sellers[2].email,
            sellerPhone: sellers[2].phone,
            datePosted: new Date().toISOString()
        },
        // Seller: Rahul
        {
            id: 'book_104',
            title: 'Clean Code',
            author: 'Robert C. Martin',
            category: 'Education',
            condition: 'Fair',
            price: 2500.00,
            description: 'A Handbook of Agile Software Craftsmanship.',
            image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=800',
            sellerId: sellers[0].id,
            sellerName: sellers[0].name,
            sellerEmail: sellers[0].email,
            sellerPhone: sellers[0].phone,
            datePosted: new Date().toISOString()
        },
        // Seller: Priya
        {
            id: 'book_105',
            title: 'The Alchemist',
            author: 'Paulo Coelho',
            category: 'Fiction',
            condition: 'New',
            price: 450.00,
            description: 'A story about following your dreams.',
            image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800',
            sellerId: sellers[1].id,
            sellerName: sellers[1].name,
            sellerEmail: sellers[1].email,
            sellerPhone: sellers[1].phone,
            datePosted: new Date().toISOString()
        },
        // Seller: Amit
        {
            id: 'book_106',
            title: 'Rich Dad Poor Dad',
            author: 'Robert Kiyosaki',
            category: 'Non-Fiction',
            condition: 'Good',
            price: 550.00,
            description: 'What the Rich Teach Their Kids About Money.',
            image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800',
            sellerId: sellers[2].id,
            sellerName: sellers[2].name,
            sellerEmail: sellers[2].email,
            sellerPhone: sellers[2].phone,
            datePosted: new Date().toISOString()
        },
        // Seller: Rahul
        {
            id: 'book_107',
            title: 'Atomic Habits',
            author: 'James Clear',
            category: 'Non-Fiction',
            condition: 'New',
            price: 650.00,
            description: 'An Easy & Proven Way to Build Good Habits & Break Bad Ones.',
            image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?auto=format&fit=crop&q=80&w=800',
            sellerId: sellers[0].id,
            sellerName: sellers[0].name,
            sellerEmail: sellers[0].email,
            sellerPhone: sellers[0].phone,
            datePosted: new Date().toISOString()
        },
        // Seller: Priya
        {
            id: 'book_108',
            title: 'The Psychology of Money',
            author: 'Morgan Housel',
            category: 'Non-Fiction',
            condition: 'Good',
            price: 400.00,
            description: 'Timeless lessons on wealth, greed, and happiness.',
            image: 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&q=80&w=800',
            sellerId: sellers[1].id,
            sellerName: sellers[1].name,
            sellerEmail: sellers[1].email,
            sellerPhone: sellers[1].phone,
            datePosted: new Date().toISOString()
        },
        // Seller: Amit
        {
            id: 'book_109',
            title: 'Thinking, Fast and Slow',
            author: 'Daniel Kahneman',
            category: 'Science',
            condition: 'Fair',
            price: 350.00,
            description: 'The major New York Times bestseller by the Nobel Prize winner.',
            image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800',
            sellerId: sellers[2].id,
            sellerName: sellers[2].name,
            sellerEmail: sellers[2].email,
            sellerPhone: sellers[2].phone,
            datePosted: new Date().toISOString()
        }
    ];

    // Check for missing books OR update existing seed books with new seller info
    let dataUpdated = false;
    exampleBooks.forEach(seedBook => {
        const index = books.findIndex(b => b.id === seedBook.id);

        if (index === -1) {
            // New book
            books.push(seedBook);
            dataUpdated = true;
        } else {
            // Existing book - Update Seller Info if it matches old "Bookworm Ben" 
            // OR simply update to ensure localization is applied.
            // We'll proceed with updating the seller info fields.
            const existingBook = books[index];
            if (existingBook.sellerName !== seedBook.sellerName) {
                books[index] = { ...existingBook, ...seedBook }; // Update with new seed data
                dataUpdated = true;
            }
        }
    });

    if (dataUpdated) {
        console.log('Seeding/Updating data...');
        localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
        // Force reload to display new data immediately
        window.location.reload();
    }
}

// Data Accessor Object
const storage = {
    /**
     * Retrieve all registered users.
     * @returns {Array} Array of user objects
     */
    getUsers: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]'),

    /**
     * Register a new user.
     * @param {Object} user - The user object to save
     */
    saveUser: (user) => {
        const users = storage.getUsers();
        users.push(user);
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    },

    /**
     * Get the currently logged-in user session.
     * @returns {Object|null} User object or null
     */
    getCurrentUser: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER)),

    /**
     * Create a login session for a user.
     * @param {Object} user - The user object to set as active
     */
    setCurrentUser: (user) => {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    },

    /**
     * Clear the login session and redirect to login page.
     */
    logout: () => {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        window.location.href = 'login.html';
    },

    /**
     * Security Check: Redirect to login if no user is active.
     * Used on protected pages (sell, dashboard, etc).
     */
    checkAuth: () => {
        if (!storage.getCurrentUser()) {
            window.location.href = 'login.html';
        }
    },

    /**
     * Retrieve all book listings.
     * @returns {Array} Array of book objects
     */
    getBooks: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKS) || '[]'),

    /**
     * Save a new book or update an existing one.
     * Note: This function simply pushes to the array. 
     * For updates, the logic in books.js handles array replacement.
     * @param {Object} book - The book object to save
     */
    saveBook: (book) => {
        const books = storage.getBooks();
        books.push(book);
        localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
    }
};

// Auto-initialize on script load to ensure data integrity
initStorage();
