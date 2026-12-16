
/*
FlipStudy: Flashcard Trainer
Milestone 3 - JavaScript Implementation Plan
Developer: Shahrbano Kazemi

This file contains planned JavaScript behaviour.
Full functionality will be implemented for the final project.
*/

// STEP 1 - Variables and objects
// Create an empty array to store flashcards.
// Each card will contain:
// - A unique ID
// - A question
// - An answer
// - A status: "Still learning" or "Got it"
// Create variables for the selected filter, current
// card position, and whether the answer is visible.

// STEP 2 - Select HTML elements
// Select the Create Card form.
// Select the Question and Answer inputs.
// Select the Save Card button and form message.
// Select the study card, question, answer, and status.
// Select the card counter and study message.
// Select all filter and study buttons.
// Select the empty state and confirmation dialogs.

// STEP 3 - Load saved data when the page opens
// Check Local Storage for saved FlipStudy information.
// If saved data exists, convert it from JSON.
// Restore flashcards, their statuses, and selected filter.
// Start at the first card with its answer hidden.
// If no data exists, show the empty state.
// Update the display.

// STEP 4 - F1: Create a flashcard
// Listen for the Create Card form submission.
// Prevent the page from refreshing.
// Read and trim the Question and Answer fields.
// If either field is empty, show an error and stop.
// Check the question is no longer than 120 characters.
// Check the answer is no longer than 250 characters.
// Check for duplicate questions, ignoring capitalization.
// If valid, create a card object with a unique ID.
// Set the new card's status to "Still learning".
// Add the card to the collection.
// Update the card display and counter.
// Save changes to Local Storage.
// Clear the form and focus the Question field.
// Show "Card saved" below the form.

// STEP 5 - F2: Study flashcards
// Display one card at a time with its question visible.
// Show the current position, for example "Card 1 of 3".
// When Show Answer is clicked, reveal the answer.
// Keep the question visible above the answer.
// Show Got it and Still learning buttons.
// Move keyboard focus to the Got it button.
// Keep Next Card disabled until the user marks the card.
// Enable Next Card after Got it or Still learning is selected.
// When Next Card is clicked, move to the following card.
// Hide the answer when the next card appears.
// After the last card, show the end-of-deck message.
// When Start Over is clicked, return to the first card.

// STEP 6 - F3: Mark a flashcard
// Listen for clicks on Got it and Still learning.
// Only allow marking after the answer is visible.
// Update the current card's learning status.
// Save the updated collection to Local Storage.
// Enable Next Card after the user marks the card.
// Wait for the user to click Next Card.
// Update the question, status, and card counter.

// STEP 7 - F4: Filter flashcards
// Listen for clicks on All Cards and Still Learning.
// Update the selected filter.
// Update aria-pressed on both filter buttons.
// If All Cards is selected, show all saved cards.
// If Still Learning is selected, show matching cards.
// Reset the study position to the first matching card.
// Update the card counter.
// Save the selected filter to Local Storage.
// If every card is mastered, show the success message.

// STEP 8 - F5: Delete a flashcard
// Listen for clicks on Delete Card.
// Open the delete confirmation dialog.
// If Cancel is clicked, close it without changes.
// If Delete is confirmed, remove the current card.
// Update the visible card and counter.
// Save changes to Local Storage.
// Show "Card deleted".

// STEP 9 - Delete all flashcards
// Listen for clicks on Delete All Cards.
// Open the Delete All confirmation dialog.
// If Cancel is clicked, do nothing.
// If Delete is confirmed, clear all stored cards.
// Reset the filter to All Cards.
// Reset the card position and answer visibility.
// Update the display to show the empty state.
// Make sure the collection remains empty after refresh.

// STEP 10 - Save application data
// Use the Local Storage key "mtm6302-flipstudy-data".
// Save cards, learning statuses, and selected filter.
// Store this information together as a JSON string.
// Save after creating, marking, deleting, or filtering.

