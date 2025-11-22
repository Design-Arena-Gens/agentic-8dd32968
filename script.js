(function () {
  const player = document.getElementById("yt-player");
  const chips = document.querySelectorAll(".chip");
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const buildSrc = (query) =>
    `https://www.youtube.com/embed?rel=0&autoplay=1&listType=search&list=${encodeURIComponent(query)}`;

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const query = chip.getAttribute("data-query");
      if (!query || !player) return;
      // Update title for accessibility and context
      player.title = `YouTube Playlist: ${query}`;
      player.src = buildSrc(query);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
})();
