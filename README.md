# Frontend Mentor - News Homepage

This is a solution to the [News Homepage challenge](https://www.frontendmentor.io/challenges/news-homepage-H6SWTa1MFl).
Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Mobile Screenshot](#mobile-screenshot)
  - [Desktop Screenshot](#desktop-screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout depending on their device’s screen size
- Open and close the mobile navigation menu
- See hover and focus states for all interactive elements
- Experience a layout that closely matches the provided design across breakpoints

### Mobile Screenshot

![](/assets/screenshots/mobile-screenshot.png)

### Desktop Screenshot

![](/assets/screenshots/desktop-screenshot.png)

### Links

- Live Site URL: https://your-live-site-url.com
- Solution URL: https://www.frontendmentor.io/profile/yourusername

## My process

### Built with

- Semantic HTML5
- CSS custom properties
- CSS Grid
- Flexbox
- Mobile-first workflow
- Responsive images using `<picture>`
- Vanilla JavaScript (DOM manipulation)

### What I learned

This project helped me improve my understanding of building responsive layouts with mixed content sections using CSS Grid and Flexbox.

One key learning was implementing a mobile navigation menu without relying on libraries. I used JavaScript to toggle classes for both the navigation panel and the overlay, keeping the logic simple and reusable.

```js
function toggleMenu() {
  headerNav.classList.toggle("expanded");
  overlayDiv.classList.toggle("enabled");
}
```

I also became more comfortable managing layout changes across breakpoints, especially transitioning from a stacked mobile layout to a multi-column desktop layout using CSS Grid.

```css
@media (min-width: 65em) {
  .main__wrapper {
    grid-template-columns: 2fr 1fr;
  }

  .extras {
    grid-column: span 2;
  }
}
```

Another takeaway was improving accessibility and UX by ensuring:

- Navigation overlays close when clicking outside the menu
- Hover and focus states are clearly visible
- Content hierarchy remains clear across screen sizes

## Author

GitHub – https://github.com/Lewis-mbui
