

const projectsLagi = [
  {
    title: "Kalkulator Zakat Emas",
    description:
      "kalkulator untuk menghitung zakat emas secara otomatis dgn javascript",
    image: "images.jpg/koding-1.jpeg",
    link: "https://github.com/nanto1205tholib-sketch/tugas-kalkulator-zakat-emas.git",
  },
  {
    title: "Lampu Merah",
    description: "projek simulasi lampu lalu lintas dgn animasi pergantian warna",
    image: "images.jpg/koding-2.jpeg",
    link: "https://github.com/nanto1205tholib-sketch/tugas-lampu-lalu-lintas.git",
  },
  {
    title: "Kalkulator",
    description: "kalkulator angka otomatis untuk menghitung angka dengan javascript",
    image: "images.jpg/koding-3.jpeg",
    link: "https://github.com/nanto1205tholib-sketch/tugas-kalkulator.git",
  },
];

const results = document.getElementById("results");

for (let i = 0; i < projectsLagi.length; i++) {
  let project = projectsLagi[i];

  let portfolio = document.createElement("div");
  portfolio.className = "portfolio";

  let image = document.createElement("img");
  image.src = project.image;

  let title = document.createElement("h2");
  title.textContent = project.title;

  let description = document.createElement("p");
  description.textContent = project.description;

  let link = document.createElement("a");
  link.href = project.link;
  link.textContent = "Lihat Project";

  portfolio.appendChild(image);
  portfolio.appendChild(title);
  portfolio.appendChild(description);
  portfolio.appendChild(link);

  results.appendChild(portfolio);
}
