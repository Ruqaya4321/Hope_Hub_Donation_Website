// Data storage
let listings = JSON.parse(localStorage.getItem('donationListings')) || [];
let requests = JSON.parse(localStorage.getItem('itemRequests')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Show/hide sections
function showSection(sectionId) {

    // ✅ AUTH CHECK
    if ((sectionId === 'donate' || sectionId === 'request') && !currentUser) {
        alert('⚠️ Please login/register first!');
        sectionId = 'auth';
    }

    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');

    // nav active fix
    document.querySelectorAll('nav button').forEach(btn => btn.classList.remove('active'));
    if (event && event.target) event.target.classList.add('active');

    if (sectionId === 'donationListings') loadListings();
    if (sectionId === 'itemRequests') loadRequests();
}

// ✅ AUTH SYSTEM
document.getElementById('authForm').addEventListener('submit', function(e) {
    e.preventDefault();

    currentUser = {
        name: document.getElementById('authName').value,
        phone: document.getElementById('authPhone').value,
        type: document.getElementById('authType').value
    };

    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    alert('✅ Login successful!');
    showSection('home');
});


// Handle donation form
document.getElementById('donateForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const listing = {
        id: 'DON-' + Date.now().toString().slice(-6),
        userPhone: currentUser.phone, // ✅ NEW (ownership)
        name: document.getElementById('donorName').value,
        phone: document.getElementById('donorPhone').value,
        type: document.getElementById('itemType').value,
        details: document.getElementById('itemDetails').value,
        location: document.getElementById('location').value,
        photo: document.getElementById('itemPhoto').files[0] ? URL.createObjectURL(document.getElementById('itemPhoto').files[0]) : '',
        timestamp: new Date().toLocaleString()
    };

    listings.unshift(listing);
    localStorage.setItem('donationListings', JSON.stringify(listings));

    alert('✅ Listing posted successfully!\nID: ' + listing.id);
    this.reset();
    showSection('donationListings');
});


// Handle request form
document.getElementById('requestForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const request = {
        id: 'REQ-' + Date.now().toString().slice(-6),
        userPhone: currentUser.phone, // ✅ NEW
        name: document.getElementById('reqName').value,
        phone: document.getElementById('reqPhone').value, // ✅ FIXED
        type: document.getElementById('reqType').value,
        details: document.getElementById('reqDetails').value,
        timestamp: new Date().toLocaleString()
    };

    requests.unshift(request);
    localStorage.setItem('itemRequests', JSON.stringify(requests));

    alert('✅ Request submitted successfully!\nID: ' + request.id);
    this.reset();
    showSection('itemRequests');
});


// Load donation listings
function loadListings() {
    const container = document.getElementById('listingsContainer');
    container.innerHTML = '';

    listings.forEach((listing, index) => {
        const card = document.createElement('div');
        card.className = 'listing-card';

        card.innerHTML = `
            ${listing.userPhone === currentUser?.phone ? 
            `<button class="delete-btn" onclick="deleteListing(${index})">🗑️</button>` : ''}

            <div class="listing-id">${listing.id}</div>
            <img src="${listing.photo || 'https://via.placeholder.com/300x200?text=Item+Photo'}">
            <h3>${listing.type}</h3>
            <p><strong>Details:</strong> ${listing.details}</p>
            <p><strong>Location:</strong> ${listing.location}</p>
            <p><em>${listing.timestamp}</em></p>

            <button class="contact-btn" onclick="requestContact('${listing.id}')">Contact Donor</button>
        `;
        container.appendChild(card);
    });
}


// Load requests
function loadRequests() {
    const container = document.getElementById('requestsContainer');
    container.innerHTML = '';

    requests.forEach((request, index) => {
        const card = document.createElement('div');
        card.className = 'request-card';

        card.innerHTML = `
            ${request.userPhone === currentUser?.phone ? 
            `<button class="delete-btn" onclick="deleteRequest(${index})">🗑️</button>` : ''}

            <div class="request-id">${request.id}</div>
            <img src="https://via.placeholder.com/300x200?text=${request.type}">
            <h3>${request.type}</h3>
            <p><strong>Details:</strong> ${request.details}</p>
            <p><strong>Phone:</strong> ${request.phone}</p>
            <p><em>${request.timestamp}</em></p>

            <button class="contact-btn" onclick="contactRequester('${request.id}')">Contact Requester</button>
        `;
        container.appendChild(card);
    });
}


// Delete listing
function deleteListing(index) {

    if (listings[index].userPhone !== currentUser.phone) {
        alert('❌ You can only delete your own listing!');
        return;
    }

    if (confirm('Delete this listing?')) {
        listings.splice(index, 1);
        localStorage.setItem('donationListings', JSON.stringify(listings));
        loadListings();
    }
}


// Delete request
function deleteRequest(index) {

    if (requests[index].userPhone !== currentUser.phone) {
        alert('❌ You can only delete your own request!');
        return;
    }

    if (confirm('Delete this request?')) {
        requests.splice(index, 1);
        localStorage.setItem('itemRequests', JSON.stringify(requests));
        loadRequests();
    }
}


// Contact functions (UNCHANGED)
function requestContact(listingId) {
    const phone = prompt('Enter your phone number (10 digits):');
    if (phone && /^\d{10}$/.test(phone)) {
        alert(`✅ Request sent! Listing ID: ${listingId}`);
    } else {
        alert('❌ Invalid phone number');
    }
}

function contactRequester(requestId) {
    const phone = prompt('Enter your phone number (10 digits):');
    if (phone && /^\d{10}$/.test(phone)) {
        alert(`✅ Contact request sent! Request ID: ${requestId}`);
    } else {
        alert('❌ Invalid phone number');
    }
}


// Initialize
window.onload = () => showSection('home');
