/**
 * Book Management Logic
 * Handles functionality for:
 * 1. listing books (Sell/Edit)
 * 2. browsing books (Buy/Search/Filter)
 * 3. viewing book details
 * 4. managing listings (Dashboard)
 */

document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;

    // Route: Sell Page (List new or Edit existing)
    if (path.includes('sell.html')) {
        storage.checkAuth(); // Protect route
        setupSellForm();
    }

    // Route: Buy Page (Browse & Search)
    if (path.includes('buy.html')) {
        setupBuyPage();
    }

    // Route: Single Book Details
    if (path.includes('book.html')) {
        setupBookDetails();
    }

    // Route: User Dashboard
    if (path.includes('dashboard.html')) {
        storage.checkAuth(); // Protect route
        setupDashboard();
    }
});


/**
 * Logic for Sell Page (sell.html)
 * Handles both creating new listings and updating existing ones.
 */
function setupSellForm() {
    const sellForm = document.getElementById('sellForm');
    if (!sellForm) return;

    // Check URL parameters for edit mode
    const urlParams = new URLSearchParams(window.location.search);
    const editId = urlParams.get('edit');
    const formBtn = sellForm.querySelector('button[type="submit"]');
    const imageInput = document.getElementById('image');

    // --- Edit Mode Initialization ---
    if (editId) {
        document.querySelector('h2').textContent = 'Update Book Details';
        formBtn.textContent = 'Update Book';

        // Remove 'required' from image since user might keep the old one
        imageInput.removeAttribute('required');

        // Fetch existing data
        const books = storage.getBooks();
        const book = books.find(b => b.id === editId);

        if (book) {
            // Verify ownership security check
            const currentUser = storage.getCurrentUser();
            if (book.sellerId !== currentUser.id) {
                alert('You can only edit your own books.');
                window.location.href = 'dashboard.html';
                return;
            }

            // Pre-fill form fields
            document.getElementById('title').value = book.title;
            document.getElementById('author').value = book.author;
            document.getElementById('category').value = book.category;
            document.getElementById('condition').value = book.condition;
            document.getElementById('price').value = book.price;
            document.getElementById('description').value = book.description;
        }
    }

    // --- Form Submission Handler ---
    sellForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Gather Inputs
        const title = document.getElementById('title').value.trim();
        const author = document.getElementById('author').value.trim();
        const category = document.getElementById('category').value;
        const condition = document.getElementById('condition').value;
        const price = document.getElementById('price').value;
        const description = document.getElementById('description').value.trim();

        // Basic Validation
        if (!title || !author || !category || !condition || !price || !description) {
            alert('Please fill in all text fields');
            return;
        }

        try {
            const books = storage.getBooks();
            const currentUser = storage.getCurrentUser();
            let imageBase64 = null;

            if (editId) {
                // --- UPDATE EXISTING BOOK ---
                const index = books.findIndex(b => b.id === editId);
                if (index === -1) return;

                // Handle Image: If new one uploaded, convert it. Else keep old.
                if (imageInput.files.length > 0) {
                    imageBase64 = await convertToBase64(imageInput.files[0]);
                } else {
                    imageBase64 = books[index].image;
                }

                // Update fields
                books[index] = {
                    ...books[index],
                    title,
                    author,
                    category,
                    condition,
                    price: parseFloat(price),
                    description,
                    image: imageBase64
                };

                // Save updated array
                localStorage.setItem('book_app_books', JSON.stringify(books));
                alert('Book updated successfully!');
                window.location.href = 'dashboard.html';

            } else {
                // --- CREATE NEW BOOK ---
                if (imageInput.files.length === 0) {
                    alert('Please upload an image');
                    return;
                }

                imageBase64 = await convertToBase64(imageInput.files[0]);

                const newBook = {
                    id: Date.now().toString(),
                    title,
                    author,
                    category,
                    condition,
                    price: parseFloat(price),
                    description,
                    image: imageBase64,
                    sellerId: currentUser.id,
                    sellerName: currentUser.name,
                    sellerEmail: currentUser.email,
                    sellerPhone: currentUser.phone,
                    datePosted: new Date().toISOString()
                };

                storage.saveBook(newBook);
                alert('Book listed successfully!');
                window.location.href = 'buy.html';
            }

        } catch (error) {
            console.error(error);
            alert('Error processing request.');
        }
    });
}


/**
 * Logic for Buy Page (buy.html)
 * Handles Display, Search, and Filtering of books.
 */
function setupBuyPage() {
    const booksGrid = document.getElementById('booksGrid');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const filterCategory = document.getElementById('filterCategory');
    const filterCondition = document.getElementById('filterCondition');
    const filterPrice = document.getElementById('filterPrice');
    const applyFiltersBtn = document.getElementById('applyFilters');

    let allBooks = storage.getBooks();

    // Initial Render of all books
    renderBooks(allBooks, booksGrid);

    // Filter Logic
    function filterBooks() {
        const query = searchInput.value.toLowerCase();
        const category = filterCategory.value;
        const condition = filterCondition.value;
        const maxPrice = filterPrice.value;

        const filtered = allBooks.filter(book => {
            // Check Search Text (Title or Author)
            const matchesSearch = book.title.toLowerCase().includes(query) ||
                book.author.toLowerCase().includes(query);
            // Check Category
            const matchesCategory = category ? book.category === category : true;
            // Check Condition
            const matchesCondition = condition ? book.condition === condition : true;
            // Check Price
            const matchesPrice = maxPrice ? book.price <= maxPrice : true;

            return matchesSearch && matchesCategory && matchesCondition && matchesPrice;
        });

        renderBooks(filtered, booksGrid);
    }

    // Attach Event Listeners
    searchBtn.addEventListener('click', filterBooks);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') filterBooks();
    });
    applyFiltersBtn.addEventListener('click', filterBooks);
}

