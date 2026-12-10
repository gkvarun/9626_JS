/* myscript.js — demo of an external script file.
   The page "Add JavaScript to a page" links this file with
   <script src="myscript.js"></script>.
   The code runs once, when the page reaches the script tag. */

/* Find the element with id="demo". Replace its content with new text. */
document.getElementById('demo').innerHTML =
  'This text came from an external file.';

/* Change one style of the same element: the text colour. */
document.getElementById('demo').style.color = '#c4550a';
