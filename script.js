// Small helper: make an element with a class and some text.
function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

// The widescreen "frame", with your argument as the subtitle.
function makeFrame(review) {
  const frame = make("div", "frame");
  frame.style.backgroundColor = review.color;
  frame.append(make("p", "subtitle", review.line));
  return frame;
}

// 4 becomes ★★★★ and 3.5 becomes ★★★½
function makeStars(rating) {
  const half = rating % 1 === 0 ? "" : "½";
  const stars = make("p", "stars", "★".repeat(Math.floor(rating)) + half);
  stars.setAttribute("role", "img");
  stars.setAttribute("aria-label", `${rating} out of 5 stars`);
  return stars;
}

function makeDetails(review) {
  return make("p", "details", `Directed by ${review.director}, ${review.year}`);
}

function makeByline(review) {
  return make("p", "details", `Reviewed by Saksham, ${review.date}`);
}

function makeLink(review, className) {
  const link = make("a", className);
  link.href = `review.html?film=${review.slug}`;
  return link;
}

// Home page: the newest review gets the big spot.
function showLead(container) {
  const review = reviews[0];
  if (!review) return;

  const text = make("div", "lead-text");
  text.append(
    make("h2", "", review.title),
    makeStars(review.rating),
    makeDetails(review),
    makeByline(review),
    make("p", "read-more", "Read the review")
  );

  const link = makeLink(review, "lead");
  link.append(makeFrame(review), text);
  container.append(link);
}

// Home page: slice(1) means "everything after the first one".
function showList(container) {
  const others = reviews.slice(1);
  if (others.length === 0) {
    container.parentElement.hidden = true;
    return;
  }

  for (const review of others) {
    const link = makeLink(review, "review-card");
    link.append(
      makeFrame(review),
      make("h3", "", review.title),
      makeStars(review.rating),
      makeDetails(review)
    );
    container.append(link);
  }
}

// Review page: read ?film=... from the address and find the matching review.
function showReview(top, page) {
  const slug = new URLSearchParams(window.location.search).get("film");
  const review = reviews.find((item) => item.slug === slug);

  if (!review) {
    const back = make("a", "", "See all reviews");
    back.href = "index.html";
    page.append(make("h1", "page-title", "That review isn't here."), back);
    return;
  }

  document.title = `${review.title} review | Saksham Reviews`;
  top.append(makeFrame(review));

  const body = make("div", "review-body");
  for (const paragraph of review.body) {
    body.append(make("p", "", paragraph));
  }

  page.append(
    make("h1", "page-title", review.title),
    makeDetails(review),
    makeByline(review),
    body
  );

  const verdict = make("section", "verdict");
  verdict.append(make("h2", "", "Verdict"), makeStars(review.rating));
  if (review.verdict) verdict.append(make("p", "", review.verdict));
  page.append(verdict);
}

// Every page loads this file, so check which containers exist.
const lead = document.getElementById("lead-review");
const list = document.getElementById("review-list");
const page = document.getElementById("review-page");
if (lead) showLead(lead);
if (list) showList(list);
if (page) showReview(document.getElementById("review-top"), page);
