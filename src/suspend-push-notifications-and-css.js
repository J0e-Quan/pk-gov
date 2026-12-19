const noticeText = document.querySelector('.notifications-title')
noticeText.textContent = "Push notifications and RSS feeds are temporarily suspended. Please view 'Temporary suspension of push notifications and RSS feed' for more details."
console.log('hi')
const modal = document.querySelector('.notifications-modal')
modal.remove()
const noticeButton = document.querySelector('.notifications-button')
noticeButton.addEventListener('click', () => {
  console.log('hey ho')
  alert("Push notifications and RSS feeds are temporarily suspended. Please view 'Temporary suspension of push notifications and RSS feed' for more details.")
})