// STEP 11 - Update interface states
// Show the empty message if there are no cards.
// Hide study buttons when no cards are available.
// Display success feedback after completed actions.
// Display error feedback after invalid input.
// Keep the user's input unchanged when validation fails.
// Show a special message when all cards are mastered.

// STEP 12 - Testing
// Test adding valid and invalid cards.
// Test duplicate questions and character limits.
// Test revealing answers and moving between cards.
// Test marking, filtering, and deleting cards.
// Test Local Storage restoration after refreshing.
// Test keyboard navigation and mobile layout.
// Test confirmation dialogs and clearing saved data.



/*
FlipStudy: Flashcard Trainer
Final Project - JavaScript
Developer: Shahrbano Kazemi
*/

// STEP 1 - Application data and saved preferences
const storageKey = "mtm6302-flipstudy-data";
let cards = [];
let selectedFilter = "all";
let currentIndex = 0;
let activeCardId = null;
let answerVisible = false;
let cardMarked = false;

// STEP 2 - Select the HTML elements
const cardForm = document.getElementById("card-form");
const questionInput = document.getElementById("question");
const answerInput = document.getElementById("answer");
const formMessage = document.getElementById("form-message");
const flashcard = document.getElementById("flashcard");
const cardQuestion = document.getElementById("card-question");
const cardAnswer = document.getElementById("card-answer");
const cardStatus = document.getElementById("card-status");
const cardCounter = document.getElementById("card-counter");
const answerArea = document.getElementById("answer-area");
const emptyState = document.getElementById("empty-state");
const studyMessage = document.getElementById("study-message");
const showAnswerButton = document.getElementById("show-answer");
const gotItButton = document.getElementById("got-it");
const markLearningButton = document.getElementById("mark-learning");
const nextCardButton = document.getElementById("next-card");
const markActions = document.getElementById("mark-actions");
const allCardsButton = document.getElementById("all-cards");
const stillLearningButton = document.getElementById("still-learning");
const endMessage = document.getElementById("end-message");
const startOverButton = document.getElementById("start-over");
const deleteCardButton = document.getElementById("delete-card");
const deleteDialog = document.getElementById("delete-dialog");
const cancelDeleteButton = document.getElementById("cancel-delete");
const confirmDeleteButton = document.getElementById("confirm-delete");
const deleteAllButton = document.getElementById("delete-all");
const deleteAllDialog = document.getElementById("delete-all-dialog");
const cancelDeleteAllButton = document.getElementById("cancel-delete-all");
const confirmDeleteAllButton = document.getElementById("confirm-delete-all");

// STEP 3 - Save and restore data using Local Storage
function saveData() {
    const appData = {
        cards: cards,
        selectedFilter: selectedFilter
    };

    localStorage.setItem(
        storageKey,
        JSON.stringify(appData)
    );
}

function loadData() {
    const savedData = localStorage.getItem(storageKey);

    if (savedData !== null) {
        try {
            const appData = JSON.parse(savedData);

            if (appData && Array.isArray(appData.cards)) {
                cards = appData.cards.filter(function (card) {
                    return card &&
                        typeof card.id === "number" &&
                        typeof card.question === "string" &&
                        typeof card.answer === "string" &&
                        (card.status === "Got it" ||
                            card.status === "Still learning");
                });
            }

            selectedFilter =
                appData && appData.selectedFilter === "learning"
                    ? "learning"
                    : "all";

        } catch (error) {
            console.error(
                "Could not restore FlipStudy data:",
                error
            );

            studyMessage.textContent =
                "Saved cards could not be loaded.";
        }
    }

    currentIndex = 0;
    activeCardId = null;
    answerVisible = false;
    cardMarked = false;

    displayCard();
}

// STEP 4 - Filter flashcards
function getFilteredCards() {
    if (selectedFilter === "learning") {
        return cards.filter(function (card) {
            return card.status === "Still learning";
        });
    }

    return cards;
}

