// Page Navigation
let currentPage = 1;
let selectedOutfit = null;
let selectedPicnicItem = null;

function goToPage(pageNumber) {
    // Hide current page
    const currentPageElement = document.getElementById(`page${currentPage}`);
    currentPageElement.classList.remove('active');

    // Show new page after a short delay
    setTimeout(() => {
        const newPageElement = document.getElementById(`page${pageNumber}`);
        newPageElement.classList.add('active');
        currentPage = pageNumber;

        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
}

// Picnic Item Selection
function selectPicnicItem(card, itemName) {
    // Get all picnic cards (first set of outfit-cards on page 3)
    const picnicSection = card.closest('.poll-section');
    const picnicCards = picnicSection.querySelectorAll('.outfit-card');

    // Remove previous selection from picnic cards only
    picnicCards.forEach(c => c.classList.remove('selected'));

    // Add selection to clicked card
    card.classList.add('selected');
    selectedPicnicItem = itemName;

    // Show confirmation message
    const confirmation = document.getElementById('picnicConfirmation');
    confirmation.classList.remove('hidden');

    // Check if we should show submit button
    checkIfReadyToSubmit();
}

// Outfit Selection
function selectOutfit(card, outfitName) {
    // Get all outfit cards in this section
    const outfitSection = card.closest('.poll-section');
    const outfitCards = outfitSection.querySelectorAll('.outfit-card');

    // Remove previous selection from outfit cards only
    outfitCards.forEach(c => c.classList.remove('selected'));

    // Add selection to clicked card
    card.classList.add('selected');
    selectedOutfit = outfitName;

    // Show confirmation message on page 3
    const confirmation = document.getElementById('outfitConfirmation');
    confirmation.classList.remove('hidden');

    // Show continue button on page 3
    const continueBtn = document.getElementById('continueBtn');
    continueBtn.classList.remove('hidden');
}

// Check if picnic item is selected to show submit button
function checkIfReadyToSubmit() {
    if (selectedPicnicItem) {
        const submitBtn = document.getElementById('submitBtn');
        submitBtn.classList.remove('hidden');
    }
}

// Submit All Choices
function submitChoices() {
    if (!selectedPicnicItem) {
        alert('Please select a picnic option first! 😊');
        return;
    }

    // Create the message with both choices
    let message = `Noluthando's Birthday Weekend Choices! 😌✨\n\n`;

    if (selectedOutfit) {
        message += `📅 Saturday Dinner Outfit: ${selectedOutfit}\n\n`;
    }

    message += `🧺 Sunday Picnic Food Request: ${selectedPicnicItem}`;

    // WhatsApp number in international format (27 is South Africa country code)
    const whatsappNumber = '27681073424'; // 068 107 3424
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    // iOS and Android compatible - opens WhatsApp
    // Use window.location.href for better iOS compatibility
    if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        // iOS devices - use location.href for better compatibility
        window.location.href = whatsappUrl;
    } else {
        // Android and other devices - open in new tab
        window.open(whatsappUrl, '_blank');
    }

    // Show confirmation page after a short delay
    setTimeout(() => {
        goToPage(5);
    }, 1500);
}

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Disable back button from breaking the experience
window.addEventListener('popstate', function(e) {
    e.preventDefault();
    if (currentPage > 1) {
        goToPage(currentPage - 1);
    }
});
