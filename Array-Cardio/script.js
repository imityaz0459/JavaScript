const inventors = [
  { first: "Albert", last: "Einstein", year: 1879, passed: 1955 },
  { first: "Isaac", last: "Newton", year: 1643, passed: 1727 },
  { first: "Galileo", last: "Galilei", year: 1564, passed: 1642 },
  { first: "Marie", last: "Curie", year: 1867, passed: 1934 },
  { first: "Johannes", last: "Kepler", year: 1571, passed: 1630 },
  { first: "Nicolaus", last: "Copernicus", year: 1473, passed: 1543 },
  { first: "Max", last: "Planck", year: 1858, passed: 1947 },
  { first: "Katherine", last: "Blodgett", year: 1898, passed: 1979 },
  { first: "Ada", last: "Lovelace", year: 1815, passed: 1852 },
  { first: "Sarah E.", last: "Goode", year: 1855, passed: 1905 },
  { first: "Lise", last: "Meitner", year: 1878, passed: 1968 },
  { first: "Hanna", last: "Hammarström", year: 1829, passed: 1909 }
];

const searchInput = document.getElementById("search");
const fromInput = document.getElementById("from");
const toInput = document.getElementById("to");
const sortButtons = document.querySelectorAll(".sort-btn");
const list = document.getElementById("list");
const count = document.getElementById("count");
const total = document.getElementById("total");

let sortMode = "none";

function render() {
  const text = searchInput.value.toLowerCase();
  const from = fromInput.value === "" ? -Infinity : Number(fromInput.value);
  const to = toInput.value === "" ? Infinity : Number(toInput.value);

  // filter: name match AND birth year inside the range
  let result = inventors.filter((inventor) => {
    const fullName = `${inventor.first} ${inventor.last}`.toLowerCase();
    return fullName.includes(text) && inventor.year >= from && inventor.year <= to;
  });

  // sort (filter gave us a new array, so the original stays untouched)
  if (sortMode === "born") {
    result.sort((a, b) => a.year - b.year);
  } else if (sortMode === "lived") {
    result.sort((a, b) => (b.passed - b.year) - (a.passed - a.year));
  }

  // reduce: total years lived by the people shown
  const totalYears = result.reduce((sum, inventor) => {
    return sum + (inventor.passed - inventor.year);
  }, 0);

  // show on the page
  if (result.length === 0) {
    list.innerHTML = `<li class="empty">No inventors found</li>`;
  } else {
    list.innerHTML = result
      .map((i) => `
        <li>
          <span>${i.first} ${i.last}</span>
          <span class="years">${i.year} – ${i.passed} (${i.passed - i.year} yrs)</span>
        </li>`)
      .join("");
  }

  count.innerText = `Showing ${result.length} of ${inventors.length}`;
  total.innerText = `Total years lived: ${totalYears}`;
}

// typing in any input re-renders
searchInput.addEventListener("input", render);
fromInput.addEventListener("input", render);
toInput.addEventListener("input", render);

// clicking a sort button changes the mode and re-renders
sortButtons.forEach((button) => {
  button.addEventListener("click", () => {
    sortMode = button.dataset.sort;

    sortButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");

    render();
  });
});

render(); // show the list when the page first loads