const clock = document.querySelector('time');
const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit'
});
function updateTime() {
  clock.textContent = format.format(new Date());
}
updateTime();
setInterval(updateTime, 10000);
