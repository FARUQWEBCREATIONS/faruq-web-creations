
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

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

// Update copyright year
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// VIDEO GALLERY
// Add your YouTube videos inside this list.

const videos = [
  {
    title: "Welcome to Faruq Web Creations",
    description: "Discover our creative digital solutions.",
    youtubeId: "YOUR_VIDEO_ID"
  },
  {
    title: "Our Creative Projects",
    description: "Explore our digital work.",
    youtubeId: "YOUR_VIDEO_ID"
  },
  {
    title: "Digital Solutions and Services",
    description: "See what we can create for you.",
    youtubeId: "YOUR_VIDEO_ID"
  }
];

const videoGrid = document.getElementById("videoGrid");

if (videoGrid) {
  videoGrid.innerHTML = "";

  videos.forEach(function (video) {
    if (!video.youtubeId || video.youtubeId === "YOUR_VIDEO_ID") {
      return;
    }

    const card = document.createElement("article");
    card.className = "video-card";

    const thumbnail = document.createElement("a");
    thumbnail.className = "video-thumbnail";
    thumbnail.href = "https://www.youtube.com/watch?v=" +
      encodeURIComponent(video.youtubeId);
    thumbnail.target = "_blank";
    thumbnail.rel = "noopener noreferrer";
    thumbnail.setAttribute("aria-label", "Watch " + video.title + " on YouTube");

    const image = document.createElement("img");
    image.src = "https://img.youtube.com/vi/" +
      encodeURIComponent(video.youtubeId) + "/hqdefault.jpg";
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

  if (!videoGrid.children.length) {
    videoGrid.innerHTML =
      '<p class="video-empty">Our videos will appear here soon.</p>';
  }
}
