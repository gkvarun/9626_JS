/* =========================================================
   Code9626 — content and behaviour
   Content follows Cambridge International AS & A Level
   Information Technology 9626, section 21.1 (2025–2027).

   This file does three jobs:
   1. It stores the tutorial text and the code examples.
   2. It draws each page, the side menu and the page buttons.
   3. It runs the "Try it Yourself" editor and the small
      Material Design 2 controls.
   ========================================================= */

/* ---------- Code samples ----------
   Each entry below is one example shown on a page.
   The key (for example "first") is used by a div in the page
   body: <div class="codeblock" data-code="first"></div>.
   The value is the code the learner sees and runs.
   ---------------------------------------------------------- */
const CODES = {
  first: `<!DOCTYPE html>
<html>
<body>
  <!-- 1. The HTML: a heading with an id, and a button. -->
  <h2 id="demo">Click the button</h2>

  <!-- 2. onclick names the function to run on a click. -->
  <button onclick="greet()">Click me</button>

  <!-- 3. The script: it runs when the button is pressed. -->
  <script>
    // This function finds the heading and changes its text.
    function greet() {
      document.getElementById('demo').innerHTML = 'Hello from JavaScript!';
    }
  </script>
</body>
</html>`,

  internal: `<!DOCTYPE html>
<html>
<body>
  <!-- 1. The page: a heading and a button. -->
  <h2 id="demo">Click the button</h2>
  <button onclick="greet()">Click me</button>

  <!-- 2. The script block is in the same file, at the end of the body. -->
  <script>
    // Find the heading by its id and change the text.
    function greet() {
      document.getElementById('demo').innerHTML = 'Hello from a script block!';
    }
  </script>
</body>
</html>`,

  externalHtml: `<!DOCTYPE html>
<html>
<head>
  <title>External script</title>
</head>
<body>
  <!-- The heading has an id, so the script can find it. -->
  <h2 id="demo">Waiting for the script…</h2>

  <!-- src names the separate .js file. No code goes inside this tag. -->
  <script src="myscript.js"></script>
</body>
</html>`,

  externalJs: `/* myscript.js: this code is in its own file. */

// Find the element with id="demo" and put text inside it.
document.getElementById('demo').innerHTML =
  'This text came from an external file.';`,

  inline: `<!DOCTYPE html>
<html>
<body>
  <!-- The paragraph that the button will change. -->
  <p id="msg">No message yet.</p>

  <!-- The onclick attribute holds one short statement, not a function. -->
  <button onclick="document.getElementById('msg').innerHTML = 'Saved'">
    Save
  </button>
</body>
</html>`,

  text: `<!DOCTYPE html>
<html>
<body>
  <!-- Two places for the results. Each one has an id. -->
  <h2 id="title">Order summary</h2>
  <p id="lines">No order yet.</p>

  <button onclick="showTotal()">Calculate total</button>

  <script>
    function showTotal() {
      // 1. The data: a price and a quantity.
      var price = 12.5;
      var quantity = 4;

      // 2. A calculation with the data.
      var total = price * quantity;

      // 3. Write the results into the page.
      document.getElementById('title').innerHTML =
        'Total: $' + total.toFixed(2);

      document.getElementById('lines').innerHTML =
        quantity + ' items at $' + price + ' each.';
    }
  </script>
</body>
</html>`,

  strings: `<!DOCTYPE html>
<html>
<body>
  <!-- The result goes into this empty paragraph. -->
  <p id="out"></p>

  <script>
    // 1. A string with extra spaces at both ends.
    var name = '  Ada Lovelace  ';

    // 2. Methods make a new string from it.
    var clean = name.trim();
    var first = clean.slice(0, 3);

    // 3. Write each result on its own line. <br> starts a new line.
    document.getElementById('out').innerHTML =
      'Name: ' + clean + '<br>' +
      'Upper case: ' + clean.toUpperCase() + '<br>' +
      'First three letters: ' + first + '<br>' +
      'Length: ' + clean.length;
  </script>
</body>
</html>`,

  images: `<!DOCTYPE html>
<html>
<body>
  <!-- The image has an id, so the code can change it. -->
  <img id="pic" src="assets/shape-a.svg" alt="Shape A" width="160">

  <p><button onclick="nextImage()">Next image</button></p>

  <script>
    // This variable remembers which image is on screen.
    var showingA = true;

    function nextImage() {
      var img = document.getElementById('pic');

      if (showingA) {
        // Show image B, with a border and a new width.
        img.src = 'assets/shape-b.svg';
        img.alt = 'Shape B';
        img.width = 220;
        img.style.border = '6px solid #c4550a';
        showingA = false;
      } else {
        // Go back to image A, and remove the border.
        img.src = 'assets/shape-a.svg';
        img.alt = 'Shape A';
        img.width = 160;
        img.style.border = '0';
        showingA = true;
      }
    }
  </script>
</body>
</html>`,

  styles: `<!DOCTYPE html>
<html>
<body>
  <!-- The paragraph that the buttons will change. -->
  <p id="text">Change my style</p>

  <button onclick="makeBig()">Bigger and green</button>
  <button onclick="resetStyle()">Reset</button>

  <script>
    function makeBig() {
      // 1. Find the element.
      var el = document.getElementById('text');

      // 2. Set each style. Values that are not numbers need quotes.
      el.style.color = '#c4550a';
      el.style.fontSize = '32px';
      el.style.fontWeight = 'bold';
      el.style.backgroundColor = '#fff2e6';
      el.style.padding = '10px';
    }

    // 3. Clear every style that was set above.
    function resetStyle() {
      document.getElementById('text').style.cssText = '';
    }
  </script>
</body>
</html>`,

  showhide: `<!DOCTYPE html>
<html>
<body>
  <!-- The paragraph that is shown and hidden. -->
  <p id="secret">This paragraph appears and disappears.</p>

  <p>
    <button onclick="hideDisplay()">display: none</button>
    <button onclick="showDisplay()">display: block</button>
    <button onclick="hideVisibility()">visibility: hidden</button>
    <button onclick="showVisibility()">visibility: visible</button>
  </p>

  <script>
    // display = 'none' hides the element and removes its space.
    function hideDisplay() {
      document.getElementById('secret').style.display = 'none';
    }
    function showDisplay() {
      document.getElementById('secret').style.display = 'block';
    }
    // visibility = 'hidden' hides the element but keeps its space.
    function hideVisibility() {
      document.getElementById('secret').style.visibility = 'hidden';
    }
    function showVisibility() {
      document.getElementById('secret').style.visibility = 'visible';
    }
  </script>
</body>
</html>`,

  output: `<!DOCTYPE html>
<html>
<body>
  <!-- 1. A target element for innerHTML. -->
  <p id="one">innerHTML goes here</p>

  <script>
    // 2. Write inside an element.
    document.getElementById('one').innerHTML = '<b>Written with innerHTML</b>';

    // 3. Write into the page while it loads.
    document.write('Written with document.write()<br>');

    // 4. Write to the browser console, for debugging.
    console.log('Written with console.log() - see the browser console');

    // 5. Show a pop-up box.
    window.alert('Written with window.alert()');
  </script>
</body>
</html>`,

  events: `<!DOCTYPE html>
<html>
<!-- onload runs when the page has finished loading. -->
<body onload="welcome()">

  <h3 id="msg">Events demo</h3>

  <!-- onchange runs when the field changes and then loses focus. -->
  <p><input type="text" id="name" placeholder="Type a name, then click away"
            onchange="changed()"></p>

  <!-- onclick runs when the button is clicked. -->
  <p><button onclick="clicked()">onclick</button></p>

  <!-- onmouseover runs on entry; onmouseout runs on exit. -->
  <div id="box" onmouseover="over()" onmouseout="out()"
       style="width:180px;padding:20px;background:#e7e9eb;text-align:center">
    Hover me
  </div>

  <!-- onkeydown runs on each key press. event holds the key details. -->
  <p><input type="text" placeholder="Press a key" onkeydown="typed(event)"></p>

  <p id="out">No event yet.</p>

  <script>
    function welcome() {
      document.getElementById('msg').innerHTML = 'The page has loaded';
    }
    function changed() {
      document.getElementById('out').innerHTML = 'onchange: value changed';
    }
    function clicked() {
      document.getElementById('out').innerHTML = 'onclick: button clicked';
    }
    function over() {
      document.getElementById('box').style.background = '#c4550a';
      document.getElementById('box').style.color = '#fff';
    }
    function out() {
      document.getElementById('box').style.background = '#e7e9eb';
      document.getElementById('box').style.color = '#000';
    }
    function typed(e) {
      document.getElementById('out').innerHTML = 'onkeydown: key code ' + e.keyCode;
    }
  </script>
</body>
</html>`,

  dialogs: `<!DOCTYPE html>
<html>
<body>
  <!-- The answer from each box goes here. -->
  <p id="out">No answer yet.</p>

  <button onclick="askName()">prompt()</button>
  <button onclick="askDelete()">confirm()</button>

  <script>
    // prompt() asks for typed text. It returns null on Cancel.
    function askName() {
      var name = prompt('What is your name?', '');

      if (name !== null && name !== '') {
        document.getElementById('out').innerHTML = 'Hello, ' + name + '!';
      } else {
        document.getElementById('out').innerHTML = 'You cancelled the prompt.';
      }
    }

    // confirm() asks a yes/no question. It returns true or false.
    function askDelete() {
      var sure = confirm('Delete this record?');
      document.getElementById('out').innerHTML =
        sure ? 'Record deleted.' : 'Nothing was deleted.';
    }
  </script>
</body>
</html>`,

  variables: `<!DOCTYPE html>
<html>
<body>
  <p id="out"></p>

  <script>
    // 1. Three variables, each with a value.
    var firstName = 'Ada';
    var lastName = 'Lovelace';
    var year = 12;

    // 2. Join the two names with a space between them.
    var fullName = firstName + ' ' + lastName;

    // 3. Write the result into the page.
    document.getElementById('out').innerHTML =
      fullName + ' is in year ' + year;
  </script>
</body>
</html>`,

  multiply: `<!DOCTYPE html>
<html>
<body>
  <p id="out"></p>

  <script>
    // 1. A function with two parameters. return sends the answer back.
    function multiply(a, b) {
      return a * b;
    }

    // 2. Call it with 6 and 7, and store the answer.
    var result = multiply(6, 7);

    document.getElementById('out').innerHTML =
      '6 x 7 = ' + result;
  </script>
</body>
</html>`,

  syntax: `<!DOCTYPE html>
<html>
<body>
  <p id="out"></p>

  <script>
    // 1. Values: literals and variables
    var itemName = 'Keyboard';
    var price = 25;
    var inStock = true;

    // 2. Operators and an expression
    var total = price * 2 + 5;

    // 3. Keywords: if, else
    if (inStock) {
      document.getElementById('out').innerHTML =
        itemName + ' total: ' + total;
    } else {
      document.getElementById('out').innerHTML = 'Out of stock';
    }
  </script>
</body>
</html>`,

  datatypes: `<!DOCTYPE html>
<html>
<body>
  <p id="out"></p>

  <script>
    // 1. One value of each data type
    var count = 42;                            // number
    var label = 'Cambridge 9626';              // string
    var passed = false;                        // Boolean
    var marks = [55, 62, 71];                  // array
    var student = { name: 'Ada', year: 12 };   // object

    // 2. typeof shows the type. Each line adds one result.
    var text = '';
    text += 'typeof count: ' + typeof count + '<br>';
    text += 'typeof label: ' + typeof label + '<br>';
    text += 'typeof passed: ' + typeof passed + '<br>';
    text += 'marks[1]: ' + marks[1] + '<br>';
    text += 'student.name: ' + student.name + '<br>';
    text += 'String(42) + 1: ' + (String(42) + 1) + '<br>';
    text += 'Number("42") + 1: ' + (Number('42') + 1) + '<br>';
    text += 'parseInt("12px"): ' + parseInt('12px');

    // 3. Write all the lines into the page at once.
    document.getElementById('out').innerHTML = text;
  </script>
</body>
</html>`,

  arithmetic: `<!DOCTYPE html>
<html>
<body>
  <!-- The result goes into this paragraph. -->
  <p id="out"></p>

  <script>
    // 1. Two numbers to work with.
    var a = 17;
    var b = 5;

    // 2. % gives the remainder of a division. 17 % 5 is 2.
    var remainder = a % b;

    // 3. ++ adds 1 to a variable.
    var count = 1;
    count++;

    // 4. Every line makes one calculation. Brackets keep the order clear.
    document.getElementById('out').innerHTML =
      'a + b = ' + (a + b) + '<br>' +
      'a - b = ' + (a - b) + '<br>' +
      'a * b = ' + (a * b) + '<br>' +
      'a / b = ' + (a / b) + '<br>' +
      'a % b = ' + remainder + '<br>' +
      'count after ++ = ' + count;
  </script>
</body>
</html>`,

  booleans: `<!DOCTYPE html>
<html>
<body>
  <p id="out"></p>

  <script>
    // 1. A Boolean is true or false. Nothing else.
    var hasCard = true;
    var hasCash = false;

    // 2. A comparison also makes a Boolean.
    var isAdult = 17 >= 18;

    // 3. || is true when one side is true. ! reverses the value.
    var canPay = hasCard || hasCash;
    var cannotPay = !canPay;

    // 4. Show each Boolean in the page.
    document.getElementById('out').innerHTML =
      'hasCard: ' + hasCard + '<br>' +
      'isAdult: ' + isAdult + '<br>' +
      'canPay (OR): ' + canPay + '<br>' +
      'cannotPay (NOT): ' + cannotPay;
  </script>
</body>
</html>`,

  operators: `<!DOCTYPE html>
<html>
<body>
  <p id="out"></p>

  <script>
    // Two values to test.
    var age = 17;
    var hasCard = true;

    // Each line tests one operator and adds the true/false answer.
    var text = '';
    text += 'age > 16: ' + (age > 16) + '<br>';
    text += 'age === 17: ' + (age === 17) + '<br>';
    text += 'age == "17": ' + (age == '17') + '<br>';
    text += 'age !== 17: ' + (age !== 17) + '<br>';
    text += 'age > 16 && hasCard: ' + (age > 16 && hasCard) + '<br>';
    text += 'age < 10 || hasCard: ' + (age < 10 || hasCard) + '<br>';
    text += '!hasCard: ' + (!hasCard) + '<br>';

    // The ternary operator chooses one of two values in one line.
    text += 'ternary: ' + (age >= 18 ? 'adult' : 'minor');

    document.getElementById('out').innerHTML = text;
  </script>
</body>
</html>`,

  conditions: `<!DOCTYPE html>
<html>
<body>
  <p>
    <input type="number" id="mark" value="72" onchange="grade()">
    <button onclick="grade()">Check grade</button>
  </p>
  <p id="out"></p>

  <script>
    function grade() {
      // 1. Read the mark. Number() turns the text into a number.
      var mark = Number(document.getElementById('mark').value);
      var result;

      // 2. Test from the highest mark down. The first true test wins.

      if (mark >= 80) {
        result = 'A';
      } else if (mark >= 70) {
        result = 'B';
      } else if (mark >= 60) {
        result = 'C';
      } else {
        result = 'Not graded';
      }

      // 3. Show the grade.
      document.getElementById('out').innerHTML = 'Grade: ' + result;
    }
  </script>
</body>
</html>`,

  switch: `<!DOCTYPE html>
<html>
<body>
  <p id="out"></p>

  <script>
    // The value to test.
    var day = 'Mon';

    // Each case compares day with one fixed text. break stops the test.
    switch (day) {
      case 'Mon':
        document.getElementById('out').innerHTML = 'Start of the week';
        break;
      case 'Fri':
        document.getElementById('out').innerHTML = 'Nearly the weekend';
        break;
      // default runs when no case matches.
      default:
        document.getElementById('out').innerHTML = 'An ordinary day';
    }
  </script>
</body>
</html>`,

  loops: `<!DOCTYPE html>
<html>
<body>
  <p id="out"></p>

  <script>
    // Each loop below adds one line to this text.
    var text = '';

    // for: start, test, then change. This one runs 3 times.
    for (var i = 1; i <= 3; i++) {
      text += 'for: ' + i + '<br>';
    }

    // while: test first, then run. It may never run.
    var n = 1;
    while (n <= 2) {
      text += 'while: ' + n + '<br>';
      n++;
    }

    // do/while: run first, then test. The body runs at least once.
    var k = 5;
    do {
      text += 'do/while runs once: ' + k + '<br>';
      k++;
    } while (k < 5);

    // for/in: visits every index of an array.
    var colours = ['red', 'green'];
    for (var index in colours) {
      text += 'for/in: ' + colours[index] + '<br>';
    }

    // break: leave the loop early.
    for (var j = 1; j <= 10; j++) {
      if (j === 3) { break; }
      text += 'break test: ' + j + '<br>';
    }

    document.getElementById('out').innerHTML = text;
  </script>
</body>
</html>`,

  functions: `<!DOCTYPE html>
<html>
<body>
  <p id="out">Nothing called yet.</p>

  <button onclick="sayHi('Ada')">Call from an event</button>
  <button onclick="runBoth()">Invoke from code</button>

  <script>
    // 1. runs when an event occurs
    function sayHi(name) {
      document.getElementById('out').innerHTML = 'Hello, ' + name;
    }

    // 2. invoked from other code
    function runBoth() {
      sayHi('Grace');
    }

    // 3. self-invoked: runs once, automatically
    (function () {
      console.log('The self-invoked function ran');
    })();
  </script>
</body>
</html>`,

  comments: `<!DOCTYPE html>
<html>
<body>
  <p id="out"></p>

  <script>
    // single-line comment: work out the total
    var total = 10 + 5;

    /* multi-line comment
       used for longer explanations
       or to disable a block of code */
    var discount = 2;

    document.getElementById('out').innerHTML =
      'Total: ' + (total - discount);
  </script>
</body>
</html>`,

  timing: `<!DOCTYPE html>
<html>
<body>
  <p id="once">setTimeout: waiting…</p>
  <p id="clock">setInterval: 0 seconds</p>

  <button onclick="startClock()">Start clock</button>
  <button onclick="stopClock()">Stop clock</button>

  <script>
    // setTimeout: run once, after 3000 ms (3 seconds).
    setTimeout(function () {
      document.getElementById('once').innerHTML =
        'setTimeout ran after 3 seconds';
    }, 3000);

    var seconds = 0;
    var timer = null;   // keeps the interval id, so we can stop it

    // setInterval: run again and again, every 1000 ms (1 second).
    function startClock() {
      if (timer !== null) { return; }

      timer = setInterval(function () {
        seconds++;
        document.getElementById('clock').innerHTML =
          'setInterval: ' + seconds + ' seconds';
      }, 1000);
    }

    // clearInterval stops the timer that startClock began.
    function stopClock() {
      clearInterval(timer);
      timer = null;
    }
  </script>
</body>
</html>`
};

