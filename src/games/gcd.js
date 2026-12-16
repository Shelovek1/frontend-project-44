import runGame from '../index.js';

const description = 'Find the greatest common divisor of given numbers.';
const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const getGcd = (a, b) => (b === 0 ? a : getGcd(b, a % b));

const generateRound = () => {
  const a = getRandomInt(1, 100);
  const b = getRandomInt(1, 100);
  const question = `${a} ${b}`;
  const correctAnswer = String(getGcd(a, b));
  return [question, correctAnswer];
};

export default () => runGame(description, generateRound);
