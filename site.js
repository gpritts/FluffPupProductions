const categories = {
  games: "More games are on the way.",
  videos: "Short clips and longer videos will appear here.",
  projects: "More family projects will appear here."
};

function addProject(grid, project) {
  const card = document.createElement("article");
  const title = document.createElement("h3");
  title.textContent = project.title;
  card.append(title);

  if (project.description) {
    const description = document.createElement("p");
    description.textContent = project.description;
    card.append(description);
  }

  if (project.path) {
    const link = document.createElement("a");
    link.href = project.path;
    link.textContent = project.category === "games" ? "Play " + project.title : "Open " + project.title;
    card.append(link);
  }

  if (/^[A-Za-z0-9_-]{11}$/.test(project.youtubeId ?? "")) {
    const play = document.createElement("button");
    play.textContent = "Load YouTube video";
    play.addEventListener("click", () => {
      const frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + project.youtubeId;
      frame.title = project.title;
      frame.className = project.vertical ? "vertical" : "";
      frame.allowFullscreen = true;
      play.replaceWith(frame);
      frame.focus();
    });
    card.append(play);
  }
  grid.append(card);
}

for (const [category, emptyMessage] of Object.entries(categories)) {
  const grid = document.querySelector("#" + category + " .grid");
  const entries = projects.filter(project => project.category === category);
  if (entries.length) {
    entries.forEach(project => addProject(grid, project));
  } else {
    const message = document.createElement("p");
    message.textContent = emptyMessage;
    grid.append(message);
  }
}
