const noticeText = document.querySelector('.notifications-title')
if (noticeText !== null) {
  noticeText.textContent = "Push notifications and RSS feeds are temporarily suspended. Please view 'Temporary suspension of push notifications and RSS feed' for more details."
}
const modal = document.querySelector('.notifications-modal')
if (modal !== null) {
  modal.remove()
}
const noticeButton = document.querySelector('.notifications-button')
if (noticeButton !== null) {
  noticeButton.remove()
}
const rssButton = document.querySelector('.button.rss')
if (rssButton !== null) {
  rssButton.remove()
}