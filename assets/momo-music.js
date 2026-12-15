/* Momo Music — local audio player.
   Only add files you have verified commercial hosting rights for.
   Track paths must point to audio files on momokidslab.com. */
(() => {
  'use strict';
  const tracks = [
    // Example after uploading a licensed file:
    // { title: "Song Title", src: "/assets/music/song-title.mp3" }
  ];
  const section = document.getElementById('momo-music');
  const player = document.getElementById('momo-music-player');
  if (!section || !player || !tracks.length) return;
  const audio = new Audio();
  audio.preload = 'none';
  const title = player.querySelector('[data-music-title]');
  const play = player.querySelector('[data-music-play]');
  const prev = player.querySelector('[data-music-prev]');
  const next = player.querySelector('[data-music-next]');
  const progress = player.querySelector('[data-music-progress]');
  const volume = player.querySelector('[data-music-volume]');
  let index = 0;
  const update = () => {
    play.textContent = audio.paused ? '▶ Play' : 'Ⅱ Pause';
    play.setAttribute('aria-label', audio.paused ? 'Play song' : 'Pause song');
  };
  const load = (i) => {
    index = (i + tracks.length) % tracks.length;
    audio.src = tracks[index].src;
    title.textContent = tracks[index].title;
    progress.value = 0;
    update();
  };
  load(0);
  player.hidden = false;
  play.addEventListener('click', () => {
    if (audio.paused) audio.play().catch(() => { play.textContent = 'Playback unavailable'; });
    else audio.pause();
  });
  prev.addEventListener('click', () => { load(index - 1); audio.play().catch(() => {}); });
  next.addEventListener('click', () => { load(index + 1); audio.play().catch(() => {}); });
  volume.addEventListener('input', () => { audio.volume = Number(volume.value); });
  progress.addEventListener('input', () => { if (Number.isFinite(audio.duration)) audio.currentTime = audio.duration * Number(progress.value) / 100; });
  audio.addEventListener('timeupdate', () => { if (Number.isFinite(audio.duration) && audio.duration > 0) progress.value = Math.round(audio.currentTime / audio.duration * 100); });
  audio.addEventListener('play', update);
  audio.addEventListener('pause', update);
  audio.addEventListener('ended', () => { load(index + 1); audio.play().catch(() => {}); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) audio.pause(); });
  window.addEventListener('pagehide', () => { audio.pause(); audio.src = ''; });
  window.addEventListener('momo-bedtime-story-play', () => audio.pause());
})();