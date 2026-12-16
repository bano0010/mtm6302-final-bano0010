
# FlipStudy: Flashcard Trainer

**Developer:** Shahrbano Kazemi  
**Client:** Amon Euteneier  
**Course:** MTM6302 - Web Development with JavaScript

## Project Description

FlipStudy is a flashcard application that helps college students study for quizzes and exams.

This is my assigned developer project. My separate client project idea was a Birthday Reminder App.

## Features

- Create flashcards with questions and answers.
- Validate input and prevent duplicate questions.
- Show answers while studying.
- Mark cards as Got it or Still learning.
- Move to the next card after marking.
- Filter All Cards or Still Learning cards.
- Start studying again after finishing the deck.
- Delete individual cards with confirmation.
- Delete all cards with confirmation.
- Save flashcards and learning progress using Local Storage.
- Responsive design for mobile and desktop.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Local Storage
- GitHub Pages

## How to Use

1. Enter a question and answer.
2. Click Save Card.
3. Click Show Answer.
4. Select Got it or Still learning.
5. Click Next Card.
6. Use the filters to review your flashcards.
7. Click Start Over to study again.
8. Delete cards when needed.

## JavaScript Technical Summary

**Variables:** `cards`, `currentIndex`, and `selectedFilter` store application information.

**Objects:** Each flashcard is an object containing an ID, question, answer, and learning status.

**Functions:** `createCard()`, `displayCard()`, `markCard()`, and `nextCard()` organize application behaviour.

**Logic:** Conditional statements validate inputs, prevent duplicates, and control navigation.

**DOM Updates:** JavaScript updates flashcard questions, answers, status messages, and counters.

**DOM Events:** `addEventListener()` handles form submissions and button clicks.

**Local Storage:** `saveData()` and `loadData()` save and restore flashcards and preferences using JSON.

## Local Storage

Flashcards and learning progress are saved in the browser using the key `mtm6302-flipstudy-data`.

Saved data remains available after refreshing the page.

Delete All Cards removes the application's saved data.

## Setup Instructions

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Open `index.html` in a browser or using Live Server.
4. Create flashcards to begin studying.

No API key or additional installation is required.

## Project Documentation

### Milestone 2 Documents

- [Client Brief](docs/client-brief.pdf)
- [Application Plan](docs/flipstudy-application-plan.pdf)
- [Communication Log](docs/communication-log.docx)
- [Desktop Wireframe](docs/Wireframe%201_%20Desktop%20%28wide%20screen%29.png)
- [Mobile Wireframe](docs/Wireframe%202_%20Mobile%20%28narrow%20screen%29.png)

### Milestone 3 and Final Documents

- [Milestone 3 Progress](docs/milestone-3-progress.md)
- [Final Testing Record](docs/testing-record.md)

## Credits

Developed by Shahrbano Kazemi.

Application requirements provided by Amon Euteneier.

## Known Limitations

- Flashcards are stored locally in the browser.
- There is no account or cloud synchronization.
- The application supports one flashcard collection.
- Saved data is not shared between devices.

## Published Website

GitHub Pages URL: To be added after verifying the published website.
