
# FlipStudy Final Project - Testing Record

Developer: Shahrbano Kazemi
Application: FlipStudy: Flashcard Trainer

## Test 1: Create Flashcard
Starting condition: Application is open.
Action: Enter a valid question and answer, then click Save Card.
Expected result: Card is saved and a success message appears.
Actual result: The card was saved successfully, the input fields cleared, and the flashcard was available in the study section.
Outcome: Passed

## Test 2: Local Storage
Starting condition: At least one flashcard is saved.
Action: Refresh the webpage.
Expected result: Saved flashcards remain available.
Actual result: Both flashcards remained saved after refreshing. The learning status was restored, and the answer appeared when Show Answer was clicked.
Outcome: Passed

## Test 3: Show Answer
Starting condition: A flashcard is displayed.
Action: Click Show Answer.
Expected result: The answer appears below the question.
Actual result: Both flashcards displayed their correct answers when Show Answer was clicked. The answers were hidden before clicking the button.
Outcome: Passed

## Test 4: Mark Flashcard
Starting condition: The answer is visible.
Action: Click Got it.
Expected result: The status changes to Got it and Next Card becomes enabled.
Actual result: Both Got it and Still learning updated the card status correctly. Next Card became enabled after selecting a learning status.
Outcome: Passed

## Test 5: Next Card
Starting condition: Two flashcards exist and the current card is marked.
Action: Click Next Card.
Expected result: The next question appears with its answer hidden.
Actual result: Next Card displayed the following flashcard with its answer hidden. After the last card, the end-of-deck message appeared. Start Over returned to the first card.
Outcome: Passed

## Test 6: Filters
Starting condition: At least one card is marked Got it and another is Still learning.
Action: Click Still Learning, then All Cards.
Expected result: Only matching cards appear under Still Learning; all cards appear under All Cards.
Actual result: The Still Learning filter displayed only cards marked Still learning. The All Cards filter displayed both saved flashcards.
Outcome: Passed

## Test 7: Delete Card
Starting condition: At least two cards exist.
Action: Click Delete Card, cancel once, then confirm deletion.
Expected result: Cancel keeps the card; confirmation deletes it.
Actual result: Cancel kept the flashcard unchanged. Confirming Delete removed the selected flashcard and updated the counter.
Outcome: Passed

## Test 8: Delete All Cards
Starting condition: Saved cards exist.
Action: Click Delete All Cards and confirm.
Expected result: All flashcards are removed and the empty state appears.
Actual result: Cancel kept all flashcards. Confirming Delete removed all saved flashcards. The empty state appeared, and the cards remained deleted after refreshing.
Outcome: Passed

## Test 9: Validation
Starting condition: Create Card form is available.
Action: Try blank or spaces-only inputs and a duplicate question.
Expected result: Appropriate error messages appear and invalid cards are not saved.
Actual result: Empty fields were prevented by the form validation. Spaces-only input displayed an error message. Duplicate questions were rejected, even with different capitalization.
Outcome: Passed

## Test 10: Accessibility and Responsive Layout
Starting condition: Application is open.
Action: Navigate using Tab and test the page at mobile width.
Expected result: Controls are keyboard accessible and the layout remains readable.
Actual result: I tested the application using the iPhone SE screen size. The layout was responsive, and the content and buttons displayed correctly without horizontal scrolling.
Outcome: Passed
