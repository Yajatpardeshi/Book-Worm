/* 
   BookWorm - Interactive Script
   Manages books, filter/search, reading list (localStorage), details modal, and student ticket generator.
*/

document.addEventListener('DOMContentLoaded', () => {
    // 15 Curated books with genres, vintage cover designs, and pricing
    const books = [
        { 
            title: "The Secret History", 
            author: "Donna Tartt", 
            desc: "A gripping story of a group of eccentric misfits at an elite New England college who discover a way of thinking and living that is a world away from the humdrum existence of their contemporaries.", 
            retail: 399, 
            student: 299, 
            genre: "Dark Academia & Thrillers", 
            colorClass: "book-color-teal", 
            ornament: "Dark Academia"
        },
        { 
            title: "Six of Crows", 
            author: "Leigh Bardugo", 
            desc: "Ketterdam: a bustling hub of international trade where anything can be had for the right price—and no one knows that better than criminal prodigy Kaz Brekker. Kaz is offered a chance at a deadly heist that could make him rich beyond his wildest dreams.", 
            retail: 350, 
            student: 249, 
            genre: "Midnight Fantasy", 
            colorClass: "book-color-burgundy", 
            ornament: "BookTok Choice"
        },
        { 
            title: "Pride and Prejudice", 
            author: "Jane Austen", 
            desc: "The classic tale of love, reputation, and class in Georgian England, centering on the turbulent relationship between Elizabeth Bennet, the daughter of a country gentleman, and Fitzwilliam Darcy, a rich aristocratic landowner.", 
            retail: 299, 
            student: 149, 
            genre: "Cozy Romance", 
            colorClass: "book-color-mustard", 
            ornament: "Timeless Classic"
        },
        { 
            title: "The Silent Patient", 
            author: "Alex Michaelides", 
            desc: "Alicia Berenson's life is seemingly perfect. A famous painter married to an in-demand fashion photographer, she lives in a grand house in one of London's most desirable areas. One evening, she shoots her husband five times in the face, and then never speaks another word.", 
            retail: 399, 
            student: 299, 
            genre: "Dark Academia & Thrillers", 
            colorClass: "book-color-navy", 
            ornament: "Psychological Thriller"
        },
        { 
            title: "1984", 
            author: "George Orwell", 
            desc: "Winston Smith reins in his rebellion against the Party and its omnipresent leader, Big Brother. Yet, he cannot escape the Thought Police, who root out anyone committing thoughtcrime.", 
            retail: 250, 
            student: 199, 
            genre: "Timeless Classics", 
            colorClass: "book-color-tan", 
            ornament: "Dystopian Masterpiece"
        },
        { 
            title: "The Hunger Games", 
            author: "Suzanne Collins", 
            desc: "In a dystopian future, the nation of Panem consists of a wealthy Capitol and twelve poorer districts. Every year, two tributes from each district are selected to compete in a televised fight to the death: the Hunger Games.", 
            retail: 350, 
            student: 220, 
            genre: "Midnight Fantasy", 
            colorClass: "book-color-burgundy", 
            ornament: "Survival Epic"
        },
        { 
            title: "Dune", 
            author: "Frank Herbert", 
            desc: "Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the spice 'melange', a drug capable of extending life and enhancing consciousness.", 
            retail: 399, 
            student: 299, 
            genre: "Midnight Fantasy", 
            colorClass: "book-color-mustard", 
            ornament: "Sci-Fi Space Opera"
        },
        { 
            title: "The Book Thief", 
            author: "Markus Zusak", 
            desc: "Set in Germany during World War II, this is the story of Liesel Meminger, a foster girl living outside of Munich, who scratches out a meager existence for herself by stealing when she encounters something she can't resist–books.", 
            retail: 350, 
            student: 210, 
            genre: "Timeless Classics", 
            colorClass: "book-color-tan", 
            ornament: "Vintage Drama"
        },
        { 
            title: "Fahrenheit 451", 
            author: "Ray Bradbury", 
            desc: "Guy Montag is a fireman. His job is to destroy the most illegal of commodities, the printed book, along with the houses in which they are hidden. Montag never questions the destruction until he meets a young neighbor who introduces him to a past where people didn't live in fear.", 
            retail: 299, 
            student: 199, 
            genre: "Timeless Classics", 
            colorClass: "book-color-olive", 
            ornament: "Anti-Utopian Classic"
        },
        { 
            title: "To Kill a Mockingbird", 
            author: "Harper Lee", 
            desc: "The childhood tragedies and triumphs of Scout and Jem Finch in a small Alabama town, as their father Atticus, a principled lawyer, defends a Black man falsely accused of raping a white woman.", 
            retail: 300, 
            student: 180, 
            genre: "Timeless Classics", 
            colorClass: "book-color-teal", 
            ornament: "Pulitzer Winner"
        },
        { 
            title: "The Hobbit", 
            author: "J.R.R. Tolkien", 
            desc: "Bilbo Baggins is a hobbit who enjoys a comfortable, unambitious life, rarely traveling any farther than his pantry or cellar. But his contentment is disturbed when the wizard Gandalf and a company of dwarves arrive on his doorstep to whisk him away on an adventure.", 
            retail: 250, 
            student: 150, 
            genre: "Midnight Fantasy", 
            colorClass: "book-color-olive", 
            ornament: "High Fantasy Prelude"
        },
        { 
            title: "Gone Girl", 
            author: "Gillian Flynn", 
            desc: "On a warm summer morning in North Carthage, Missouri, it is Nick and Amy Dunne's fifth wedding anniversary. Presents are being wrapped and reservations are being made when Nick's clever and beautiful wife disappears from their rented McMansion.", 
            retail: 399, 
            student: 250, 
            genre: "Dark Academia & Thrillers", 
            colorClass: "book-color-navy", 
            ornament: "Modern Noir Crime"
        },
        { 
            title: "The Alchemist", 
            author: "Paulo Coelho", 
            desc: "Santiago, an Andalusian shepherd boy, yearns to travel in search of a worldly treasure. His quest will lead him to riches far different—and far more satisfying—than he ever imagined.", 
            retail: 199, 
            student: 99, 
            genre: "Timeless Classics", 
            colorClass: "book-color-mustard", 
            ornament: "Inspirational Fable"
        },
        { 
            title: "A Good Girl's Guide to Murder", 
            author: "Holly Jackson", 
            desc: "Everyone in Little Kilton knows the story. Pretty and popular high school senior Andie Bell was murdered by her boyfriend, Sal Singh, who then killed himself. Five years later, Pip sees how the tragedy still haunts her town and decides to re-examine the closed case for her final project.", 
            retail: 350, 
            student: 260, 
            genre: "Dark Academia & Thrillers", 
            colorClass: "book-color-burgundy", 
            ornament: "True Crime YA Mystery"
        },
        { 
            title: "Little Women", 
            author: "Louisa May Alcott", 
            desc: "The story of four March sisters—Meg, Jo, Beth, and Amy—navigating their childhood, dreams, and hardships in Civil War-era New England, showing the enduring power of family, love, and female independence.", 
            retail: 299, 
            student: 120, 
            genre: "Cozy Romance", 
            colorClass: "book-color-tan", 
            ornament: "Cozy Family Drama"
        }
    ];

    // State: Reading list loaded from LocalStorage
    let readingList = JSON.parse(localStorage.getItem('bookworm_reading_list')) || [];

    // UI elements references
    const bookGrid = document.getElementById('book-grid');
    const searchInput = document.getElementById('search-input');
    const filterTabsContainer = document.getElementById('filter-tabs');
    const activeFilters = { category: 'all', query: '' };

    // Inject Common Modal and Drawer components to avoid HTML duplication across files
    createModalDOM();
    createDrawerDOM();

    const drawer = document.getElementById('reading-drawer');
    const modal = document.getElementById('book-modal');
    const badge = document.getElementById('nav-badge');
    const drawerToggleBtn = document.getElementById('drawer-toggle');

    // Setup active state for current page in navbar
    setupActiveNavbarLink();

    // Setup Reading List Trigger listeners
    if (drawerToggleBtn) {
        drawerToggleBtn.addEventListener('click', toggleDrawer);
    }
    
    // Initial UI Synchronize
    updateReadingListUI();

    /* =========================================================================
       DYNAMIC DOM INITIALIZATION
       ========================================================================= */
       
    function createModalDOM() {
        if (document.getElementById('book-modal')) return;
        const modalHTML = `
            <div id="book-modal" class="modal-overlay">
                <div class="modal-box">
                    <button class="modal-close" id="modal-close-btn" aria-label="Close details">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                    <div class="modal-content-grid">
                        <div class="modal-visual-side">
                            <div id="modal-book-cover" class="modal-book-preview">
                                <div class="book-ornament-top" id="modal-book-ornament"></div>
                                <div class="book-title-container" style="text-align:center;">
                                    <h3 class="book-title-main" id="modal-book-cover-title" style="font-size:1rem;"></h3>
                                </div>
                                <div class="book-details-bottom" style="border:none; padding:0; justify-content:center;">
                                    <span class="book-tag" id="modal-book-cover-tag" style="font-size:0.55rem;"></span>
                                </div>
                            </div>
                        </div>
                        <div class="modal-info-side">
                            <div>
                                <span class="modal-genre-tag" id="modal-genre">Genre</span>
                                <h2 class="modal-title" id="modal-title">Book Title</h2>
                                <h3 class="modal-author" id="modal-author">By Author</h3>
                                <p class="modal-desc" id="modal-desc">Book description goes here.</p>
                            </div>
                            <div>
                                <div class="modal-price-tier">
                                    <div class="modal-price-retail">
                                        Retail Price<br>
                                        <del id="modal-retail-price">₹0</del>
                                    </div>
                                    <div class="modal-price-student">
                                        <span id="modal-discount-lbl">Student Price</span>
                                        <strong id="modal-student-price">₹0</strong>
                                    </div>
                                </div>
                                <div class="modal-actions">
                                    <button class="btn btn-primary" id="modal-action-list-btn" style="flex:1;">Add to Reading List</button>
                                    <a href="#" target="_blank" class="btn btn-secondary" id="modal-action-whatsapp-btn" style="flex:1;">Buy Now</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Modal events
        document.getElementById('modal-close-btn').addEventListener('click', closeModal);
        document.getElementById('book-modal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('book-modal')) closeModal();
        });
    }

    function createDrawerDOM() {
        if (document.getElementById('reading-drawer')) return;
        const drawerHTML = `
            <div id="reading-drawer" class="reading-drawer">
                <div class="drawer-header">
                    <h3>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                        </svg>
                        My Reading List
                    </h3>
                    <button class="drawer-close" id="drawer-close-btn" aria-label="Close reading list">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
                <div class="drawer-content">
                    <div id="drawer-items-container">
                        <!-- Items dynamically generated -->
                    </div>
                </div>
                <div class="drawer-footer">
                    <div class="drawer-savings-card" id="drawer-savings-box">
                        <div class="savings-line">
                            <span>Total Retail Value:</span>
                            <span id="savings-retail">₹0</span>
                        </div>
                        <div class="savings-line">
                            <span>Your Student Price:</span>
                            <span id="savings-student">₹0</span>
                        </div>
                        <div class="savings-line savings-total">
                            <span>Total Savings:</span>
                            <span id="savings-amount">₹0</span>
                        </div>
                        <div class="savings-celebration" id="savings-celebration-text">Flash student ID to claim!</div>
                    </div>
                    <div class="drawer-actions">
                        <a href="#" target="_blank" class="btn btn-primary" id="drawer-whatsapp-checkout">
                            Reserve List via WhatsApp
                        </a>
                        <button class="btn btn-secondary" id="drawer-clear-btn">Clear All</button>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', drawerHTML);

        // Drawer Close & Clear events
        document.getElementById('drawer-close-btn').addEventListener('click', toggleDrawer);
        document.getElementById('drawer-clear-btn').addEventListener('click', clearReadingList);
    }

    function setupActiveNavbarLink() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('nav a');
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPath || (currentPath === '' && href === 'index.html')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    /* =========================================================================
       LIBRARY FILTERING & SEARCH SYSTEM
       ========================================================================= */

    // Setup Category Tabs dynamically on library.html
    if (filterTabsContainer) {
        const categories = ['All', 'Midnight Fantasy', 'Cozy Romance', 'Dark Academia & Thrillers', 'Timeless Classics'];
        
        categories.forEach((cat, idx) => {
            const btn = document.createElement('button');
            btn.className = `filter-tab ${idx === 0 ? 'active' : ''}`;
            btn.textContent = cat;
            btn.setAttribute('data-category', cat.toLowerCase());
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
                e.target.classList.add('active');
                activeFilters.category = cat.toLowerCase();
                applyFilters();
            });
            filterTabsContainer.appendChild(btn);
        });
    }

    // Setup Search bar listener on library.html
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            activeFilters.query = e.target.value.toLowerCase().trim();
            applyFilters();
        });
    }

    function applyFilters() {
        const filtered = books.filter(book => {
            const matchesCategory = activeFilters.category === 'all' || book.genre.toLowerCase() === activeFilters.category;
            const matchesSearch = book.title.toLowerCase().includes(activeFilters.query) || 
                                  book.author.toLowerCase().includes(activeFilters.query) ||
                                  book.genre.toLowerCase().includes(activeFilters.query);
            return matchesCategory && matchesSearch;
        });
        renderBooks(filtered);
    }

    /* =========================================================================
       BOOK RENDERING LOGIC
       ========================================================================= */

    function renderBooks(booksList) {
        if (!bookGrid) return;
        bookGrid.innerHTML = '';
        
        if (booksList.length === 0) {
            bookGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem; color: var(--text-muted);">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom:1rem; opacity:0.5;">
                        <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <p style="font-family: var(--font-main); font-style: italic; font-size: 1.2rem;">No matching stories found in our archives.</p>
                </div>
            `;
            return;
        }

        booksList.forEach(book => {
            const isInList = readingList.some(item => item.title === book.title);
            const card = document.createElement('article');
            card.className = `book-card ${isInList ? 'in-list' : ''}`;
            card.setAttribute('data-title', book.title);
            
            card.innerHTML = `
                <div class="book-card-inner">
                    <div class="book-spine-3d"></div>
                    <div class="book-cover-front ${book.colorClass}">
                        <div class="book-ornament-top">${book.ornament}</div>
                        <div class="book-title-container">
                            <h3 class="book-title-main">${book.title}</h3>
                            <p class="book-author-main">${book.author}</p>
                        </div>
                        <div class="book-details-bottom">
                            <span class="book-tag">${book.genre.split(' ')[0]}</span>
                            <span class="book-card-price">₹${book.student}</span>
                        </div>
                    </div>
                    <div class="book-pages-3d"></div>
                </div>
                <div class="bookmark-ribbon" title="In Reading List"></div>
            `;
            
            card.addEventListener('click', (e) => {
                // Open detailed modal
                openModal(book);
            });
            
            bookGrid.appendChild(card);
        });
    }

    // Render initial library if on the library.html page
    if (bookGrid) {
        // Render all books initially
        renderBooks(books);
    }

    // Render Featured Collection on index.html if container exists
    const homeFeaturedContainer = document.getElementById('featured-home-grid');
    if (homeFeaturedContainer) {
        // Pick 3 books to showcase (e.g. Secret History, Six of Crows, Pride and Prejudice)
        const featuredBooks = [books[0], books[1], books[2]];
        featuredBooks.forEach(book => {
            const isInList = readingList.some(item => item.title === book.title);
            const card = document.createElement('article');
            card.className = `book-card ${isInList ? 'in-list' : ''}`;
            card.setAttribute('data-title', book.title);
            
            card.innerHTML = `
                <div class="book-card-inner">
                    <div class="book-spine-3d"></div>
                    <div class="book-cover-front ${book.colorClass}">
                        <div class="book-ornament-top">${book.ornament}</div>
                        <div class="book-title-container">
                            <h3 class="book-title-main">${book.title}</h3>
                            <p class="book-author-main">${book.author}</p>
                        </div>
                        <div class="book-details-bottom">
                            <span class="book-tag">${book.genre.split(' ')[0]}</span>
                            <span class="book-card-price">₹${book.student}</span>
                        </div>
                    </div>
                    <div class="book-pages-3d"></div>
                </div>
                <div class="bookmark-ribbon" title="In Reading List"></div>
            `;
            
            card.addEventListener('click', () => {
                openModal(book);
            });
            
            homeFeaturedContainer.appendChild(card);
        });
    }

    /* =========================================================================
       MODAL POPUP OPERATIONS
       ========================================================================= */

    function openModal(book) {
        if (!modal) return;
        
        // Fill cover preview details
        const coverEl = document.getElementById('modal-book-cover');
        coverEl.className = `modal-book-preview ${book.colorClass}`;
        document.getElementById('modal-book-ornament').textContent = book.ornament;
        document.getElementById('modal-book-cover-title').textContent = book.title;
        document.getElementById('modal-book-cover-tag').textContent = book.genre;

        // Fill side details
        document.getElementById('modal-genre').textContent = book.genre;
        document.getElementById('modal-title').textContent = book.title;
        document.getElementById('modal-author').textContent = `By ${book.author}`;
        document.getElementById('modal-desc').textContent = book.desc;
        document.getElementById('modal-retail-price').textContent = `₹${book.retail}`;
        document.getElementById('modal-student-price').textContent = `₹${book.student}`;

        // Configure Modal Actions
        const listBtn = document.getElementById('modal-action-list-btn');
        const isInList = readingList.some(item => item.title === book.title);
        
        if (isInList) {
            listBtn.textContent = "Remove from Reading List";
            listBtn.style.backgroundColor = "transparent";
            listBtn.style.color = "var(--text-main)";
            listBtn.style.borderColor = "var(--border-dark)";
        } else {
            listBtn.textContent = "Add to Reading List";
            listBtn.style.backgroundColor = "var(--cta-green)";
            listBtn.style.color = "white";
            listBtn.style.borderColor = "var(--cta-green)";
        }
        
        // Re-bind click handlers
        listBtn.onclick = () => {
            toggleBookInList(book);
            openModal(book); // Refresh modal buttons
        };

        // Whatsapp direct buy configure
        const whatsappBtn = document.getElementById('modal-action-whatsapp-btn');
        const waMsg = encodeURIComponent(`Hi BookWorm! I have my Student ID ready. I'd like to reserve a copy of "${book.title}" by ${book.author} at the discounted student price of ₹${book.student} (Retail: ₹${book.retail}).`);
        whatsappBtn.setAttribute('href', `https://wa.me/919283238239?text=${waMsg}`);
        whatsappBtn.textContent = "Claim ID Discount";

        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop scrolling behind modal
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    /* =========================================================================
       WISHLIST / READING LIST MANAGEMENT
       ========================================================================= */

    function toggleDrawer() {
        if (!drawer) return;
        drawer.classList.toggle('active');
    }

    function toggleBookInList(book) {
        const idx = readingList.findIndex(item => item.title === book.title);
        if (idx > -1) {
            readingList.splice(idx, 1);
        } else {
            readingList.push(book);
        }
        localStorage.setItem('bookworm_reading_list', JSON.stringify(readingList));
        updateReadingListUI();
        
        // Update styling of grids
        document.querySelectorAll(`.book-card[data-title="${book.title}"]`).forEach(card => {
            card.classList.toggle('in-list');
        });
    }

    function removeBookByTitle(title) {
        readingList = readingList.filter(item => item.title !== title);
        localStorage.setItem('bookworm_reading_list', JSON.stringify(readingList));
        updateReadingListUI();

        // Update styling of grids
        document.querySelectorAll(`.book-card[data-title="${title}"]`).forEach(card => {
            card.classList.remove('in-list');
        });
    }

    function clearReadingList() {
        readingList = [];
        localStorage.removeItem('bookworm_reading_list');
        updateReadingListUI();
        document.querySelectorAll('.book-card').forEach(card => {
            card.classList.remove('in-list');
        });
    }

    function updateReadingListUI() {
        // Sync Navbar badge
        if (badge) {
            badge.textContent = readingList.length;
            badge.style.display = readingList.length > 0 ? 'flex' : 'none';
        }

        const container = document.getElementById('drawer-items-container');
        if (!container) return;

        if (readingList.length === 0) {
            container.innerHTML = `
                <div class="drawer-empty-state">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                    </svg>
                    <p style="font-family: var(--font-main); font-style: italic;">Your shelf is empty.</p>
                    <p style="font-size:0.8rem;">Explore the library archives and bookmark your favorites!</p>
                </div>
            `;
            document.getElementById('drawer-savings-box').style.display = 'none';
            document.getElementById('drawer-whatsapp-checkout').style.pointerEvents = 'none';
            document.getElementById('drawer-whatsapp-checkout').style.opacity = '0.5';
            return;
        }

        document.getElementById('drawer-savings-box').style.display = 'block';
        document.getElementById('drawer-whatsapp-checkout').style.pointerEvents = 'auto';
        document.getElementById('drawer-whatsapp-checkout').style.opacity = '1';

        // Render drawer items
        container.innerHTML = '<div class="drawer-list"></div>';
        const listDiv = container.querySelector('.drawer-list');

        let totalRetail = 0;
        let totalStudent = 0;

        readingList.forEach(book => {
            totalRetail += book.retail;
            totalStudent += book.student;

            const itemHTML = `
                <div class="drawer-item">
                    <div class="drawer-item-spine ${book.colorClass}"></div>
                    <div class="drawer-item-info">
                        <h4>${book.title}</h4>
                        <p>By ${book.author} — <strong style="color:var(--cta-green);">₹${book.student}</strong></p>
                    </div>
                    <button class="drawer-item-remove" data-title="${book.title}" aria-label="Remove book">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                    </button>
                </div>
            `;
            listDiv.insertAdjacentHTML('beforeend', itemHTML);
        });

        // Add event listeners for removal inside drawer
        listDiv.querySelectorAll('.drawer-item-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const title = btn.getAttribute('data-title');
                removeBookByTitle(title);
            });
        });

        // Update savings calculator
        const saved = totalRetail - totalStudent;
        document.getElementById('savings-retail').textContent = `₹${totalRetail}`;
        document.getElementById('savings-student').textContent = `₹${totalStudent}`;
        document.getElementById('savings-amount').textContent = `₹${saved}`;

        // Create Whatsapp reservation message for the entire list
        const reservationCheckoutBtn = document.getElementById('drawer-whatsapp-checkout');
        let itemListing = '';
        readingList.forEach((book, idx) => {
            itemListing += `${idx + 1}. ${book.title} (By ${book.author}) - Student ID price: ₹${book.student}\n`;
        });
        
        const messageText = `Hi BookWorm! I have my Student ID ready and would like to reserve the following books from my Reading List:\n\n${itemListing}\nTotal Student Price: ₹${totalStudent} (Total Savings: ₹${saved}!)\n\nThank you!`;
        const waLink = `https://wa.me/919283238239?text=${encodeURIComponent(messageText)}`;
        reservationCheckoutBtn.setAttribute('href', waLink);
    }

});