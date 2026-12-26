const clock = document.querySelector('time');
const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit'
});
function updateTime() {
  clock.textContent = format.format(new Date());
}
updateTime();
setInterval(updateTime, 10000);

const question = document.querySelector('#question');
const next = document.querySelector('button');
const questions = [
  question.textContent,
  'How do AI agents fix their own mistakes?'
];
let index = 0;
next.hidden = false;
next.onclick = () => {
  index = (index + 1) % questions.length;
  question.textContent = questions[index];
  next.textContent = '0' + (index + 1) + ' / 02　→';
};