/* ---------- Pages ----------
   One object for each page of the site, in menu order.
   id    : the address part after # (for example #loops).
   group : the heading this page sits under in the side menu.
   title : the menu label and the browser tab name.
   body  : the HTML of the page. Code blocks use data-code.
   ---------------------------------------------------------- */
const PAGES = [
  {
    id: 'intro',
    group: 'Getting started',
    title: 'Introduction',
    body: `
      <h1>JavaScript for the Web</h1>
      <p class="lede">Learn the JavaScript you need for Cambridge International AS &amp; A Level Information Technology 9626, section 21.1 — Programming for the web.</p>

      <p>JavaScript makes a web page <em>do</em> something. It can change text, change an image, change a style, hide an element, read a click, and show a message. HTML gives a page its structure. CSS gives it its look. JavaScript gives it behaviour.</p>

      <h2>What this site covers</h2>
      <p>Every topic below comes from the 9626 syllabus for examinations in 2025, 2026 and 2027. Each page has short notes and a code example you can edit and run.</p>

      <div class="chips">
        <a class="chip" href="#content">Change page content</a>
        <a class="chip" href="#styles">Change styles</a>
        <a class="chip" href="#events">HTML events</a>
        <a class="chip" href="#syntax">Syntax</a>
        <a class="chip" href="#loops">Loops</a>
        <a class="chip" href="#functions">Functions</a>
        <a class="chip" href="#timing">Timing events</a>
      </div>

      <div class="callout">
        <p><strong>Syllabus link:</strong> the syllabus assumes you already have a working knowledge of HTML and CSS before you start this section — for example from Cambridge IGCSE Information and Communication Technology (0417/0983).</p>
      </div>

      <h2>Your first JavaScript program</h2>
      <p>A <code>&lt;script&gt;</code> element holds JavaScript. Here the script defines a function, and a button calls it with <code>onclick</code>. The function finds the heading by its <code>id</code> and replaces its content.</p>

      <div class="codeblock" data-code="first"></div>

      <p>Press <b>Try it Yourself</b>, change the greeting text, then press <b>Run</b>.</p>

      <div class="callout warn">
        <p><strong>Exam tip:</strong> in the examination you write code by hand, with no editor and no error messages. Practise writing short scripts on paper and check them by reading each line.</p>
      </div>

      <h2>How to use this site</h2>
      <ul>
        <li>Use the menu on the left to move through the topics in syllabus order.</li>
        <li>Read the example, then predict what it will do before you run it.</li>
        <li>Use <b>Previous</b> and <b>Next</b> at the bottom of each page to follow the course.</li>
        <li>Go to <a href="#reference">Reference</a> for quick tables, and to <a href="#syllabus-map">Syllabus map</a> to check each syllabus point.</li>
      </ul>
    `
  },

  {
    id: 'where',
    group: 'Getting started',
    title: 'Add JavaScript to a page',
    body: `
      <h1>Add JavaScript to a Page</h1>
      <p class="lede">JavaScript can sit inside the HTML file, in its own file, or in a single attribute.</p>

      <p>The syllabus asks you to insert JavaScript in HTML and to create and use external scripts. There are three ways to do it.</p>

      <h2>1. An internal script block</h2>
      <p>Put the code between <code>&lt;script&gt;</code> and <code>&lt;/script&gt;</code> tags. Most scripts go at the end of the <code>&lt;body&gt;</code>, so the elements above already exist when the code runs.</p>

      <div class="codeblock" data-code="internal"></div>

      <h2>2. An external script file</h2>
      <p>Save the JavaScript in its own file with a <code>.js</code> extension. Link it with the <code>src</code> attribute. An element with <code>src</code> must not also contain code.</p>

      <div class="codeblock" data-code="externalHtml"></div>
      <div class="codeblock" data-code="externalJs" data-static="true" data-label="myscript.js — a separate file"></div>

      <p>An external file is loaded once and can be reused by many pages, so it is easier to maintain. Save both files in the same folder, or the link will not find the script. Keep the link in the <code>&lt;head&gt;</code> with <code>defer</code> if the script must wait for the page.</p>

      <h2>3. An inline event handler</h2>
      <p>A short statement can go straight into an HTML attribute. This is quick, but it mixes structure and behaviour.</p>

      <div class="codeblock" data-code="inline"></div>

      <h2>Compare the three ways</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Where the code lives</th><th>Best for</th></tr>
        </thead>
        <tbody>
          <tr><td>Internal</td><td>Inside the HTML file</td><td>One page with a small script</td></tr>
          <tr><td>External</td><td>In a separate <code>.js</code> file</td><td>Scripts used by several pages</td></tr>
          <tr><td>Inline</td><td>In an attribute such as <code>onclick</code></td><td>One short statement</td></tr>
        </tbody>
      </table>

      <div class="callout">
        <p><strong>Remember:</strong> JavaScript is case-sensitive. <code>getElementById</code> works; <code>getElementByID</code> does not.</p>
      </div>
    `
  },

  {
    id: 'content',
    group: 'Change the page',
    title: 'Change HTML content',
    body: `
      <h1>Change HTML Content</h1>
      <p class="lede">Use JavaScript to replace text, do a calculation, or work with strings.</p>

      <p>The usual pattern is: find the element with <code>document.getElementById(id)</code>, then set its <code>innerHTML</code>. The new content can be plain text or HTML markup.</p>

      <h2>Change text and numbers</h2>
      <p>This example calculates a total and writes two results into the page. Numbers are joined to text with the <code>+</code> operator.</p>

      <div class="codeblock" data-code="text"></div>

      <p>Note the order: <code>'Total: $' + total.toFixed(2)</code> turns a number into text with two decimal places. If you add a number to a string first, JavaScript joins them; it does not add them.</p>

      <h2>Calculations</h2>
      <p>The arithmetic operators are <code>+</code> add, <code>-</code> subtract, <code>*</code> multiply, <code>/</code> divide, <code>%</code> remainder, and <code>**</code> power.</p>

      <table>
        <thead><tr><th>Statement</th><th>Result</th></tr></thead>
        <tbody>
          <tr><td><code>10 + 3</code></td><td>13</td></tr>
          <tr><td><code>10 % 3</code></td><td>1</td></tr>
          <tr><td><code>2 ** 4</code></td><td>16</td></tr>
          <tr><td><code>'10' + 3</code></td><td>'103' (text)</td></tr>
          <tr><td><code>10 + '3'</code></td><td>'103' (text)</td></tr>
        </tbody>
      </table>

      <h2>String manipulation</h2>
      <p>A string is text inside quotes. It has properties and methods: <code>length</code>, <code>toUpperCase()</code>, <code>toLowerCase()</code>, <code>trim()</code>, <code>slice()</code>, <code>replace()</code>, and <code>indexOf()</code>.</p>

      <div class="codeblock" data-code="strings"></div>

      <div class="callout warn">
        <p><strong>Careful:</strong> <code>length</code> is a property, so write it without brackets. The methods need brackets: <code>toUpperCase()</code>.</p>
      </div>
    `
  },

  {
    id: 'images',
    group: 'Change the page',
    title: 'Change images',
    body: `
      <h1>Change Images and Image Properties</h1>
      <p class="lede">A click can swap the image, or change its size, border and alternative text.</p>

      <p>An image element is an object. You can change its properties after the page has loaded: <code>src</code>, <code>alt</code>, <code>width</code> and <code>height</code>. Use <code>.style</code> for CSS properties such as a border.</p>

      <div class="codeblock" data-code="images"></div>

      <p>The variable <code>showingA</code> remembers which image is on screen, so each click toggles between the two.</p>

      <h2>Useful image properties</h2>
      <table>
        <thead><tr><th>Property</th><th>What it changes</th><th>Example</th></tr></thead>
        <tbody>
          <tr><td><code>src</code></td><td>The file shown</td><td><code>img.src = 'photo.jpg'</code></td></tr>
          <tr><td><code>alt</code></td><td>Text shown if the image fails</td><td><code>img.alt = 'A red car'</code></td></tr>
          <tr><td><code>width</code></td><td>Width in pixels</td><td><code>img.width = 220</code></td></tr>
          <tr><td><code>height</code></td><td>Height in pixels</td><td><code>img.height = 120</code></td></tr>
          <tr><td><code>style.border</code></td><td>Border around the image</td><td><code>img.style.border = '4px solid red'</code></td></tr>
        </tbody>
      </table>

      <div class="callout">
        <p><strong>Good practice:</strong> always set <code>alt</code> when you change <code>src</code>. Screen readers and search engines use it, and the exam mark scheme often rewards it.</p>
      </div>
    `
  },

  {
    id: 'styles',
    group: 'Change the page',
    title: 'Change styles',
    body: `
      <h1>Change HTML Styles</h1>
      <p class="lede">The <code>style</code> property changes the look of one element from code.</p>

      <p>The syllabus gives this form:</p>
      <p><code>document.getElementById(id).style.property = new style</code></p>

      <p>CSS property names lose their hyphen and use camel case: <code>background-color</code> becomes <code>backgroundColor</code>, and <code>font-size</code> becomes <code>fontSize</code>.</p>

      <div class="codeblock" data-code="styles"></div>

      <h2>Property names in JavaScript</h2>
      <table>
        <thead><tr><th>CSS</th><th>JavaScript</th></tr></thead>
        <tbody>
          <tr><td><code>color</code></td><td><code>style.color</code></td></tr>
          <tr><td><code>font-size</code></td><td><code>style.fontSize</code></td></tr>
          <tr><td><code>background-color</code></td><td><code>style.backgroundColor</code></td></tr>
          <tr><td><code>text-align</code></td><td><code>style.textAlign</code></td></tr>
          <tr><td><code>border-radius</code></td><td><code>style.borderRadius</code></td></tr>
        </tbody>
      </table>

      <div class="callout warn">
        <p><strong>Careful:</strong> values that are not numbers need units and quotes: <code>'18px'</code>, <code>'#c4550a'</code>, <code>'bold'</code>. Writing <code>18</code> without quotes does nothing.</p>
      </div>
    `
  },

  {
    id: 'showhide',
    group: 'Change the page',
    title: 'Show and hide elements',
    body: `
      <h1>Show and Hide Elements</h1>
      <p class="lede">Two CSS properties control whether an element can be seen: <code>display</code> and <code>visibility</code>.</p>

      <p>The syllabus includes both:</p>
      <ul>
        <li><code>document.getElementById(id).style.visibility = 'hidden'</code></li>
        <li><code>document.getElementById(id).style.display = 'none'</code></li>
      </ul>

      <div class="codeblock" data-code="showhide"></div>

      <h2>What is the difference?</h2>
      <table>
        <thead><tr><th>Value</th><th>Element is hidden?</th><th>Space kept on the page?</th></tr></thead>
        <tbody>
          <tr><td><code>display: none</code></td><td>Yes</td><td>No — the page closes up</td></tr>
          <tr><td><code>display: block</code></td><td>No</td><td>Yes</td></tr>
          <tr><td><code>visibility: hidden</code></td><td>Yes</td><td>Yes — the gap stays</td></tr>
          <tr><td><code>visibility: visible</code></td><td>No</td><td>Yes</td></tr>
        </tbody>
      </table>

      <div class="callout">
        <p><strong>Exam tip:</strong> a common question says "the element must not take up space on the page when hidden". That answer is <code>display = 'none'</code>, not <code>visibility = 'hidden'</code>.</p>
      </div>

      <p>To show the element again, set the property back to <code>'block'</code> (or <code>'inline'</code>) or to <code>'visible'</code>. An empty string also restores the stylesheet value: <code>el.style.display = ''</code>.</p>
    `
  },

  {
    id: 'output',
    group: 'Output and events',
    title: 'Display output',
    body: `
      <h1>Display Data in Different Ways</h1>
      <p class="lede">JavaScript can write into the page, into the document, into a pop-up, or into the console.</p>

      <p>The syllabus lists four output methods. Each one is correct in a different situation.</p>

      <div class="codeblock" data-code="output"></div>

      <h2>The four methods</h2>
      <table>
        <thead><tr><th>Method</th><th>Where the output appears</th><th>Use it for</th></tr></thead>
        <tbody>
          <tr><td><code>element.innerHTML</code></td><td>Inside an HTML element</td><td>Normal page content and results</td></tr>
          <tr><td><code>document.write()</code></td><td>Into the page as it loads</td><td>Quick tests; it erases the page if used after loading</td></tr>
          <tr><td><code>window.alert()</code></td><td>In a pop-up box</td><td>A short message the user must accept</td></tr>
          <tr><td><code>console.log()</code></td><td>In the browser console</td><td>Debugging; users do not see it normally</td></tr>
        </tbody>
      </table>

      <p>Open the browser console with <kbd>F12</kbd>, then choose <b>Console</b>. Run the example and look there for the <code>console.log</code> line.</p>

      <div class="callout warn">
        <p><strong>Careful:</strong> <code>document.write()</code> only adds content while the document is being parsed. If you call it from a button click, it replaces the whole page.</p>
      </div>
    `
  },

  {
    id: 'events',
    group: 'Output and events',
    title: 'HTML events',
    body: `
      <h1>React to HTML Events</h1>
      <p class="lede">An event is something that happens: a click, a key press, a page load, or a changed field.</p>

      <p>The syllabus lists six events you must know. Add them as attributes, or attach them in code with <code>addEventListener</code>.</p>

      <div class="codeblock" data-code="events"></div>

      <h2>The six events</h2>
      <table>
        <thead><tr><th>Event</th><th>Fires when</th><th>Typical use</th></tr></thead>
        <tbody>
          <tr><td><code>onload</code></td><td>The page or image has finished loading</td><td>Start a script, show a welcome message</td></tr>
          <tr><td><code>onclick</code></td><td>The user clicks the element</td><td>Buttons, menu items, images</td></tr>
          <tr><td><code>onchange</code></td><td>The value changes and the field loses focus</td><td>Dropdown lists, text fields, checkboxes</td></tr>
          <tr><td><code>onmouseover</code></td><td>The pointer moves onto the element</td><td>Highlight a menu item or a picture</td></tr>
          <tr><td><code>onmouseout</code></td><td>The pointer leaves the element</td><td>Undo the highlight</td></tr>
          <tr><td><code>onkeydown</code></td><td>A key goes down while the element has focus</td><td>Keyboard shortcuts, live validation</td></tr>
        </tbody>
      </table>

      <h2>Attach an event in code</h2>
      <p>The same click can be handled without an HTML attribute, so the markup stays clean:</p>
      <p><code>document.getElementById('btn').addEventListener('click', showMessage);</code></p>
      <p>Name the event without <code>on</code>. An <code>onclick</code> attribute becomes the <code>'click'</code> event.</p>

      <div class="callout">
        <p><strong>Note:</strong> <code>onchange</code> on a text field fires when the user leaves the field, not on each key press. Use <code>oninput</code> or <code>onkeydown</code> for each key.</p>
      </div>
    `
  },

  {
    id: 'dialogs',
    group: 'Output and events',
    title: 'prompt and confirm',
    body: `
      <h1>User Interaction: prompt() and confirm()</h1>
      <p class="lede">Two pop-up boxes let a script ask the user a question.</p>

      <table>
        <thead><tr><th>Method</th><th>Shows</th><th>Returns</th></tr></thead>
        <tbody>
          <tr><td><code>prompt(message, default)</code></td><td>A text box with OK and Cancel</td><td>The text typed, or <code>null</code> on Cancel</td></tr>
          <tr><td><code>confirm(message)</code></td><td>A message with OK and Cancel</td><td><code>true</code> for OK, <code>false</code> for Cancel</td></tr>
          <tr><td><code>alert(message)</code></td><td>A message with OK only</td><td>Nothing (<code>undefined</code>)</td></tr>
        </tbody>
      </table>

      <div class="codeblock" data-code="dialogs"></div>

      <h2>Always check the result</h2>
      <p><code>prompt()</code> returns a <b>string</b>, even when the user types digits. Convert it before you calculate: <code>var age = Number(prompt('Your age?'))</code>.</p>
      <p>If the user presses Cancel, the result is <code>null</code>. Test for it before you use the value, as the example does.</p>

      <div class="callout warn">
        <p><strong>Exam tip:</strong> marks are often lost for using <code>confirm()</code> where the question asks for typed input, or the reverse. Read the wording: "asks the user to type" means <code>prompt()</code>; "asks the user to agree" means <code>confirm()</code>.</p>
      </div>
    `
  },

  {
    id: 'syntax',
    group: 'Language basics',
    title: 'Syntax and statements',
    body: `
      <h1>JavaScript Syntax and Statements</h1>
      <p class="lede">A statement is one instruction. Statements are built from values, operators, expressions and keywords.</p>

      <p>Most statements end with a semicolon. JavaScript often works without it, but the exam mark scheme expects consistent use.</p>

      <div class="codeblock" data-code="syntax"></div>

      <h2>Parts of a statement</h2>
      <table>
        <thead><tr><th>Part</th><th>Meaning</th><th>Example</th></tr></thead>
        <tbody>
          <tr><td>Literal</td><td>A fixed value written in the code</td><td><code>'Keyboard'</code>, <code>25</code>, <code>true</code></td></tr>
          <tr><td>Variable</td><td>A named store for a value</td><td><code>var price = 25;</code></td></tr>
          <tr><td>Operator</td><td>Performs an action on values</td><td><code>=</code>, <code>+</code>, <code>*</code>, <code>===</code></td></tr>
          <tr><td>Expression</td><td>Values and operators that produce one value</td><td><code>price * 2 + 5</code></td></tr>
          <tr><td>Keyword</td><td>A reserved word</td><td><code>var</code>, <code>if</code>, <code>else</code>, <code>function</code>, <code>return</code></td></tr>
          <tr><td>Comment</td><td>Text the browser ignores</td><td><code>// note</code></td></tr>
        </tbody>
      </table>

      <h2>Declare a variable</h2>
      <p><code>var</code> is the keyword used in most 9626 material. <code>let</code> and <code>const</code> are modern alternatives: <code>let</code> can change, <code>const</code> cannot.</p>
      <div class="codeblock" data-code="variables"></div>

      <h2>Rules to remember</h2>
      <ul>
        <li>Names are case-sensitive: <code>total</code> and <code>Total</code> are different variables.</li>
        <li>A name starts with a letter, <code>$</code> or <code>_</code> — never a digit.</li>
        <li>No spaces in a name. Use camel case: <code>totalPrice</code>.</li>
        <li>Do not use a keyword as a name.</li>
        <li><code>=</code> assigns a value. <code>==</code> and <code>===</code> compare values.</li>
      </ul>
    `
  },

  {
    id: 'datatypes',
    group: 'Language basics',
    title: 'Data types',
    body: `
      <h1>Data Types, Variables and Arrays</h1>
      <p class="lede">JavaScript has five data types you must know: number, string, Boolean, array and object.</p>

      <table>
        <thead><tr><th>Type</th><th>Holds</th><th>Example</th></tr></thead>
        <tbody>
          <tr><td>number</td><td>Whole numbers and decimals</td><td><code>var marks = 62;</code></td></tr>
          <tr><td>string</td><td>Text in quotes</td><td><code>var name = 'Ada';</code></td></tr>
          <tr><td>Boolean</td><td><code>true</code> or <code>false</code></td><td><code>var passed = true;</code></td></tr>
          <tr><td>array</td><td>An ordered list of values, numbered from 0</td><td><code>var marks = [55, 62, 71];</code></td></tr>
          <tr><td>object</td><td>Named properties and their values</td><td><code>var student = { name: 'Ada', year: 12 };</code></td></tr>
        </tbody>
      </table>

      <div class="codeblock" data-code="datatypes"></div>

      <h2>Type conversion</h2>
      <p>Use <code>typeof</code> to check a type. Convert on purpose, because JavaScript converts automatically in ways that surprise people.</p>
      <ul>
        <li><code>Number('42')</code> gives the number 42.</li>
        <li><code>String(42)</code> gives the string '42'.</li>
        <li><code>parseInt('12px')</code> gives 12 — it reads the number, then stops.</li>
        <li><code>parseFloat('12.5')</code> keeps the decimals.</li>
      </ul>

      <h2>Work with an array</h2>
      <div class="codeblock" data-code="loops"></div>

      <p><code>marks[0]</code> is the first item, so the last item is <code>marks[marks.length - 1]</code>. A <code>for</code> loop or a <code>for/in</code> loop visits every item.</p>

      <div class="callout warn">
        <p><strong>Careful:</strong> <code>'5' + 1</code> gives the string '51', but <code>'5' - 1</code> gives the number 4. The <code>+</code> operator joins text.</p>
      </div>
    `
  },

  {
    id: 'arithmetic',
    group: 'Language basics',
    title: 'Arithmetic and Boolean operators',
    body: `
      <h1>Arithmetic and Boolean Operators</h1>
      <p class="lede">Arithmetic operators do maths with numbers. Boolean operators join <code>true</code> and <code>false</code> values, or reverse them.</p>

      <h2>Arithmetic operators</h2>
      <table>
        <thead><tr><th>Operator</th><th>Name</th><th>Example</th><th>Result</th></tr></thead>
        <tbody>
          <tr><td><code>+</code></td><td>Addition</td><td><code>7 + 2</code></td><td><code>9</code></td></tr>
          <tr><td><code>-</code></td><td>Subtraction</td><td><code>7 - 2</code></td><td><code>5</code></td></tr>
          <tr><td><code>*</code></td><td>Multiplication</td><td><code>7 * 2</code></td><td><code>14</code></td></tr>
          <tr><td><code>/</code></td><td>Division</td><td><code>7 / 2</code></td><td><code>3.5</code></td></tr>
          <tr><td><code>%</code></td><td>Remainder (modulus)</td><td><code>7 % 2</code></td><td><code>1</code></td></tr>
          <tr><td><code>++</code></td><td>Add 1 to a variable</td><td><code>count++</code></td><td><code>count + 1</code></td></tr>
          <tr><td><code>--</code></td><td>Take 1 from a variable</td><td><code>count--</code></td><td><code>count - 1</code></td></tr>
        </tbody>
      </table>

      <p>JavaScript does <code>*</code>, <code>/</code> and <code>%</code> before <code>+</code> and <code>-</code>. Use brackets to change the order: <code>2 + 3 * 4</code> is 14, but <code>(2 + 3) * 4</code> is 20.</p>

      <div class="codeblock" data-code="arithmetic"></div>

      <div class="callout warn">
        <p><strong>Careful:</strong> <code>+</code> does two jobs. With two numbers it adds. With text it joins: <code>'5' + 1</code> gives the text '51'.</p>
      </div>

      <h2>Boolean values</h2>
      <p>A Boolean holds only <code>true</code> or <code>false</code>. Every comparison makes a Boolean: <code>17 &gt;= 18</code> gives <code>false</code>. Use a Boolean to remember a yes/no fact, such as <code>var paid = true;</code>.</p>

      <h2>Boolean operators</h2>
      <p>These operators work on Boolean values. The old name for them is logical operators.</p>
      <table>
        <thead><tr><th>Operator</th><th>Name</th><th>True when</th><th>Example</th></tr></thead>
        <tbody>
          <tr><td><code>&amp;&amp;</code></td><td>AND</td><td>Both sides are true</td><td><code>true &amp;&amp; false</code> gives <code>false</code></td></tr>
          <tr><td><code>||</code></td><td>OR</td><td>At least one side is true</td><td><code>true || false</code> gives <code>true</code></td></tr>
          <tr><td><code>!</code></td><td>NOT</td><td>The value is false</td><td><code>!true</code> gives <code>false</code></td></tr>
        </tbody>
      </table>

      <div class="codeblock" data-code="booleans"></div>

      <div class="callout">
        <p><strong>Exam tip:</strong> a test such as <code>if (age &gt;= 18 &amp;&amp; hasCard)</code> uses both kinds. The comparisons make Booleans, and <code>&amp;&amp;</code> joins them.</p>
      </div>
    `
  },

  {
    id: 'operators',
    group: 'Language basics',
    title: 'Comparison and logical operators',
    body: `
      <h1>Comparison and Logical Operators</h1>
      <p class="lede">These operators answer a yes/no question, so they always produce <code>true</code> or <code>false</code>.</p>

      <h2>Comparison operators</h2>
      <table>
        <thead><tr><th>Operator</th><th>Meaning</th><th>Example</th><th>Result</th></tr></thead>
        <tbody>
          <tr><td><code>==</code></td><td>Equal value</td><td><code>17 == '17'</code></td><td><code>true</code></td></tr>
          <tr><td><code>===</code></td><td>Equal value <em>and</em> equal type</td><td><code>17 === '17'</code></td><td><code>false</code></td></tr>
          <tr><td><code>!=</code></td><td>Not equal value</td><td><code>17 != '18'</code></td><td><code>true</code></td></tr>
          <tr><td><code>!==</code></td><td>Not equal value or not equal type</td><td><code>17 !== '17'</code></td><td><code>true</code></td></tr>
          <tr><td><code>&gt;</code></td><td>Greater than</td><td><code>17 &gt; 16</code></td><td><code>true</code></td></tr>
          <tr><td><code>&lt;</code></td><td>Less than</td><td><code>17 &lt; 16</code></td><td><code>false</code></td></tr>
          <tr><td><code>&gt;=</code></td><td>Greater than or equal to</td><td><code>17 &gt;= 17</code></td><td><code>true</code></td></tr>
          <tr><td><code>&lt;=</code></td><td>Less than or equal to</td><td><code>17 &lt;= 16</code></td><td><code>false</code></td></tr>
        </tbody>
      </table>

      <h2>Logical operators</h2>
      <table>
        <thead><tr><th>Operator</th><th>Name</th><th>True when</th></tr></thead>
        <tbody>
          <tr><td><code>&amp;&amp;</code></td><td>AND</td><td>Both sides are true</td></tr>
          <tr><td><code>||</code></td><td>OR</td><td>At least one side is true</td></tr>
          <tr><td><code>!</code></td><td>NOT</td><td>The value is false — it reverses the result</td></tr>
        </tbody>
      </table>

      <div class="codeblock" data-code="operators"></div>

      <h2>The ternary operator</h2>
      <p>The conditional (ternary) operator chooses between two values in one line:</p>
      <p><code>var result = mark &gt;= 50 ? 'Pass' : 'Fail';</code></p>
      <p>The part before <code>?</code> is the test. The part after <code>?</code> is used when it is true. The part after <code>:</code> is used when it is false.</p>

      <div class="callout">
        <p><strong>Exam tip:</strong> prefer <code>===</code> and <code>!==</code>. They compare type as well as value, so they give fewer surprises than <code>==</code>.</p>
      </div>
    `
  },

  {
    id: 'conditions',
    group: 'Language basics',
    title: 'Conditions',
    body: `
      <h1>Conditional Statements</h1>
      <p class="lede"><code>if</code>, <code>else if</code> and <code>else</code> choose which statements run. <code>switch</code> picks one case from a list.</p>

      <div class="codeblock" data-code="conditions"></div>

      <p>The tests run from top to bottom. The first true test wins, and the rest are skipped, so the order of the tests matters.</p>

      <h2>Use switch for one value</h2>
      <p><code>switch</code> compares one value against several cases. Each case needs <code>break</code>, or the code runs on into the next case.</p>

      <div class="codeblock" data-code="switch"></div>

      <h2>Compare the two</h2>
      <table>
        <thead><tr><th></th><th><code>if / else if / else</code></th><th><code>switch</code></th></tr></thead>
        <tbody>
          <tr><td>Tests</td><td>Any condition (ranges, comparisons, logic)</td><td>One value against fixed cases</td></tr>
          <tr><td>Readability</td><td>Good for two or three branches</td><td>Good for many exact values</td></tr>
          <tr><td>Needs <code>break</code></td><td>No</td><td>Yes, in each case</td></tr>
        </tbody>
      </table>

      <div class="callout warn">
        <p><strong>Careful:</strong> <code>=</code> assigns, <code>==</code> compares. The test <code>if (mark = 50)</code> sets the mark to 50 and is always true.</p>
      </div>
    `
  },

  {
    id: 'loops',
    group: 'Language basics',
    title: 'Loops',
    body: `
      <h1>Loops for Iteration</h1>
      <p class="lede">A loop repeats statements. The syllabus names four loops: <code>for</code>, <code>for/in</code>, <code>while</code> and <code>do/while</code>.</p>

      <div class="codeblock" data-code="loops"></div>

      <h2>The four loops</h2>
      <table>
        <thead><tr><th>Loop</th><th>Use it when</th><th>How many times</th></tr></thead>
        <tbody>
          <tr><td><code>for</code></td><td>You know how many times to repeat</td><td>Fixed, set by the counter</td></tr>
          <tr><td><code>for/in</code></td><td>You want every index of an array or every key of an object</td><td>Once per item</td></tr>
          <tr><td><code>while</code></td><td>You repeat until a test becomes false; it may never run</td><td>Zero or more</td></tr>
          <tr><td><code>do/while</code></td><td>The body must run at least once</td><td>One or more</td></tr>
        </tbody>
      </table>

      <h2>for loop</h2>
      <p>Three parts, separated by semicolons: start, test, and change.</p>
      <p><code>for (var i = 1; i &lt;= 3; i++) { ... }</code></p>

      <h2>while and do/while</h2>
      <p>A <code>while</code> loop tests before each pass. A <code>do/while</code> loop tests after, so its body always runs at least once. Always change the counter inside the loop, or it never ends.</p>

      <h2>for/in loop</h2>
      <p><code>for (var index in colours)</code> gives each index in turn: <code>0</code>, then <code>1</code>. Use <code>colours[index]</code> to read the value.</p>

      <h2>break</h2>
      <p><code>break</code> leaves the loop at once. In a <code>switch</code>, it stops the code running into the next case.</p>

      <div class="callout warn">
        <p><strong>Exam tip:</strong> an endless loop is a common error. Check that the counter moves towards the end test — <code>i++</code>, not <code>i--</code>, when the test is <code>i &lt;= 3</code>.</p>
      </div>
    `
  },

  {
    id: 'functions',
    group: 'Language basics',
    title: 'Functions',
    body: `
      <h1>Functions</h1>
      <p class="lede">A function is a named block of code that runs when something calls it.</p>

      <p>The syllabus names three ways a function can be executed:</p>
      <ol>
        <li>when an event occurs,</li>
        <li>when it is invoked from code,</li>
        <li>automatically, when it is self-invoked.</li>
      </ol>

      <div class="codeblock" data-code="functions"></div>

      <h2>Syntax</h2>
      <p>A function with parameters receives values, called arguments, when it is called. <code>return</code> sends a value back to the caller and stops the function.</p>

      <div class="codeblock" data-code="multiply"></div>

      <h2>Self-invoked function</h2>
      <p>Wrap the function in brackets and add <code>()</code> after it:</p>
      <p><code>(function () { ... })();</code></p>
      <p>It runs once, as soon as the browser reaches it. The brackets stop the word <code>function</code> being read as a declaration.</p>

      <div class="callout">
        <p><strong>Good practice:</strong> give each function one job and a clear name like <code>calculateTotal()</code> or <code>showMessage()</code>.</p>
      </div>
    `
  },

  {
    id: 'comments',
    group: 'Language basics',
    title: 'Comments',
    body: `
      <h1>Comments in JavaScript</h1>
      <p class="lede">A comment explains the code. The browser ignores it, so it never runs.</p>

      <div class="codeblock" data-code="comments"></div>

      <h2>Single-line and multi-line</h2>
      <table>
        <thead><tr><th>Type</th><th>Syntax</th><th>Use it for</th></tr></thead>
        <tbody>
          <tr><td>Single-line</td><td><code>// comment</code></td><td>A short note on one line, or after a statement</td></tr>
          <tr><td>Multi-line</td><td><code>/* comment */</code></td><td>A longer explanation, a heading block, or disabling code</td></tr>
        </tbody>
      </table>

      <h2>Why comment?</h2>
      <ul>
        <li>To say <em>why</em> the code does something, not just what it does.</li>
        <li>To mark the purpose of each function.</li>
        <li>To leave a note for the next programmer, or for yourself later.</li>
        <li>To stop a block of code while you test another part.</li>
      </ul>

      <div class="callout warn">
        <p><strong>Careful:</strong> a multi-line comment cannot contain <code>*/</code> inside it, because that ends the comment early. Do not nest comments.</p>
      </div>

      <p>In an HTML file, HTML comments use a different syntax: <code>&lt;!-- note --&gt;</code>. Use HTML comments around markup and JavaScript comments inside a script.</p>
    `
  },

  {
    id: 'timing',
    group: 'Language basics',
    title: 'Timing events',
    body: `
      <h1>Timing Events</h1>
      <p class="lede"><code>setTimeout()</code> runs code once after a delay. <code>setInterval()</code> runs code again and again.</p>

      <p>Both take a function and a time in milliseconds. One second is 1000 milliseconds.</p>

      <div class="codeblock" data-code="timing"></div>

      <h2>The four methods</h2>
      <table>
        <thead><tr><th>Method</th><th>What it does</th><th>Example</th></tr></thead>
        <tbody>
          <tr><td><code>setTimeout()</code></td><td>Runs a function once, after a delay</td><td><code>setTimeout(show, 2000)</code></td></tr>
          <tr><td><code>clearTimeout()</code></td><td>Cancels a pending timeout</td><td><code>clearTimeout(id)</code></td></tr>
          <tr><td><code>setInterval()</code></td><td>Runs a function every interval</td><td><code>setInterval(tick, 1000)</code></td></tr>
          <tr><td><code>clearInterval()</code></td><td>Stops an interval</td><td><code>clearInterval(id)</code></td></tr>
        </tbody>
      </table>

      <p>Both return a number, an id. Store it in a variable so you can cancel the timer later. The example stores the interval id in <code>timer</code>.</p>

      <div class="callout">
        <p><strong>Use it for:</strong> a clock, a slide show, a countdown, a message that fades away, or a form that saves after a pause.</p>
      </div>

      <div class="callout warn">
        <p><strong>Careful:</strong> the delay is in milliseconds. <code>setTimeout(show, 5)</code> waits 5 thousandths of a second, not 5 seconds.</p>
      </div>
    `
  },

  {
    id: 'reference',
    group: 'Reference',
    title: 'Quick reference',
    body: `
      <h1>Quick Reference</h1>
      <p class="lede">A summary of the methods and syntax in section 21.1.</p>

      <h2>Output and input</h2>
      <table>
        <thead><tr><th>Code</th><th>Purpose</th></tr></thead>
        <tbody>
          <tr><td><code>document.getElementById('id')</code></td><td>Find one element by its id</td></tr>
          <tr><td><code>el.innerHTML = 'text'</code></td><td>Write into an element</td></tr>
          <tr><td><code>document.write('text')</code></td><td>Write into the page while it loads</td></tr>
          <tr><td><code>window.alert('text')</code></td><td>Show a pop-up message</td></tr>
          <tr><td><code>console.log(value)</code></td><td>Print to the browser console</td></tr>
          <tr><td><code>prompt('question', '')</code></td><td>Ask the user to type; returns text or <code>null</code></td></tr>
          <tr><td><code>confirm('question')</code></td><td>Ask yes or no; returns <code>true</code> or <code>false</code></td></tr>
        </tbody>
      </table>

      <h2>Change an element</h2>
      <table>
        <thead><tr><th>Code</th><th>Effect</th></tr></thead>
        <tbody>
          <tr><td><code>el.innerHTML = '&lt;b&gt;New&lt;/b&gt;'</code></td><td>Replace the content, HTML allowed</td></tr>
          <tr><td><code>el.style.color = 'red'</code></td><td>Change one CSS property</td></tr>
          <tr><td><code>el.style.display = 'none'</code></td><td>Hide and remove the space</td></tr>
          <tr><td><code>el.style.visibility = 'hidden'</code></td><td>Hide but keep the space</td></tr>
          <tr><td><code>img.src = 'photo.jpg'</code></td><td>Change the image file</td></tr>
          <tr><td><code>img.width = 200</code></td><td>Change the image width</td></tr>
        </tbody>
      </table>

      <h2>Events</h2>
      <table>
        <thead><tr><th>Event</th><th>Fires when</th></tr></thead>
        <tbody>
          <tr><td><code>onload</code></td><td>The page has loaded</td></tr>
          <tr><td><code>onclick</code></td><td>The element is clicked</td></tr>
          <tr><td><code>onchange</code></td><td>A field value changes and loses focus</td></tr>
          <tr><td><code>onmouseover</code></td><td>The pointer enters the element</td></tr>
          <tr><td><code>onmouseout</code></td><td>The pointer leaves the element</td></tr>
          <tr><td><code>onkeydown</code></td><td>A key is pressed down</td></tr>
        </tbody>
      </table>

      <h2>Operators</h2>
      <table>
        <thead><tr><th>Type</th><th>Operators</th></tr></thead>
        <tbody>
          <tr><td>Arithmetic</td><td><code>+</code> <code>-</code> <code>*</code> <code>/</code> <code>%</code> <code>++</code> <code>--</code></td></tr>
          <tr><td>Comparison</td><td><code>==</code> <code>===</code> <code>!=</code> <code>!==</code> <code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code></td></tr>
          <tr><td>Boolean (logical)</td><td><code>&amp;&amp;</code> <code>||</code> <code>!</code></td></tr>
          <tr><td>Conditional</td><td><code>test ? valueA : valueB</code></td></tr>
        </tbody>
      </table>

      <h2>Syntax at a glance</h2>
      <table>
        <thead><tr><th>Topic</th><th>Form</th></tr></thead>
        <tbody>
          <tr><td>Variable</td><td><code>var total = 0;</code></td></tr>
          <tr><td>Array</td><td><code>var list = [1, 2, 3];</code></td></tr>
          <tr><td>Object</td><td><code>var car = { make: 'Ford', year: 2020 };</code></td></tr>
          <tr><td>if</td><td><code>if (x &gt; 5) { ... } else { ... }</code></td></tr>
          <tr><td>switch</td><td><code>switch (x) { case 1: ... break; default: ... }</code></td></tr>
          <tr><td>for</td><td><code>for (var i = 0; i &lt; 5; i++) { ... }</code></td></tr>
          <tr><td>for/in</td><td><code>for (var key in obj) { ... }</code></td></tr>
          <tr><td>while</td><td><code>while (x &lt; 5) { ... }</code></td></tr>
          <tr><td>do/while</td><td><code>do { ... } while (x &lt; 5);</code></td></tr>
          <tr><td>Function</td><td><code>function name(a, b) { return a + b; }</code></td></tr>
          <tr><td>Self-invoked</td><td><code>(function () { ... })();</code></td></tr>
          <tr><td>Timer</td><td><code>setTimeout(fn, 1000); setInterval(fn, 1000);</code></td></tr>
          <tr><td>Comment</td><td><code>// one line</code> &nbsp; <code>/* many lines */</code></td></tr>
        </tbody>
      </table>

      <h2>Common errors to check</h2>
      <ul>
        <li>Using <code>getElementByID</code> instead of <code>getElementById</code>.</li>
        <li>Using <code>=</code> in a test where <code>===</code> is needed.</li>
        <li>Forgetting the <code>break</code> in a <code>switch</code> case.</li>
        <li>Forgetting the brackets on a method: <code>toUpperCase()</code>.</li>
        <li>Missing quotes around a CSS value: <code>'20px'</code>, not <code>20px</code>.</li>
        <li>A loop counter that never reaches the end test.</li>
      </ul>
    `
  },

  {
    id: 'syllabus-map',
    group: 'Reference',
    title: 'Syllabus map',
    body: `
      <h1>Where Each Syllabus Point Is Covered</h1>
      <p class="lede">Section 21.1 of the 9626 syllabus (2025–2027), matched to pages on this site.</p>

      <table>
        <thead><tr><th>Syllabus content</th><th>Page</th></tr></thead>
        <tbody>
          <tr><td>Inserting JavaScript in HTML; creating and using external scripts</td><td><a href="#where">Add JavaScript to a page</a></td></tr>
          <tr><td>Change HTML content: text and number, calculations, string manipulation</td><td><a href="#content">Change HTML content</a></td></tr>
          <tr><td>Change images and image properties</td><td><a href="#images">Change images</a></td></tr>
          <tr><td>Change the style of elements with <code>style.property</code></td><td><a href="#styles">Change styles</a></td></tr>
          <tr><td>Show and hide elements with <code>visibility</code> and <code>display</code></td><td><a href="#showhide">Show and hide</a></td></tr>
          <tr><td>Display data with <code>innerHTML</code>, <code>document.write()</code>, <code>alert()</code>, <code>console.log()</code></td><td><a href="#output">Display output</a></td></tr>
          <tr><td>React to events: <code>onload</code>, <code>onchange</code>, <code>onclick</code>, <code>onmouseover</code>, <code>onmouseout</code>, <code>onkeydown</code></td><td><a href="#events">HTML events</a></td></tr>
          <tr><td>User interaction with <code>confirm()</code> and <code>prompt()</code></td><td><a href="#dialogs">prompt and confirm</a></td></tr>
          <tr><td>Statements: values, operators, expressions, keywords, comments</td><td><a href="#syntax">Syntax and statements</a></td></tr>
          <tr><td>Arithmetic and Boolean operators</td><td><a href="#arithmetic">Arithmetic and Boolean operators</a></td></tr>
          <tr><td>Data types, type conversions, variables and arrays</td><td><a href="#datatypes">Data types</a></td></tr>
          <tr><td>Comparison, logical and ternary operators</td><td><a href="#operators">Operators</a></td></tr>
          <tr><td>Conditional operators: <code>if</code>, <code>else</code>, <code>else if</code>, <code>switch</code></td><td><a href="#conditions">Conditions</a></td></tr>
          <tr><td>Loops: <code>for</code>, <code>for/in</code>, <code>while</code>, <code>do/while</code>; <code>break</code></td><td><a href="#loops">Loops</a></td></tr>
          <tr><td>Functions: by event, invoked from code, self-invoked</td><td><a href="#functions">Functions</a></td></tr>
          <tr><td>Single-line and multi-line comments</td><td><a href="#comments">Comments</a></td></tr>
          <tr><td>Timing events: <code>setTimeout()</code>, <code>setInterval()</code></td><td><a href="#timing">Timing events</a></td></tr>
        </tbody>
      </table>

      <div class="callout">
        <p><strong>About this site:</strong> the notes and examples are written from the published subject content of Cambridge International AS &amp; A Level Information Technology 9626, section 21.1. They are study material, not a Cambridge publication.</p>
      </div>
    `
  }
];

