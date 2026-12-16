import runGame from '../index.js';

const description = 'What number is missing in the progression?';
const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const buildProgression = (start, step, length) => {
  const items = [];
  for (let i = 0; i < length; i += 1) {
    items.push(start + i * step);
  }
  return items;
};

const generateRound = () => {
  const start = getRandomInt(1, 20);
  const step = getRandomInt(2, 10);
  const length = 10;
  const progression = buildProgression(start, step, length);
  const hiddenIndex = getRandomInt(0, length - 1);
  const correctAnswer = String(progression[hiddenIndex]);
  progression[hiddenIndex] = '..';
  const question = progression.join(' ');
  return [question, correctAnswer];
};

export default () => runGame(description, generateRound);
