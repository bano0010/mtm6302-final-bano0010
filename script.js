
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