/* ---------- Elements ----------
   Find the parts of index.html once, then reuse them.
   ---------------------------------------------------------- */
const pageEl = document.getElementById('page');
const navEl = document.getElementById('sidebarNav');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pager = document.getElementById('pager');
const sidebar = document.getElementById('sidebar');
const searchInput = document.getElementById('search');
const menuBtn = document.getElementById('menuBtn');

const overlay = document.getElementById('tryit');
const codeArea = document.getElementById('code');
const resultFrame = document.getElementById('result');

/* runnable keeps the first version of the open example, so Reset works. */
let runnable = '';
/* lastFocus remembers the button that opened the editor, to return focus. */
let lastFocus = null;

/* ---------- Render ---------- */

/* Build the side menu: a group heading, then its page links. */
function buildNav() {
  let html = '';
  let group = '';
  PAGES.forEach((page, i) => {
    if (page.group !== group) {
      group = page.group;
      html += `<div class="nav-group-title">${group}</div>`;
    }
    html += `<a href="#${page.id}" data-page="${page.id}">${i + 1}. ${page.title}</a>`;
  });
  navEl.innerHTML = html;
}

/* Replace each <div class="codeblock"> with a card that holds the code
   and a "Try it Yourself" button. Static blocks get no button. */
function enhanceCodeBlocks(scope) {
  scope.querySelectorAll('.codeblock').forEach(block => {
    const key = block.dataset.code;
    const code = CODES[key];
    if (!code) return;

    const box = document.createElement('div');
    box.className = 'example mdc-card mdc-card--outlined';

    const head = document.createElement('div');
    head.className = 'example-head';
    head.innerHTML = '<span></span>';
    head.firstChild.textContent = block.dataset.label || 'Example';

    if (block.dataset.static !== 'true') {
      /* Material Design 2 raised button */
      const btn = document.createElement('button');
      btn.className = 'tryit mdc-button mdc-button--raised';
      btn.type = 'button';
      btn.innerHTML = '<span class="mdc-button__ripple"></span><span class="mdc-button__label"></span>';
      btn.querySelector('.mdc-button__label').textContent = 'Try it Yourself »';
      btn.addEventListener('click', () => openTryit(code));
      head.appendChild(btn);
      if (window.mdc) new mdc.ripple.MDCRipple(btn);
    }

    const pre = document.createElement('pre');
    const codeEl = document.createElement('code');

    /* Tell Prism which language to colour. A static block is plain
       JavaScript; every other block is HTML with a script inside. */
    codeEl.className = block.dataset.static === 'true' ? 'language-javascript' : 'language-html';
    codeEl.textContent = code;

    /* Prism reads the text and adds colour spans. It is safe to skip. */
    if (window.Prism) Prism.highlightElement(codeEl);

    pre.appendChild(codeEl);

    box.appendChild(head);
    box.appendChild(pre);
    block.replaceWith(box);
  });
}

