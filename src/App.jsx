/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { Card } from "./components/Card";
import { GameHeader } from "./components/GameHeader";

const cardValues = [
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
];

function App() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);

  const initializeGame = () => {
    //SHUFFLE THE CARDS

    const finalCards = cardValues.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));

    setCards(finalCards);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (card) => {
    // Don't allow clcking is the card is already flipped, matched
    if (card.isFlipped || card.isMatched) return;

    // Update the card flip state
    const newCards = cards.map((c) => {
      if (c.id === card.id) {
        return { ...c, isFlipped: true };
      } else return c;
    });

    setCards(newCards);

    // console.log(card.id, flippedCards, flippedCards.length)
    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);
    console.log(card.id, flippedCards, flippedCards.length, newFlippedCards)

    // Check for match if two cards are flipped
    if (flippedCards.length === 1) {
      const firstCard = cards[flippedCards[0]]; // => 1st card, 2nd card is 'card'

      if (firstCard.value === card.value) {
        setTimeout(() => {
          setScore((prev) => prev + 1);
          setMatchedCards((prev) => [...prev, firstCard.id, card.id]);
          setCards((prev) =>
            prev.map((c) => {
              if (c.id === firstCard.id || c.id === card.id) {
                return { ...c, isMatched: true };
              } else return c;
            })
          );

          setFlippedCards([]);
        }, 500);
      } else {
        // flip back both if not matched
        setTimeout(() => {
          const flippedBackCards = newCards.map((c) => {
            if (newFlippedCards.includes(c.id)) {
              return { ...c, isFlipped: false };
            } else return c;
          });

          setCards(flippedBackCards);
          setFlippedCards([]);
        }, 1000);
      }
    }

    setMoves((prev) => prev + 1);
  };

  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={initializeGame} />
      <div className="cards-grid">
        {cards.map((card) => (
          <Card card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  );
}

export default App;
