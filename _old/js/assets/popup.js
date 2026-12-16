


// popup.js
window.onload = function () {
    console.log("Popup.js is loaded");
    // Create popup container
    const popupDiv = document.createElement('div');
    popupDiv.id = 'popup';
    popupDiv.classList.add('popup');
    popupDiv.innerHTML = `
        <div class="popup-content">
            <h2>Are you still browsing?</h2>
            <p>You've been on the site for a while. Would you like to stay or log out?</p>
            <button id="stay">Stay on Page</button>
            <button id="logout">Logout</button>
        </div>
    `;

    // Append the popup to the body
    document.body.appendChild(popupDiv);

    // Popup logic
    const popup = document.getElementById('popup');
    const stayButton = document.getElementById('stay');
    const logoutButton = document.getElementById('logout');

    // Timer for 30 minutes
    // const popupTimeout = setTimeout(() => {
    //     popup.style.display = 'flex'; // Show the popup
    // }, 30 * 60 * 1000); // 30 minutes

    // Timer test for 10 seconds 
    const popupTimeout = setTimeout(() => {
        popup.style.display = 'flex'; // Show the popup
    }, 10 * 1000); // 30 seconds



    // Event listeners for buttons
    stayButton.addEventListener('click', () => {
        popup.style.display = 'none'; // Hide popup
        clearTimeout(popupTimeout); // Reset the timer
    });

    logoutButton.addEventListener('click', () => {
        window.location.href = '/login'; // Redirect to login page
    });

    // Optional: Reset timer if user interacts with the page (clicks, scrolls, etc.)
    const resetTimer = () => {
        clearTimeout(popupTimeout); // Reset the timer if any user activity
        setTimeout(() => {
            popup.style.display = 'flex'; // Show the popup after 30 minutes again
        }, 30 * 60 * 1000); // Reset for another 30 minutes
    };

    // Event listeners to detect user activity
    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('scroll', resetTimer);
    window.addEventListener('keydown', resetTimer);
    window.addEventListener('click', resetTimer);
};