/* Draw one page: its HTML, its code cards, the active menu link,
   the Previous and Next buttons, and the browser tab title. */
function render(id) {
  /* If the hash is unknown, findIndex gives -1, so show page 0. */
  const index = Math.max(0, PAGES.findIndex(p => p.id === id));
  const page = PAGES[index];

  pageEl.innerHTML = page.body;
  enhanceCodeBlocks(pageEl);

  document.querySelectorAll('#sidebarNav a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page.id);
  });

  const prev = PAGES[index - 1];
  const next = PAGES[index + 1];

  if (prev) {
    prevBtn.hidden = false;
    prevBtn.href = '#' + prev.id;
    prevBtn.querySelector('.mdc-button__label').textContent = '❮ ' + prev.title;
  } else {
    prevBtn.hidden = true;
  }

  if (next) {
    nextBtn.hidden = false;
    nextBtn.href = '#' + next.id;
    nextBtn.querySelector('.mdc-button__label').textContent = next.title + ' ❯';
  } else {
    nextBtn.hidden = true;
  }
  pager.hidden = !prev && !next;

  document.title = page.title + ' — varun.dev/9626_JS';
  sidebar.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');

  window.scrollTo(0, 0);
}

/* ---------- Try it editor ---------- */

/* A page needs <html> around it to run. If the example is only
   JavaScript, wrap it in a small HTML page first. */
