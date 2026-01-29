import { GameRound, GameImage } from "../../types";
import childrenAI from "../images/childrenAI.jpeg";
import childrenREAL from "../images/childrenREAL.jpeg";
import trainAI from "../images/trainAI.jpeg";
import trainREAL from "../images/trainREAL.jpeg";
import dogFAKE from "../images/dogFAKE.jpeg";
import dogREAL from "../images/dogREAL.jpeg";
import snowREAL from "../images/snowREAL.jpeg";
import snowAI from "../images/snowAI.jpeg";
import parachuteAI from "../images/parachuteAI.jpeg";
import parachuteREAL from "../images/parachuteREAL.jpeg";
import droneREAL from "../images/droneREAL.jpeg";
import droneAI from "../images/droneAI.jpeg";
import beachAI from "../images/beachAI.jpg";
import beachREAL from "../images/beachREAL.jpg";
import cat1AI from "../images/cat1AI.jpg";
import cat1REAL from "../images/cat1REAL.jpg";
import catAI from "../images/catAI.jpg";
import catREAL from "../images/catREAL.jpg";
import clubAI from "../images/clubAI.png";
import clubREAL from "../images/clubREAL.jpg";
import drinkAI from "../images/drinkAI.png";
import drinkREAL from "../images/drinkREAL.jpg";
import ferrisAI from "../images/ferrisAI.png";
import ferrisREAL from "../images/ferrisREAL.jpg";
import handAI from "../images/handAI.jpg";
import handREAL from "../images/handREAL.jpg";
import nycAI from "../images/nycAI.png";
import nycREAL from "../images/nycREAL.jpg";
import posterAI from "../images/posterAI.jpg";
import posterREAL from "../images/posterREAL.jpg";
import runnerAI from "../images/runnerAI.png";
import runnerREAL from "../images/runnerREAL.jpg";
import tigerAI from "../images/tigerAI.png";
import tigerREAL from "../images/tigerREAL.jpg";


// Static Data Source - Replace URLs with your actual image paths later
// type: 'DESIGN' = Real/Human
// type: 'AI' = Artificial
const STATIC_DATA = [
  {
    subject: "Children playing",
    images: [
      { url: childrenAI, type: 'AI' },
      { url: childrenREAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "Train",
    images: [
      { url: trainAI, type: 'AI' },
      { url: trainREAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "Drone",
    images: [
      { url: droneAI, type: 'AI' },
      { url: droneREAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "Dog",
    images: [
      { url: dogFAKE, type: 'AI' },
      { url: dogREAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "Parachute descent",
    images: [
      { url: parachuteAI, type: 'AI' },
      { url: parachuteREAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "Snow landscape",
    images: [
      { url: snowAI, type: 'AI' },
      { url: snowREAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "Beach",
    images: [
      { url: beachAI, type: 'AI' },
      { url: beachREAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "Cat (set 1)",
    images: [
      { url: cat1AI, type: 'AI' },
      { url: cat1REAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "Cat (set 2)",
    images: [
      { url: catAI, type: 'AI' },
      { url: catREAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "Club scene",
    images: [
      { url: clubAI, type: 'AI' },
      { url: clubREAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "Drink",
    images: [
      { url: drinkAI, type: 'AI' },
      { url: drinkREAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "Ferris wheel",
    images: [
      { url: ferrisAI, type: 'AI' },
      { url: ferrisREAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "Hand",
    images: [
      { url: handAI, type: 'AI' },
      { url: handREAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "New York City",
    images: [
      { url: nycAI, type: 'AI' },
      { url: nycREAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "Poster design",
    images: [
      { url: posterAI, type: 'AI' },
      { url: posterREAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "Runner",
    images: [
      { url: runnerAI, type: 'AI' },
      { url: runnerREAL, type: 'DESIGN' }
    ]
  },
  {
    subject: "Tiger",
    images: [
      { url: tigerAI, type: 'AI' },
      { url: tigerREAL, type: 'DESIGN' }
    ]
  }
] as const;


export async function generateGameRounds(
  onProgress: (progress: number) => void
): Promise<GameRound[]> {
  const rounds: GameRound[] = [];
  const totalSteps = STATIC_DATA.length;

  // Simulate loading delay for game feel
  for (let i = 0; i < totalSteps; i++) {
    // Fake delay
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const data = STATIC_DATA[i];
    
    const image1: GameImage = {
      id: `round-${i}-img1`,
      url: data.images[0].url,
      type: data.images[0].type as 'DESIGN' | 'AI'
    };

    const image2: GameImage = {
      id: `round-${i}-img2`,
      url: data.images[1].url,
      type: data.images[1].type as 'DESIGN' | 'AI'
    };

    // Randomize order so AI isn't always second
    const isFirst = Math.random() > 0.5;
    
    rounds.push({
      id: i + 1,
      subject: data.subject,
      images: isFirst ? [image1, image2] : [image2, image1],
      userChoiceId: null,
      isCorrect: null
    });

    onProgress(((i + 1) / totalSteps) * 100);
  }

  return rounds;
}