'use strict';
let secret = Math.trunc(Math.random() * 20) + 1;

let score = 20;
let highscore = 0;
const mesg = function (message) {
  document.querySelector('.message').textContent = message;
};
document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);

  if (!guess) {
    mesg('no guessing');
  } else if (guess == secret) {
    mesg('correct answer');
    document.querySelector('body').style.backgroundColor = 'Green';
    document.querySelector('.number').style.width = '60rem';
    document.querySelector('.number').textContent = secret;
    if (score > highscore) {
      highscore = score;

      document.querySelector('.highscore').textContent = highscore;
    }
  } else if (guess != secret) {
    if (score >= 1) {
      guess > secret ? mesg('too high ') : mesg('too low');
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      document.querySelector('.score').textContent = 0;
      mesg(' OOPS You Lost');
    }
  }
});
document.querySelector('.again').addEventListener('click', function () {
  secret = Math.trunc(Math.random() * 20) + 1;
  document.querySelector('.number').textContent = '?';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.guess').value = '';
  mesg('start guessing');
  score = 20;
  document.querySelector('.score').textContent = score;
});