function toRunnable(code) {
  if (/<html[\s>]/i.test(code) || /<!doctype/i.test(code)) return code;
  return '<!DOCTYPE html>\n<html>\n<body>\n<script>\n' + code + '\n</script>\n</body>\n</html>';
}

/* Write the editor text into the output frame. srcdoc runs the code. */
function run() {
  resultFrame.srcdoc = toRunnable(codeArea.value);
}

/* Open the editor with the example code and run it once. */
function openTryit(code) {
  lastFocus = document.activeElement;
  runnable = code;
  codeArea.value = code;
  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
  run();
  codeArea.focus();
}

/* Close the editor, allow page scrolling again, and return focus. */
function closeTryit() {
  overlay.hidden = true;
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}

/* ---------- Editor buttons ---------- */

/* Run: use the current text, and store it as the new starting text. */
document.getElementById('runBtn').addEventListener('click', () => {
  runnable = codeArea.value;
  run();
});
/* Close, Reset (back to the first text) and New tab (open alone). */
document.getElementById('closeBtn').addEventListener('click', closeTryit);
document.getElementById('resetBtn').addEventListener('click', () => {
  codeArea.value = runnable;
  run();
});
document.getElementById('newTabBtn').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([toRunnable(codeArea.value)], { type: 'text/html' }));
  window.open(url, '_blank', 'noopener');
  setTimeout(() => URL.revokeObjectURL(url), 60000);
});

