
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
  });

  document.querySelectorAll("#navLinks a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("show");
    });
  });
}

// Copyright year
const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

// YouTube videos
const videos = [
  {
    title: "Short Biology Lesson – Understanding Segmentation",
    description: "Learn about segmentation in this short biology lesson.",
    youtubeId: "P5ovBvV--gs"
  },
  {
    title: "FARUQ WEB CREATIONS – Your Digital Solutions Partner",
    description: "Discover our website creation, app development, AI solutions, graphic design and other digital services.",
    youtubeId: "zEX_a6Jth6g"
  }
];

// Display videos
const videoGrid = document.getElementById("videoGrid");

if (videoGrid) {
  videoGrid.innerHTML = "";

  videos.forEach(function (video) {
    const card = document.createElement("article");
    card.className = "video-card";

    const thumbnail = document.createElement("a");
    thumbnail.className = "video-thumbnail";
    thumbnail.href = "https://www.youtube.com/watch?v=" + video.youtubeId;
    thumbnail.target = "_blank";
    thumbnail.rel = "noopener noreferrer";

    const image = document.createElement("img");
    image.src = "https://img.youtube.com/vi/" + video.youtubeId + "/hqdefault.jpg";
    image.alt = video.title;
    image.loading = "lazy";

    const play = document.createElement("span");
    play.className = "play-button";
    play.textContent = "▶";

    thumbnail.appendChild(image);
    thumbnail.appendChild(play);

    const info = document.createElement("div");
    info.className = "video-info";

    const heading = document.createElement("h3");
    heading.textContent = video.title;

    const description = document.createElement("p");
    description.textContent = video.description;

    const button = document.createElement("a");
    button.className = "watch-video";
    button.href = thumbnail.href;
    button.target = "_blank";
    button.rel = "noopener noreferrer";
    button.textContent = "Watch on YouTube";

    info.appendChild(heading);
    info.appendChild(description);
    info.appendChild(button);

    card.appendChild(thumbnail);
    card.appendChild(info);

    videoGrid.appendChild(card);
  });
}