// STEP 5 - Reset the study controls
function resetStudyControls() {
    answerVisible = false;
    cardMarked = false;

    answerArea.hidden = true;
    markActions.hidden = true;
    showAnswerButton.hidden = false;
    nextCardButton.hidden = true;
    nextCardButton.disabled = true;
}

// Display the current flashcard
function displayCard() {
    const filteredCards = getFilteredCards();

    allCardsButton.setAttribute(
        "aria-pressed",
        String(selectedFilter === "all")
    );

    stillLearningButton.setAttribute(
        "aria-pressed",
        String(selectedFilter === "learning")
    );

    endMessage.hidden = true;
    emptyState.hidden = true;
    studyMessage.textContent = "";

    resetStudyControls();

    // Empty state
    if (cards.length === 0) {
        activeCardId = null;
        emptyState.hidden = false;
        flashcard.hidden = true;
        cardCounter.hidden = true;
        showAnswerButton.hidden = true;
        deleteCardButton.hidden = true;
        return;
    }

    // All cards mastered in Still Learning filter
    if (filteredCards.length === 0) {
        activeCardId = null;
        flashcard.hidden = true;
        cardCounter.hidden = true;
        showAnswerButton.hidden = true;
        deleteCardButton.hidden = true;

        studyMessage.textContent =
            "Nice work! You've got every card.";
        return;
    }

    // Keep the current position valid
    currentIndex = Math.max(
        0,
        Math.min(currentIndex, filteredCards.length - 1)
    );

    const card = filteredCards[currentIndex];
    activeCardId = card.id;

    // Display card information
    flashcard.hidden = false;
    cardCounter.hidden = false;
    deleteCardButton.hidden = false;

    cardQuestion.textContent = card.question;
    cardAnswer.textContent = card.answer;
    cardStatus.textContent = "Status: " + card.status;

    cardCounter.textContent =
        "Card " + (currentIndex + 1) +
        " of " + filteredCards.length;
}

// STEP 6 - Create a flashcard
function createCard(event) {
    event.preventDefault();

    const question = questionInput.value.trim();
    const answer = answerInput.value.trim();

    // Check empty fields
    if (question === "" || answer === "") {
        formMessage.textContent =
            "Please enter both a question and an answer.";
        return;
    }

    // Check character limits
    if (question.length > 120 || answer.length > 250) {
        formMessage.textContent =
            "The question must be 120 characters or fewer and the answer 250 or fewer.";
        return;
    }

    // Check for duplicate questions
    const duplicate = cards.some(function (card) {
        return card.question.toLowerCase() ===
            question.toLowerCase();
    });

    if (duplicate) {
        formMessage.textContent =
            "This question already exists.";
        return;
    }

    // Create a card object
    const newCard = {
        id: Date.now() + Math.random(),
        question: question,
        answer: answer,
        status: "Still learning"
    };

    // Add and save the card
    cards.push(newCard);
    currentIndex = 0;

    saveData();
    displayCard();

    formMessage.textContent = "Card saved!";

    // Clear the form
    cardForm.reset();
    questionInput.focus();
}

// STEP 7 - Show the answer
function showAnswer() {
    if (activeCardId === null) {
        return;
    }

    answerVisible = true;
    answerArea.hidden = false;

    showAnswerButton.hidden = true;
    markActions.hidden = false;

    // Next Card stays disabled until marking
    nextCardButton.hidden = false;
    nextCardButton.disabled = true;

    gotItButton.focus();
}

// Mark a flashcard
function markCard(status) {
    if (!answerVisible || activeCardId === null) {
        return;
    }

    const card = cards.find(function (item) {
        return item.id === activeCardId;
    });

    if (!card) {
        return;
    }

    // Update status
    card.status = status;
    cardMarked = true;

    cardStatus.textContent = "Status: " + status;

    // Enable Next Card
    nextCardButton.disabled = false;

    studyMessage.textContent =
        "Card marked. Click Next Card to continue.";

    // Save learning progress
    saveData();
}