/* A click on the dark area outside the dialog closes the editor. */
overlay.addEventListener('click', e => {
  if (e.target === overlay) closeTryit();
});

/* Keyboard: Escape closes the editor. Ctrl+Enter (or Cmd+Enter) runs. */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !overlay.hidden) closeTryit();
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !overlay.hidden) {
    e.preventDefault();
    runnable = codeArea.value;
    run();
  }
});

/* The Tab key adds two spaces in the editor instead of moving focus. */
codeArea.addEventListener('keydown', e => {
  if (e.key === 'Tab') {
    e.preventDefault();
    const start = codeArea.selectionStart;
    codeArea.value = codeArea.value.slice(0, start) + '  ' + codeArea.value.slice(codeArea.selectionEnd);
    codeArea.selectionStart = codeArea.selectionEnd = start + 2;
  }
});

/* ---------- Sidebar search ----------
   Type a word: hide every page link that does not contain it,
   then hide a group heading when all of its links are hidden.
   ---------------------------------------------------------- */
searchInput.addEventListener('input', () => {
  const term = searchInput.value.trim().toLowerCase();

  document.querySelectorAll('#sidebarNav a').forEach(a => {
    const match = a.textContent.toLowerCase().includes(term);
    a.classList.toggle('hidden', term !== '' && !match);
  });

  document.querySelectorAll('#sidebarNav .nav-group-title').forEach(title => {
    let el = title.nextElementSibling;
    let any = false;
    while (el && el.tagName === 'A') {
      if (!el.classList.contains('hidden')) any = true;
      el = el.nextElementSibling;
    }
    title.classList.toggle('hidden', term !== '' && !any);
  });
});

