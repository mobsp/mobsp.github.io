const audio=document.getElementById("audio");
const nowPlaying=document.getElementById("now-playing");
const statusEl=document.getElementById("player-status");
let loadTimer=null;

/*
 * 2026-12-24 round2-batch1：舊版點歌後若音源連不上，play() 會一直
 * 等不到資料、沒有任何提示（也沒有可見播放器）。改為：顯示載入中、
 * 10 秒無資料顯示逾時、error 事件顯示載入失敗，狀態都寫在頁面上。
 * 注意：音檔目前全放在 files.catbox.moe，站內沒有本地備份；
 * 若該站連不上，聲音仍無法恢復，只能讓失敗變成可見。
 */
function setStatus(text){
  if(statusEl) statusEl.textContent=text;
}

export function play(song){
  /* 2026-12-24 round3-batch4：首次點歌才顯示原生播放器（之前無 src 時
     Safari 會直接顯示 Unable to play media.），同時收起待播放提示。 */
  const idle=document.getElementById("player-idle");
  if(idle) idle.style.display="none";
  audio.hidden=false;
  const label=`${song.title} | ${song.artist}`;
  if(nowPlaying) nowPlaying.textContent=`載入中：${label}`;
  setStatus("正在連線音源…");
  clearTimeout(loadTimer);
  loadTimer=setTimeout(()=>{
    if(audio.readyState<3){
      setStatus(`音源連線逾時：${label}（請檢查網路或稍後再試）`);
      if(nowPlaying) nowPlaying.textContent="尚未播放";
    }
  },10000);
  audio.dataset.title=label;
  audio.src=song.url;
  const p=audio.play();
  if(p) p.catch(()=>{
    clearTimeout(loadTimer);
    setStatus(`播放失敗：${label}`);
    if(nowPlaying) nowPlaying.textContent="尚未播放";
  });
}

audio.addEventListener("playing",()=>{
  clearTimeout(loadTimer);
  if(nowPlaying) nowPlaying.textContent=`播放中：${audio.dataset.title||""}`;
  setStatus("");
});

audio.addEventListener("error",()=>{
  clearTimeout(loadTimer);
  setStatus("音樂載入失敗：音源無法連線");
  if(nowPlaying) nowPlaying.textContent="尚未播放";
});