// STEP 8 - Next Card
function nextCard() {
    if (!cardMarked) {
        return;
    }

    const filteredCards = getFilteredCards();

    const position = filteredCards.findIndex(function (card) {
        return card.id === activeCardId;
    });

    // Handle a mastered card leaving Still Learning
    if (position === -1) {
        currentIndex = currentIndex;
    } else {
        currentIndex = position + 1;
    }

    // End of deck
    if (currentIndex >= filteredCards.length) {
        activeCardId = null;
        flashcard.hidden = true;
        cardCounter.hidden = true;
        showAnswerButton.hidden = true;
        markActions.hidden = true;
        nextCardButton.hidden = true;
        deleteCardButton.hidden = true;

        answerVisible = false;
        cardMarked = false;

        if (
            selectedFilter === "learning" &&
            filteredCards.length === 0
        ) {
            endMessage.hidden = true;

            studyMessage.textContent =
                "Nice work! You've got every card.";
        } else {
            endMessage.querySelector("p").textContent =
                "You've reached the end of the deck.";

            endMessage.hidden = false;
            studyMessage.textContent = "";
        }

        return;
    }

    displayCard();
}

// STEP 9 - Start Over
function startOver() {
    currentIndex = 0;
    displayCard();
}

// Change selected filter
function changeFilter(filter) {
    selectedFilter = filter;
    currentIndex = 0;

    saveData();
    displayCard();
}

// STEP 10 - Delete one card
function openDeleteDialog() {
    if (activeCardId !== null) {
        deleteDialog.showModal();
    }
}

// Cancel deletion
function cancelDelete() {
    deleteDialog.close();
}

// Confirm deletion
function confirmDelete() {
    const position = cards.findIndex(function (card) {
        return card.id === activeCardId;
    });

    if (position === -1) {
        deleteDialog.close();
        return;
    }

    // Remove selected card
    cards.splice(position, 1);
    deleteDialog.close();

    saveData();
    displayCard();

    studyMessage.textContent = "Card deleted.";
}

// STEP 11 - Delete All Cards
function openDeleteAllDialog() {
    if (cards.length === 0) {
        studyMessage.textContent =
            "There are no cards to delete.";
        return;
    }

    deleteAllDialog.showModal();
}

// Cancel Delete All
function cancelDeleteAll() {
    deleteAllDialog.close();
}

// Confirm Delete All
function confirmDeleteAll() {
    cards = [];
    currentIndex = 0;
    activeCardId = null;
    selectedFilter = "all";

    deleteAllDialog.close();

    // Remove only FlipStudy's saved data
    localStorage.removeItem(storageKey);

    displayCard();

    studyMessage.textContent = "All cards deleted.";
}

// STEP 12 - Event listeners
cardForm.addEventListener("submit", createCard);

showAnswerButton.addEventListener("click", showAnswer);

gotItButton.addEventListener("click", function () {
    markCard("Got it");
});

markLearningButton.addEventListener("click", function () {
    markCard("Still learning");
});

nextCardButton.addEventListener("click", nextCard);

startOverButton.addEventListener("click", startOver);

allCardsButton.addEventListener("click", function () {
    changeFilter("all");
});

stillLearningButton.addEventListener("click", function () {
    changeFilter("learning");
});

deleteCardButton.addEventListener(
    "click",
    openDeleteDialog
);

cancelDeleteButton.addEventListener(
    "click",
    cancelDelete
);

confirmDeleteButton.addEventListener(
    "click",
    confirmDelete
);

deleteAllButton.addEventListener(
    "click",
    openDeleteAllDialog
);

cancelDeleteAllButton.addEventListener(
    "click",
    cancelDeleteAll
);

confirmDeleteAllButton.addEventListener(
    "click",
    confirmDeleteAll
);

// STEP 13 - Start the application
loadData();
