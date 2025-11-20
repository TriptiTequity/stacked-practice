// scripts/howItWorks.js

const data = [
  {
    id: 1,
    image: "/howItWorks1.png",
    title: "1. Test",
    para: "Biomarkers tested at DHA-licensed labs or from the comfort of home",
  },
  {
    id: 2,
    image: "/howItWorks2.png",
    title: "2. Understand",
    para: "Your results, decoded into a clear dashboard with simple benchmarks",
  },
  {
    id: 3,
    image: "/howItWorks3.jpg",
    title: "3. Stack",
    para: "Personalized protocols for fitness, supplements, nutrition, & recovery",
  },
];

const container = document.getElementById("cards");

data.forEach((item) => {
  const card = document.createElement("div");
  card.className =
    "h-auto px-[1.25rem] py-[2rem] flex flex-col gap-5 ";

  card.innerHTML = `
    <div class="w-full">
      <img src="${item.image}" alt="${item.title}" class="mx-auto w-full h-full max-h-[26rem] object-cover rounded-xl" />
    </div>

    <div class="flex flex-col  text-start ">
      <h3 class="text-[1.5rem] text-[#3e4044] mt-[1.25rem] mb-[0.625rem] font-semibold">${item.title}</h3>
      <p class="text-[#3e4044] text-[1.125rem] font-normal">${item.para}</p>
    </div>
  `;

  container.appendChild(card);
});
