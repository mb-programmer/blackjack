const DEALER = "Dealer";
const PLAYER = "Player";

let currentPlayer = PLAYER;
let dealCardsBtn = document.getElementById("dealCardsBtn");
let cardOneDealer = document.getElementsByClassName("card-dealer")[0];
let cardTwoDealer = document.getElementsByClassName("card-dealer")[1];
let cardOnePlayer = document.getElementsByClassName("card-player")[0];
let cardTwoPlayer = document.getElementsByClassName("card-player")[1];
let printScoresDealer = document.getElementById("scoresDealer");
let printScoresPlayer = document.getElementById("scoresPlayer");
let scoresDealer = 0;
let scoresPlayer = 0;
let gameStarted = false;
let gameOver = false;
let dealerHasEqualPoints = false;
let dealerHasMoreThan16 = false;
let dealerHasMorePoints = false;
let dealerHasBlackjack = false;
let playerHasBlackjack = false;
let dealerIsDead = false;
let playerIsDead = false;
let cardDeck = [];
let cardDeckShuffled = [];
let cardsDealer = [];
let cardsPlayer = [];
let cardTemplatesDealer = [];
let cardTemplatesPlayer = [];
let cardIndex = 4; 

const messages = {
    gameNotStarted: "<p>Game is nog niet gestart.</p>",
    gameHasStarted:  "<p>Game gestart. De speler mag beginnen!</p>",
    dealerMayPullACard: "<p>De bank mag nog een kaart trekken.</p>",
    dealerPasses: "<p>De bank mag niet stoppen met kaarten trekken</p>",
    dealerHasEqualPoints: "<p>De bank en speler hebben allebei 16 punten, dus de bank stopt met kaarten trekken.</p>",
    dealerHasMoreThan16: "<p>De bank heeft meer dan 16 punten, dus de bank stopt met kaarten trekken.</p>",
    dealerHasMorePoints: "<p>De bank heeft meer punten dan de speler. De bank heeft gewonnen!</p>",
    dealerHasBlackjack: "<p>De bank heeft Blackjack!</p>",
    dealerIsDead: "<p>De bank is heeft meer dan 21 punten en is dus dood. De speler heeft gewonnen!</p>",
    playerMayPullACard: "<p>Speler mag nog een kaart trekken.</p>",
    playerHasMorePoints: "<p>Speler heeft meer punten dan de bank. De speler heeft gewonnen!</p>",
    playerPasses: "<p>Speler heeft gepassed. De bank is aan de beurt!</p>",
    playerHasBlackjack: "<p>Speler heeft Blackjack. De Speler heeft gewonnen!</p>",
    playerIsDead: "<p>Speler heeft meer dan 21 punten en is dus dood. De bank heeft gewonnen!</p>",
    equalGame: "<p>De bank en speler hebben allebei evenveel punten. het is dus een gelijkspel!</p>"
}

function checkButton() {  

    if (gameStarted == false) {
        dealCardsBtn.addEventListener("click", dealCards());
    }
    else if (gameStarted == true) {
        dealCardsBtn.addEventListener("click", hit());
    }
}

function dealCards() {

    cardDeck = Object.values(cards);
    cardDeckShuffled = shuffleCards(cardDeck); 
    
    for (let i = 0; i < cardDeckShuffled.length; i++) {   
        if (cardDeckShuffled[i].rankLower == 'j') {
            cardDeckShuffled[i].rankLower = 10;
        }
        else if (cardDeckShuffled[i].rankLower == 'q') {
            cardDeckShuffled[i].rankLower = 10;
        }
        else if (cardDeckShuffled[i].rankLower == 'k') {
            cardDeckShuffled[i].rankLower = 10;  
        }
        else if (cardDeckShuffled[i].rankLower == 'a') {
            randNumb = Math.floor(Math.random() * 2);
    
            if (randNumb == 0) {
                cardDeckShuffled[i].rankLower = 1; 
            }
            else if (randNumb == 1) {
                cardDeckShuffled[i].rankLower = 11; 
            }
        }
    }

    cardsDealer.push(cardDeckShuffled[0]);
    cardsDealer.push(cardDeckShuffled[1]);
    cardsPlayer.push(cardDeckShuffled[2]);
    cardsPlayer.push(cardDeckShuffled[3]);

    cardTemplatesPlayer.push(showCard(cardsPlayer[0]));
    cardTemplatesPlayer.push(showCard(cardsPlayer[1]));
    cardTemplatesDealer.push(showCard(cardsDealer[0]));
    cardTemplatesDealer.push(showCard(cardsDealer[1]));

    cardOneDealer.innerHTML = cardTemplatesDealer[0];
    cardOnePlayer.innerHTML = cardTemplatesPlayer[0];
    cardTwoPlayer.innerHTML = cardTemplatesPlayer[1];

    printScoresDealer.innerHTML = "?";
    printScoresPlayer.innerHTML = 0;
    dealCardsBtn.innerHTML = "Hit";
    gameStarted = true;
    calculateScores();
    checkScores();
    message(messages.gameHasStarted);
}

function showCard(card) {

    return "<tr class='playingCards'>" + "<div class='animate__animated animate__flipInY'>" +
    "<div class='card rank-" + card.number + " " + card.suit + "'>" + 
    "<span class='rank'>" + card.rankUpper + "</span>" +
    "<span class='suit'>&" + card.suit + ";" + "</span>" +
    "</div>" + "</div>" +"</tr>";
};

