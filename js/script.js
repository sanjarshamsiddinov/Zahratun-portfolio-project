console.log("Hello world")

const myName = "Bazarov Javoh";
const h1 = document.querySelector(".heading-primary")
console.log(myName)
console.log(h1)


// h1.addEventListener('click', function () {
//   h1.textContent = myName;
//   h1.style.backgroundColor = 'green'
//   h1.style.padding = '5rem'
// });
// Set current year
const yearEL = document.querySelector(".year");
const currentYear = new Date().getFullYear();
yearEL.textContent = currentYear;

///////////////////////////////////////////////////////////
// make mobile navigation
const btnNavEL = document.querySelector('.btn-mobile-nav');
const headerEL = document.querySelector(".header");

btnNavEL.addEventListener('click', function () {
  headerEL.classList.toggle('nav-open')
});
///////////////////////////////////////////////////////////
// smooth scroling animation

const allLinks = document.querySelectorAll("a:link");
allLinks.forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const href = link.getAttribute("href");
    console.log(href);

    // Scroll back to top
    if (href == "#")
      window.scrollTo({
        top: 0,
       behaviour: "smooth",
      });
    if (href !== "#" && href.startsWith("#")) {
      const sectionEL = document.querySelector(href);
      sectionEL.scrollIntoView({ behaviour: "smooth" });
    }

    // Close mobile nav
    if (link.classList.contains("main-nav-link"))
      headerEL.classList.toggle("nav-open");
      
  });
});
///////////////////////////////////////////////////////////
// sticky navigation
const sectionHeroEl = document.querySelector(".section-hero");

const obs = new IntersectionObserver(function (entries) {
  const ent = entries[0];
  console.log(ent)
  if (ent.isIntersection === false)
    document.querySelector('.header').classList.add("sticky")
 }, {
  root: null,
  threshold:0
});
obs.observe(sectionHeroEl);

///////////////////////////////////////////////////////////
// Fixing flexbox gap property missing in some Safari versions
function checkFlexGap() {
  var flex = document.createElement("div");
  flex.style.display = "flex";
  flex.style.flexDirection = "column";
  flex.style.rowGap = "1px";

  flex.appendChild(document.createElement("div"));
  flex.appendChild(document.createElement("div"));

  document.body.appendChild(flex);
  var isSupported = flex.scrollHeight === 1;
  flex.parentNode.removeChild(flex);
  console.log(isSupported);

  if (!isSupported) document.body.classList.add("no-flexbox-gap");

}
checkFlexGap();

// https://unpkg.com/smoothscroll-polyfill@0.4.4/dist/smoothscroll.min.js

/*

*/
