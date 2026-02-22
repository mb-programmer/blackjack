class Cards {
    constructor(number, rankLower, rankUpper, suit) {
        this.number = number;
        this.rankLower = rankLower;
        this.rankUpper = rankUpper;
        this.suit = suit;
    }
}

const cards = {
    diamsTwo : new Cards(2, 2, 2, "diams"),
    diamsThree : new Cards(3, 3, 3, "diams"),
    diamsFour : new Cards(4, 4, 4, "diams"),
    diamsFive : new Cards(5, 5, 5, "diams"),
    diamsSix : new Cards(6, 6, 6, "diams"),
    diamsSeven : new Cards(7, 7, 7, "diams"),
    diamsEight : new Cards(8, 8, 8, "diams"),
    diamsNine : new Cards(9, 9, 9, "diams"),
    diamsTen : new Cards(10, 10, 10, "diams"),
    diamsJack : new Cards("j", "j", "J", "diams"),
    diamsQueen : new Cards("q", "q", "Q", "diams"),
    diamsKing : new Cards("k", "k", "K", "diams"),
    diamsAce : new Cards("a", "a", "A", "diams"),

    spadesTwo : new Cards(2, 2, 2, "spades"),
    spadesThree : new Cards(3, 3, 3, "spades"),
    spadesFour : new Cards(4, 4, 4, "spades"),
    spadesFive : new Cards(5, 5, 5, "spades"),
    spadesSix : new Cards(6, 6, 6, "spades"),
    spadesSeven : new Cards(7, 7, 7, "spades"),
    spadesEight : new Cards(8, 8, 8, "spades"),
    spadesNine : new Cards(9, 9, 9, "spades"),
    spadesTen : new Cards(10, 10, 10, "spades"),
    spadesJack : new Cards("j","j", "J", "spades"),
    spadesQueen : new Cards("q", "q", "Q", "spades"),
    spadesKing : new Cards("k", "k", "K", "spades"),
    spadesAce : new Cards("a", "a", "A", "spades"),

    heartsTwo : new Cards(2, 2, 2, "hearts"),
    heartsThree : new Cards(3, 3, 3, "hearts"),
    heartsFour : new Cards(4, 4, 4, "hearts"),
    heartsFive : new Cards(5, 5, 5, "hearts"),
    heartsSix : new Cards(6, 6, 6, "hearts"),
    heartsSeven : new Cards(7, 7, 7, "hearts"),
    heartsEight : new Cards(8, 8, 8, "hearts"),
    heartsNine : new Cards(9, 9, 9, "hearts"),
    heartsTen : new Cards(10, 10, 10, "hearts"),
    heartsJack : new Cards("j", "j", "J", "hearts"),
    heartsQueen : new Cards("q", "q", "Q", "hearts"),
    heartsKing : new Cards("k", "k", "K", "hearts"),
    heartsAce : new Cards("a", "a", "A", "hearts"),

    clubsTwo : new Cards(2, 2, 2, "clubs"),
    clubsThree : new Cards(3, 3, 3, "clubs"),
    clubsFour : new Cards(4, 4, 4, "clubs"),
    clubsFive : new Cards(5, 5, 5, "clubs"),
    clubsSix : new Cards(6, 6, 6, "clubs"),
    clubsSeven : new Cards(7, 7, 7, "clubs"),
    clubsEight : new Cards(8, 8, 8, "clubs"),
    clubsNine : new Cards(9, 9, 9, "clubs"),
    clubsTen : new Cards(10, 10, 10, "clubs"),
    clubsJack : new Cards("j", "j", "J", "clubs"),
    clubsQueen : new Cards("q", "q", "Q", "clubs"),
    clubsKing : new Cards("k", "k", "K", "clubs"),
    clubsAce : new Cards("a", "a", "A", "clubs"),
}
function shuffleCards(cardDeck) {

    let currentIndex = cardDeck.length,  randomIndex;    
  
    // While there remain elements to shuffle...
    while (currentIndex != 0) {                         
  
        // Pick a remaining element...
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
  
        // And swap it with the current element.
        [cardDeck[currentIndex], cardDeck[randomIndex]] = [
         cardDeck[randomIndex], cardDeck[currentIndex]];
    }
    return cardDeck;
}