function addCard(currentPlayer, number, rankUpper, suit) {

    currentCards = document.getElementsByClassName(currentPlayer);
    newCard = document.createElement("td");
    newCard.setAttribute("class", "card-dealer");

    cardContent = "<div class='animate__animated animate__flipInY'>" +
        "<div class='card rank-" + number + " " + suit + "'>" + 
        "<span class='rank'>" + rankUpper + "</span>" +
        "<span class='suit'>&" + suit + ";" + "</span>" +
        "</div>" + "</div>";

    newCard.innerHTML = cardContent;
    currentCards[0].append(newCard);
};

function hit() {

    if (gameOver == false) {
        if (currentPlayer == DEALER) {
            message(messages.dealerMayPullACard);
            cardsDealer.push(cardDeckShuffled[cardIndex]);
            const lastCard = cardsDealer[cardsDealer.length - 1];

            let number = lastCard.number;
            let rankUpper = lastCard.rankUpper;
            let suit = lastCard.suit;

            addCard("dealer", number, rankUpper, suit);

            cardIndex++;  
            calculateScores();
            checkScores();
        }
        else if (currentPlayer == PLAYER) {
            message(messages.playerMayPullACard);
            cardsPlayer.push(cardDeckShuffled[cardIndex]);
            const lastCard = cardsPlayer[cardsPlayer.length - 1];

            let number = lastCard.number;
            let rankUpper = lastCard.rankUpper;
            let suit = lastCard.suit;

            addCard("player", number, rankUpper, suit);

            cardIndex++; 
            calculateScores();
            checkScores();
        }
    }
    else {
        alert('Het spel is voorbij. Druk op reset om een nieuw spel te starten!');
    }
}

function pass() {  

    if (gameOver == false) {
        if (gameStarted == false) {
            message(messages.gameNotStarted);
        }

        else if (gameStarted == true) {

            if (currentPlayer == DEALER) {
                message(messages.dealerPasses);
            }

            else if (currentPlayer == PLAYER) {
                message(messages.playerPasses);
                currentPlayer = DEALER;
                cardTwoDealer.innerHTML = cardTemplatesDealer[1];
                document.getElementById("scoresDealer").innerHTML = scoresDealer;
                calculateScores();
                checkScores();
            }
        }
    } else {
        alert('Het spel is voorbij. Druk op reset om een nieuw spel te starten!');
    }
}

function calculateScores() {

    if (currentPlayer == DEALER ) {
        scoresDealer = 0;

        for (let i = 0; i < cardsDealer.length; i++) {
            scoresDealer+=cardsDealer[i].rankLower;            
        }
        printScoresDealer.innerHTML = scoresDealer;
    }

    if (currentPlayer == PLAYER ) {
        scoresPlayer = 0;

        for (let i = 0; i < cardsPlayer.length; i++) {
            scoresPlayer+=cardsPlayer[i].rankLower;            
        }
        printScoresPlayer.innerHTML = scoresPlayer;
    }
}

function checkScores() {

    if (currentPlayer == DEALER) {

        if (scoresDealer == 21) {
            dealerHasBlackjack = true;
        }
        if (scoresDealer > 21) {
            dealerIsDead = true;
        }
        if (scoresDealer == 16 && scoresPlayer == 16) {
            dealerHasEqualPoints = true;
        } 
        if (scoresDealer >= 17 && scoresDealer < 21) {
            dealerHasMoreThan16 = true;
        }
        if (scoresDealer > scoresPlayer) {
            dealerHasMorePoints = true;
        }
        gameProgress(); 
    }
    if (currentPlayer == PLAYER) {

        if (scoresPlayer == 21) {
            playerHasBlackjack = true;
        }
        if (scoresPlayer > 21) {
            playerIsDead = true; 
        }
        gameProgress(); 
    } 
}

function gameProgress() {

    if (currentPlayer == DEALER) {
        if (dealerHasBlackjack == true) {
            message(messages.dealerHasBlackjack);
            gameOverCheck();
        }
        else if (dealerIsDead == true) {
            message(messages.dealerIsDead);
            gameOverCheck();
        }
        else if (dealerHasMoreThan16 == true && dealerHasMorePoints == true) {
            message(messages.dealerHasMorePoints);
            gameOverCheck();
        }
        else if (dealerHasMoreThan16 == true && dealerHasMorePoints == false) {
            message(messages.playerHasMorePoints);
            gameOverCheck();
        }
        else if (dealerHasMoreThan16 == true && dealerHasEqualPoints == true) {
            message(messages.equalGame);
            gameOverCheck();
        }
    }
    if (currentPlayer == PLAYER) {
        if (playerHasBlackjack == true) {
            message(messages.playerHasBlackjack);
            gameOverCheck();
        }
        if (playerIsDead == true) {
            message(messages.playerIsDead);
            gameOverCheck();
        } 
    }
}    

function message(msg) { 
    document.getElementById("message-section").innerHTML = msg;
}

function gameOverCheck() {
    gameOver = true;
};

function reset(){
    let reset = confirm("Weet u zeker dat u het spel wilt resetten?");
    if (reset == true) {
        location.reload();
    }
}


