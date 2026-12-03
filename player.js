const playlist = document.querySelector('#playlist')
const start = document.querySelector('#start')
let openTrack

function makeElement(tag, className, label) {
  const element = document.createElement(tag)
  element.className = className
  element.textContent = label
  return element
}

function openApplePlayer(panel, track) {
  const url = new URL(track.appleUrl)
  url.hostname = 'embed.music.apple.com'

  const frame = document.createElement('iframe')
  frame.title = track.title + ' · Apple Music 播放器'
  frame.allow = 'autoplay; encrypted-media; fullscreen; clipboard-write'
  frame.src = url.href

  const link = makeElement('a', 'apple-link', '在 Apple Music 打开 ↗')
  link.href = track.appleUrl
  link.target = '_blank'
  link.rel = 'noopener noreferrer'

  const guide = makeElement('p', 'player-guide', '点播放器内的 ▶ 开始试听')
  const links = makeElement('div', 'player-links', '')
  links.append(guide, link)
  panel.replaceChildren(frame, links)
}

function selectTrack(entry) {
  if (openTrack) {
    openTrack.panel.hidden = true
    openTrack.panel.replaceChildren()
    openTrack.button.setAttribute('aria-expanded', 'false')
  }

  if (openTrack === entry) {
    openTrack = undefined
    return
  }

  openTrack = entry
  const { panel, button, track } = entry
  button.setAttribute('aria-expanded', 'true')
  panel.hidden = false

  if (!track.file) {
    openApplePlayer(panel, track)
    return
  }

  const audio = document.createElement('audio')
  audio.controls = true
  audio.src = track.file
  audio.addEventListener('error', () => {
    if (panel.contains(audio)) openApplePlayer(panel, track)
  }, { once: true })
  panel.append(audio)
  audio.play().catch(() => {
    // Keep native controls available if the browser requires a second gesture.
  })
}

const entries = tracks.map((track, index) => {
  const row = document.createElement('li')
  const button = makeElement('button', 'song', '')
  button.type = 'button'
  button.setAttribute('aria-expanded', 'false')
  button.setAttribute('aria-controls', 'player-' + index)

  const playIcon = makeElement('span', 'play-icon', '▶')
  playIcon.setAttribute('aria-hidden', 'true')
  const label = makeElement('span', 'song-label', '')
  label.append(
    makeElement('span', 'song-title', track.title),
    makeElement('span', 'song-artist', track.artist)
  )
  button.append(playIcon, label, makeElement('span', 'song-mood', track.mood))

  const panel = makeElement('div', 'player', '')
  panel.id = 'player-' + index
  panel.hidden = true
  const entry = { track, button, panel }
  button.addEventListener('click', () => selectTrack(entry))
  row.append(button, panel)
  playlist.append(row)
  return entry
})

start.addEventListener('click', () => {
  const entry = entries.find(({ track }) => track.title === '暖暖')
  if (openTrack !== entry) selectTrack(entry)
  entry.button.focus()
})