/**
 * Helper: Renders an array of book objects to a DOM container.
 * @param {Array} books - Array of book objects
 * @param {HTMLElement} container - DOM element to append cards to
 */
function renderBooks(books, container) {
    container.innerHTML = ''; // Clear existing content

    if (books.length === 0) {
        container.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: var(--text-light); margin-top: 2rem;">No books found matching your criteria.</p>';
        return;
    }

    books.forEach(book => {
        const card = document.createElement('div');
        // Inline styles for card structure
        card.style.cssText = `
            background: white; 
            border-radius: var(--radius); 
            overflow: hidden; 
            box-shadow: var(--shadow);
            display: flex;
            flex-direction: column;
            transition: transform 0.2s;
        `;
        // Hover effects
        card.onmouseover = () => card.style.transform = 'translateY(-5px)';
        card.onmouseout = () => card.style.transform = 'translateY(0)';

        card.innerHTML = `
            <div style="height: 200px; overflow: hidden; background-color: #f0f0f0;">
                <img src="${book.image}" alt="${book.title}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div style="padding: 1rem; display: flex; flex-direction: column; flex: 1;">
                <h3 style="font-size: 1.1rem; margin-bottom: 0.2rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${book.title}">${book.title}</h3>
                <p style="color: var(--text-light); font-size: 0.9rem; margin-bottom: 0.5rem;">${book.author}</p>
                
                <div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-weight: 700; color: var(--primary-color);">₹${parseFloat(book.price).toFixed(2)}</span>
                    <a href="book.html?id=${book.id}" class="btn btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">View</a>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}


/**
 * Logic for Book Details Page (book.html)
 * Displays full information for a single book based on URL ID.
 */
function setupBookDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const bookId = urlParams.get('id');

    if (!bookId) {
        alert('No book selected');
        window.location.href = 'buy.html';
        return;
    }

    const books = storage.getBooks();
    const book = books.find(b => b.id === bookId);

    // Handle invalid ID
    if (!book) {
        document.querySelector('main').innerHTML = '<div class="container" style="text-align: center; padding: 4rem;"><h2>Book unavailable or removed.</h2><a href="buy.html" class="btn">Browse Books</a></div>';
        return;
    }

    // Inject Data into DOM
    document.getElementById('bookImage').src = book.image;
    document.getElementById('bookTitle').textContent = book.title;
    document.getElementById('bookAuthor').textContent = `by ${book.author}`;
    document.getElementById('bookCategory').textContent = book.category;
    document.getElementById('bookPrice').textContent = `₹${parseFloat(book.price).toFixed(2)}`;
    document.getElementById('bookCondition').textContent = `${book.condition} Condition`;
    document.getElementById('bookDescription').textContent = book.description;

    // Inject Seller Info
    document.getElementById('sellerName').textContent = book.sellerName;
    document.getElementById('sellerEmail').textContent = book.sellerEmail;
    document.getElementById('sellerEmail').href = `mailto:${book.sellerEmail}`;
    document.getElementById('sellerPhone').textContent = book.sellerPhone;
}


/**
 * Logic for Dashboard (dashboard.html)
 * Loads user profile and their specific listings with management options.
 */
function setupDashboard() {
    const currentUser = storage.getCurrentUser();

    // Load Profile
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userEmail').textContent = currentUser.email;
    document.getElementById('userPhone').textContent = currentUser.phone || 'N/A';

    // Load User's Listings
    const myListingsContainer = document.getElementById('myListings');
    const allBooks = storage.getBooks();
    const myBooks = allBooks.filter(book => book.sellerId === currentUser.id);

    myListingsContainer.innerHTML = '';

    if (myBooks.length === 0) {
        myListingsContainer.innerHTML = '<p style="color: var(--text-light);">You haven\'t listed any books yet.</p>';
        return;
    }

    // Render Listings with Edit/Delete buttons
    myBooks.forEach(book => {
        const item = document.createElement('div');
        item.style.cssText = `
            border: 1px solid #ddd;
            padding: 1rem;
            border-radius: var(--radius);
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: white;
        `;

        item.innerHTML = `
            <div style="display: flex; gap: 1rem; align-items: center;">
                <img src="${book.image}" style="width: 50px; height: 70px; object-fit: cover; border-radius: 4px;">
                <div>
                    <h4 style="margin-bottom: 0.2rem;">${book.title}</h4>
                    <p style="color: var(--text-light); font-size: 0.9rem;">₹${parseFloat(book.price).toFixed(2)}</p>
                </div>
            </div>
            <div style="display: flex; gap: 0.5rem;">
                <a href="sell.html?edit=${book.id}" class="btn btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.9rem;">Edit</a>
                <button class="btn" style="padding: 0.4rem 0.8rem; font-size: 0.9rem; background-color: var(--error-color);" onclick="deleteBook('${book.id}')">Delete</button>
            </div>
        `;
        myListingsContainer.appendChild(item);
    });
}

/**
 * Global Helper: Delete a book listing.
 * Exposed to window so it can be called from inline onclick handlers.
 */
window.deleteBook = function (bookId) {
    if (confirm('Are you sure you want to delete this listing? This cannot be undone.')) {
        const books = storage.getBooks();
        const updatedBooks = books.filter(b => b.id !== bookId);
        localStorage.setItem('book_app_books', JSON.stringify(updatedBooks));
        alert('Listing deleted.');
        setupDashboard(); // Re-render logic to reflect changes immediately
    }
};

/**
 * Helper: Convert File object to Base64 string for localStorage.
 * @param {File} file 
 * @returns {Promise<string>}
 */
function convertToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}
