import {Question} from '../types';
import {moviesQuestions} from './movies';
import {vacationQuestions} from './vacation';
import {careerQuestions} from './career';
import {foodQuestions} from './food';
import {technologyQuestions} from './technology';
import {lifestyleQuestions} from './lifestyle';
import {superpowerQuestions} from './superpower';
import {relationshipsQuestions} from './relationships';
import {entertainmentQuestions} from './entertainment';
import {sportsQuestions} from './sports';
import {adventureQuestions} from './adventure';
import {moneyQuestions} from './money';
import {healthQuestions} from './health';
import {fantasyQuestions} from './fantasy';
import {scienceQuestions} from './science';
import {gamingQuestions} from './gaming';
import {socialQuestions} from './social';
import {futureQuestions} from './future';
import {philosophyQuestions} from './philosophy';
import {randomQuestions} from './random';

export const allQuestions: Question[] = [
  ...moviesQuestions,
  ...vacationQuestions,
  ...careerQuestions,
  ...foodQuestions,
  ...technologyQuestions,
  ...lifestyleQuestions,
  ...superpowerQuestions,
  ...relationshipsQuestions,
  ...entertainmentQuestions,
  ...sportsQuestions,
  ...adventureQuestions,
  ...moneyQuestions,
  ...healthQuestions,
  ...fantasyQuestions,
  ...scienceQuestions,
  ...gamingQuestions,
  ...socialQuestions,
  ...futureQuestions,
  ...philosophyQuestions,
  ...randomQuestions,
];

export const categories = [
  'Random',
  'Movies',
  'Vacation',
  'Career',
  'Food',
  'Technology',
  'Lifestyle',
  'Superpower',
  'Relationships',
  'Entertainment',
  'Sports',
  'Adventure',
  'Money',
  'Health',
  'Fantasy',
  'Science',
  'Gaming',
  'Social',
  'Future',
  'Philosophy',
];