/* Enter opens the first link that is still visible, then clears search. */
searchInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const first = navEl.querySelector('a:not(.hidden)');
    if (first) {
      location.hash = first.getAttribute('href');
      searchInput.value = '';
      searchInput.dispatchEvent(new Event('input'));
    }
  }
});

/* ---------- Mobile menu ----------
   The menu button slides the side menu in and out on small screens.
   ---------------------------------------------------------- */
menuBtn.addEventListener('click', () => {
  const open = sidebar.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

/* ---------- Material Design 2 components ----------
   Add the ripple effect to buttons and icon buttons, and turn the
   search box into a Material text field. Skip if the library did
   not load, so the site still works without it.
   ---------------------------------------------------------- */
function initMaterial() {
  if (!window.mdc) return;

  document.querySelectorAll('.mdc-button').forEach(el => {
    if (!el.mdcRipple && !el.dataset.mdcInit) {
      el.mdcRipple = new mdc.ripple.MDCRipple(el);
    }
  });

  document.querySelectorAll('.mdc-icon-button').forEach(el => {
    el.mdcRipple = new mdc.ripple.MDCRipple(el);
    el.mdcRipple.unbounded = true;
  });

  const field = document.querySelector('.mdc-text-field');
  if (field && !field.mdcTextField) {
    field.mdcTextField = new mdc.textField.MDCTextField(field);
  }
}

/* ---------- Start ---------- */
buildNav();      // draw the side menu
initMaterial();  // add ripples and the Material search field

/* Read the hash from the address and show that page.
   No hash means the first page, "intro". */
function route() {
  const id = location.hash.replace('#', '') || 'intro';
  render(id);
}

/* Each click on a menu link changes the hash, so draw the new page. */
window.addEventListener('hashchange', route);
route();
