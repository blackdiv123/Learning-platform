export interface Lesson {
  id: string;
  title: string;
  content: string;
  codeExample?: string;
  exercise?: {
    question: string;
    answer: string;
  };
}

export interface Course {
  id: string;
  title: string;
  description: string;
  color: string;
  lessons: Lesson[];
}

export const courses: Course[] = [
  {
    id: 'html-css',
    title: 'HTML & CSS',
    description: 'The language for building web pages',
    color: 'bg-green-100',
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to HTML',
        content: 'HTML is the standard markup language for Web pages. With HTML you can create your own Website.',
        codeExample: '<!DOCTYPE html>\n<html>\n<head>\n<title>Page Title</title>\n</head>\n<body>\n\n<h1>This is a Heading</h1>\n<p>This is a paragraph.</p>\n\n</body>\n</html>',
        exercise: {
          question: 'What does HTML stand for?',
          answer: 'Hyper Text Markup Language'
        }
      },
      {
        id: 'editors',
        title: 'HTML Editors',
        content: 'A simple text editor is all you need to learn HTML. Learn how to use Notepad (PC) or TextEdit (Mac).',
        codeExample: '<h1>My First Heading</h1>\n<p>My first paragraph.</p>',
      },
      {
        id: 'basic',
        title: 'HTML Basic Examples',
        content: 'In this chapter we will show some basic HTML examples. Don\'t worry if we use tags you have not learned yet.',
        codeExample: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
      },
      {
        id: 'elements',
        title: 'HTML Elements',
        content: 'An HTML element is defined by a start tag, some content, and an end tag.',
        codeExample: '<h1>My First Heading</h1>\n<p>My first paragraph.</p>',
      },
      {
        id: 'attributes',
        title: 'HTML Attributes',
        content: 'Attributes provide additional information about HTML elements.',
        codeExample: '<a href="https://www.google.com">This is a link</a>',
      },
      {
        id: 'headings',
        title: 'HTML Headings',
        content: 'HTML headings are defined with the <h1> to <h6> tags.',
        codeExample: '<h1>Heading 1</h1>\n<h2>Heading 2</h2>\n<h3>Heading 3</h3>\n<h4>Heading 4</h4>\n<h5>Heading 5</h5>\n<h6>Heading 6</h6>',
        exercise: {
          question: 'Which HTML tag is used for the largest heading?',
          answer: 'h1'
        }
      },
      {
        id: 'paragraphs',
        title: 'HTML Paragraphs',
        content: 'The HTML <p> element defines a paragraph.',
        codeExample: '<p>This is a paragraph.</p>\n<p>This is another paragraph.</p>',
        exercise: {
          question: 'What is the tag for a paragraph?',
          answer: 'p'
        }
      },
      {
        id: 'styles',
        title: 'HTML Styles',
        content: 'The HTML style attribute is used to add styles to an element, such as color, font, size, and more.',
        codeExample: '<p style="color:red;">I am red</p>\n<p style="color:blue;">I am blue</p>\n<p style="font-size:50px;">I am big</p>',
        exercise: {
          question: 'Which attribute is used to add inline styles?',
          answer: 'style'
        }
      },
      {
        id: 'formatting',
        title: 'HTML Text Formatting',
        content: 'HTML contains several elements for defining text with a special meaning.',
        codeExample: '<b>This text is bold</b>\n<i>This text is italic</i>\n<sub>This is subscript</sub>\n<sup>This is superscript</sup>',
      },
      {
        id: 'quotations',
        title: 'HTML Quotation and Citation Elements',
        content: 'In this chapter we will go through the <blockquote>, <q>, <abbr>, <address>, <cite>, and <bdo> HTML elements.',
        codeExample: '<p>Here is a quote from WWF\'s website:</p>\n<blockquote cite="http://www.worldwildlife.org/who/index.html">\nFor 50 years, WWF has been protecting the future of nature.\n</blockquote>',
      },
      {
        id: 'comments',
        title: 'HTML Comments',
        content: 'HTML comments are not displayed in the browser, but they can help document your HTML source code.',
        codeExample: '<!-- This is a comment -->\n<p>This is a paragraph.</p>',
      },
      {
        id: 'colors',
        title: 'HTML Colors',
        content: 'HTML colors are specified with predefined color names, or with RGB, HEX, HSL, RGBA, or HSLA values.',
        codeExample: '<h1 style="background-color:Tomato;">Tomato</h1>\n<h1 style="background-color:Orange;">Orange</h1>\n<h1 style="background-color:DodgerBlue;">DodgerBlue</h1>',
      },
      {
        id: 'css-intro',
        title: 'CSS Introduction',
        content: 'CSS is the language we use to style an HTML document. CSS describes how HTML elements should be displayed.',
        codeExample: 'body {\n  background-color: lightblue;\n}\n\nh1 {\n  color: white;\n  text-align: center;\n}\n\np {\n  font-family: verdana;\n  font-size: 20px;\n}',
      },
      {
        id: 'links',
        title: 'HTML Links',
        content: 'HTML links are hyperlinks. You can click on a link and jump to another document.',
        codeExample: '<a href="url">link text</a>',
      },
      {
        id: 'images',
        title: 'HTML Images',
        content: 'Images can improve the design and the appearance of a web page.',
        codeExample: '<img src="img_girl.jpg" alt="Girl in a jacket" width="500" height="600">',
      },
      {
        id: 'tables',
        title: 'HTML Tables',
        content: 'HTML tables allow web developers to arrange data into rows and columns.',
        codeExample: '<table>\n  <tr>\n    <th>Company</th>\n    <th>Contact</th>\n    <th>Country</th>\n  </tr>\n  <tr>\n    <td>Alfreds Futterkiste</td>\n    <td>Maria Anders</td>\n    <td>Germany</td>\n  </tr>\n</table>',
      },
      {
        id: 'lists',
        title: 'HTML Lists',
        content: 'HTML lists allow web developers to group a set of related items in lists.',
        codeExample: '<ul>\n  <li>Coffee</li>\n  <li>Tea</li>\n  <li>Milk</li>\n</ul>',
      },
      {
        id: 'blocks',
        title: 'HTML Block and Inline Elements',
        content: 'Every HTML element has a default display value, depending on what type of element it is.',
        codeExample: '<div>This is a block element</div>\n<span>This is an inline element</span>',
      },
      {
        id: 'classes',
        title: 'HTML Classes',
        content: 'The HTML class attribute is used to specify a class for an HTML element.',
        codeExample: '<div class="city">\n  <h2>London</h2>\n  <p>London is the capital of England.</p>\n</div>',
      },
      {
        id: 'id',
        title: 'HTML Id',
        content: 'The HTML id attribute is used to specify a unique id for an HTML element.',
        codeExample: '<h1 id="myHeader">My Header</h1>',
      },
      {
        id: 'iframes',
        title: 'HTML Iframes',
        content: 'An HTML iframe is used to display a web page within a web page.',
        codeExample: '<iframe src="demo_iframe.htm" height="200" width="300" title="Iframe Example"></iframe>',
      },
      {
        id: 'javascript-html',
        title: 'HTML JavaScript',
        content: 'JavaScript makes HTML pages more dynamic and interactive.',
        codeExample: '<button type="button" onclick="document.getElementById(\'demo\').innerHTML = Date()">\nClick me to display Date and Time.</button>\n\n<p id="demo"></p>',
      },
      {
        id: 'filepaths',
        title: 'HTML File Paths',
        content: 'A file path describes the location of a file in a website\'s folder structure.',
        codeExample: '<img src="picture.jpg">\n<img src="images/picture.jpg">\n<img src="/images/picture.jpg">\n<img src="../picture.jpg">',
      },
      {
        id: 'head',
        title: 'HTML Head',
        content: 'The HTML <head> element is a container for metadata (data about data) and is placed between the <html> tag and the <body> tag.',
        codeExample: '<head>\n  <title>My Title</title>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n</head>',
      },
      {
        id: 'layout',
        title: 'HTML Layout',
        content: 'Websites often display content in multiple columns (like a magazine or newspaper).',
        codeExample: '<header>\n  <h2>Cities</h2>\n</header>\n\n<section>\n  <nav>\n    <ul>\n      <li><a href="#">London</a></li>\n      <li><a href="#">Paris</a></li>\n      <li><a href="#">Tokyo</a></li>\n    </ul>\n  </nav>\n  \n  <article>\n    <h1>London</h1>\n    <p>London is the capital city of England.</p>\n  </article>\n</section>\n\n<footer>\n  <p>Footer</p>\n</footer>',
      },
      {
        id: 'responsive',
        title: 'HTML Responsive',
        content: 'Responsive Web Design is about creating web pages that look good on all devices!',
        codeExample: '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
      },
      {
        id: 'computercode',
        title: 'HTML Computer Code Elements',
        content: 'HTML contains several elements for programming/computer code output.',
        codeExample: '<code>\nx = 5;\ny = 6;\nz = x + y;\n</code>',
      },
      {
        id: 'semantic',
        title: 'HTML Semantic Elements',
        content: 'Semantic elements = elements with a meaning.',
        codeExample: '<article>\n<aside>\n<details>\n<figcaption>\n<figure>\n<footer>\n<header>\n<main>\n<mark>\n<nav>\n<section>\n<summary>\n<time>',
      },
      {
        id: 'entities',
        title: 'HTML Entities',
        content: 'Reserved characters in HTML must be replaced with HTML entities.',
        codeExample: '<p>I will display &euro;</p>\n<p>I will display &#8364;</p>\n<p>I will display &#x20AC;</p>',
      },
      {
        id: 'symbols',
        title: 'HTML Symbols',
        content: 'HTML entities for mathematical symbols, Greek letters, and other symbols.',
        codeExample: '<p>I will display &forall;</p>\n<p>I will display &part;</p>\n<p>I will display &exist;</p>',
      },
      {
        id: 'emojis',
        title: 'HTML Emojis',
        content: 'Emojis are also characters from the UTF-8 alphabet.',
        codeExample: '<p style="font-size:48px;">\n&#128512; &#128516; &#128525; &#128151;\n</p>',
      },
      {
        id: 'charset',
        title: 'HTML Charset',
        content: 'To display an HTML page correctly, a web browser must know the character set used in the page.',
        codeExample: '<meta charset="UTF-8">',
      },
      {
        id: 'urlencode',
        title: 'HTML URL Encode',
        content: 'URLs can only be sent over the Internet using the ASCII character-set.',
        codeExample: 'https://www.w3schools.com/html/default.asp',
      },
      {
        id: 'forms',
        title: 'HTML Forms',
        content: 'An HTML form is used to collect user input. The user input is most often sent to a server for processing.',
        codeExample: '<form action="/action_page.php">\n  <label for="fname">First name:</label><br>\n  <input type="text" id="fname" name="fname" value="John"><br>\n  <label for="lname">Last name:</label><br>\n  <input type="text" id="lname" name="lname" value="Doe"><br><br>\n  <input type="submit" value="Submit">\n</form>',
      },
      {
        id: 'form-elements',
        title: 'HTML Form Elements',
        content: 'This chapter describes all the different HTML form elements.',
        codeExample: '<input>\n<label>\n<select>\n<textarea>\n<button>\n<fieldset>\n<legend>\n<datalist>\n<output>\n<option>\n<optgroup>',
      },
      {
        id: 'input-types',
        title: 'HTML Input Types',
        content: 'This chapter describes the different types for the HTML <input> element.',
        codeExample: '<input type="button">\n<input type="checkbox">\n<input type="color">\n<input type="date">\n<input type="datetime-local">\n<input type="email">\n<input type="file">\n<input type="hidden">\n<input type="image">\n<input type="month">\n<input type="number">\n<input type="password">\n<input type="radio">\n<input type="range">\n<input type="reset">\n<input type="search">\n<input type="submit">\n<input type="tel">\n<input type="text">\n<input type="time">\n<input type="url">\n<input type="week">',
      },
      {
        id: 'input-attributes',
        title: 'HTML Input Attributes',
        content: 'This chapter describes the different attributes for the HTML <input> element.',
        codeExample: '<input type="text" id="fname" name="fname" value="John" readonly>\n<input type="text" id="lname" name="lname" value="Doe" disabled>',
      },
      {
        id: 'css-selectors',
        title: 'CSS Selectors',
        content: 'A CSS selector selects the HTML element(s) you want to style.',
        codeExample: 'p {\n  text-align: center;\n  color: red;\n}',
      },
      {
        id: 'css-howto',
        title: 'CSS How To',
        content: 'When a browser reads a style sheet, it will format the HTML document according to the information in the style sheet.',
        codeExample: '<link rel="stylesheet" href="mystyle.css">',
      },
      {
        id: 'css-comments',
        title: 'CSS Comments',
        content: 'CSS comments are not displayed in the browser, but they can help document your source code.',
        codeExample: '/* This is a single-line comment */\np {\n  color: red;\n}',
      },
      {
        id: 'css-colors',
        title: 'CSS Colors',
        content: 'Colors are specified using predefined color names, or RGB, HEX, HSL, RGBA, HSLA values.',
        codeExample: 'h1 {\n  color: Tomato;\n}',
      },
      {
        id: 'css-backgrounds',
        title: 'CSS Backgrounds',
        content: 'The CSS background properties are used to add background effects for elements.',
        codeExample: 'body {\n  background-color: lightblue;\n}',
      },
      {
        id: 'css-borders',
        title: 'CSS Borders',
        content: 'The CSS border properties allow you to specify the style, width, and color of an element\'s border.',
        codeExample: 'p {\n  border: 2px solid powderblue;\n}',
      },
      {
        id: 'css-margins',
        title: 'CSS Margins',
        content: 'Margins are used to create space around elements, outside of any defined borders.',
        codeExample: 'p {\n  margin: 70px;\n}',
      },
      {
        id: 'css-padding',
        title: 'CSS Padding',
        content: 'Padding is used to create space around an element\'s content, inside of any defined borders.',
        codeExample: 'div {\n  padding: 70px;\n}',
      },
      {
        id: 'css-height-width',
        title: 'CSS Height and Width',
        content: 'The height and width properties are used to set the height and width of an element.',
        codeExample: 'div {\n  height: 200px;\n  width: 50%;\n}',
      },
      {
        id: 'css-boxmodel',
        title: 'CSS Box Model',
        content: 'All HTML elements can be considered as boxes.',
        codeExample: 'div {\n  width: 300px;\n  border: 15px solid green;\n  padding: 50px;\n  margin: 20px;\n}',
      },
      {
        id: 'css-outline',
        title: 'CSS Outline',
        content: 'An outline is a line that is drawn around elements, OUTSIDE the borders, to make the element "stand out".',
        codeExample: 'p {\n  border: 2px solid black;\n  outline: 5px solid red;\n}',
      },
      {
        id: 'css-text',
        title: 'CSS Text',
        content: 'This chapter is about the CSS text properties.',
        codeExample: 'body {\n  color: blue;\n}\n\nh1 {\n  color: green;\n}',
      },
      {
        id: 'css-fonts',
        title: 'CSS Fonts',
        content: 'Choosing the right font has a huge impact on how the readers experience a website.',
        codeExample: '.p1 {\n  font-family: "Times New Roman", Times, serif;\n}',
      },
      {
        id: 'css-icons',
        title: 'CSS Icons',
        content: 'How to add icons to your HTML page.',
        codeExample: '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">',
      },
      {
        id: 'css-links',
        title: 'CSS Links',
        content: 'With CSS, links can be styled in many different ways.',
        codeExample: 'a:link {\n  color: red;\n}',
      },
      {
        id: 'css-lists',
        title: 'CSS Lists',
        content: 'The CSS list properties allow you to set different list item markers for ordered lists, unordered lists, and set an image as the list item marker.',
        codeExample: 'ul.a {\n  list-style-type: circle;\n}',
      },
      {
        id: 'css-tables',
        title: 'CSS Tables',
        content: 'The look of an HTML table can be greatly improved with CSS.',
        codeExample: '#customers {\n  font-family: Arial, Helvetica, sans-serif;\n  border-collapse: collapse;\n  width: 100%;\n}',
      },
      {
        id: 'css-display',
        title: 'CSS Display',
        content: 'The display property is the most important CSS property for controlling layout.',
        codeExample: 'li {\n  display: inline;\n}',
      },
      {
        id: 'css-max-width',
        title: 'CSS Max-width',
        content: 'Using width, max-width and margin: auto.',
        codeExample: 'div.ex1 {\n  width: 500px;\n  margin: auto;\n  border: 3px solid #73AD21;\n}',
      },
      {
        id: 'css-position',
        title: 'CSS Position',
        content: 'The position property specifies the type of positioning method used for an element.',
        codeExample: 'div.static {\n  position: static;\n  border: 3px solid #73AD21;\n}',
      },
      {
        id: 'css-z-index',
        title: 'CSS Z-index',
        content: 'The z-index property specifies the stack order of an element.',
        codeExample: 'img {\n  position: absolute;\n  left: 0px;\n  top: 0px;\n  z-index: -1;\n}',
      },
      {
        id: 'css-overflow',
        title: 'CSS Overflow',
        content: 'The CSS overflow property controls what happens to content that is too big to fit into an area.',
        codeExample: 'div {\n  background-color: #eee;\n  width: 200px;\n  height: 100px;\n  border: 1px dotted black;\n  overflow: scroll;\n}',
      },
      {
        id: 'css-float',
        title: 'CSS Float',
        content: 'The CSS float property specifies how an element should float.',
        codeExample: 'img {\n  float: right;\n}',
      },
      {
        id: 'css-inline-block',
        title: 'CSS Inline-block',
        content: 'Compared to display: inline, the major difference is that display: inline-block allows to set a width and height on the element.',
        codeExample: 'span.a {\n  display: inline-block;\n  width: 100px;\n  height: 100px;\n  padding: 5px;\n  border: 1px solid blue;    \n  background-color: yellow; \n}',
      },
      {
        id: 'css-align',
        title: 'CSS Align',
        content: 'To horizontally center a block element (like <div>), use margin: auto;.',
        codeExample: '.center {\n  margin: auto;\n  width: 50%;\n  border: 3px solid green;\n  padding: 10px;\n}',
      },
      {
        id: 'css-combinators',
        title: 'CSS Combinators',
        content: 'A combinator is something that explains the relationship between the selectors.',
        codeExample: 'div p {\n  background-color: yellow;\n}',
      },
      {
        id: 'css-pseudo-classes',
        title: 'CSS Pseudo-classes',
        content: 'A pseudo-class is used to define a special state of an element.',
        codeExample: 'a:hover {\n  color: hotpink;\n}',
      },
      {
        id: 'css-pseudo-elements',
        title: 'CSS Pseudo-elements',
        content: 'A CSS pseudo-element is used to style specified parts of an element.',
        codeExample: 'p::first-line {\n  color: #ff0000;\n  font-variant: small-caps;\n}',
      },
      {
        id: 'css-opacity',
        title: 'CSS Opacity',
        content: 'The opacity property specifies the opacity/transparency of an element.',
        codeExample: 'img {\n  opacity: 0.5;\n}',
      },
      {
        id: 'css-navigation-bar',
        title: 'CSS Navigation Bar',
        content: 'Having easy-to-use navigation is important for any web site.',
        codeExample: 'ul {\n  list-style-type: none;\n  margin: 0;\n  padding: 0;\n}',
      },
      {
        id: 'css-dropdowns',
        title: 'CSS Dropdowns',
        content: 'Create a hoverable dropdown with CSS.',
        codeExample: '.dropdown {\n  position: relative;\n  display: inline-block;\n}\n\n.dropdown-content {\n  display: none;\n  position: absolute;\n  background-color: #f9f9f9;\n  min-width: 160px;\n  box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);\n  padding: 12px 16px;\n  z-index: 1;\n}\n\n.dropdown:hover .dropdown-content {\n  display: block;\n}',
      },
      {
        id: 'css-image-gallery',
        title: 'CSS Image Gallery',
        content: 'CSS can be used to create an image gallery.',
        codeExample: 'div.gallery {\n  margin: 5px;\n  border: 1px solid #ccc;\n  float: left;\n  width: 180px;\n}',
      },
      {
        id: 'css-image-sprites',
        title: 'CSS Image Sprites',
        content: 'An image sprite is a collection of images put into a single image.',
        codeExample: '#home {\n  width: 46px;\n  height: 44px;\n  background: url(img_navsprites.gif) 0 0;\n}',
      },
      {
        id: 'css-attr-selectors',
        title: 'CSS Attribute Selectors',
        content: 'Style HTML elements with specific attributes.',
        codeExample: 'a[target] {\n  background-color: yellow;\n}',
      },
      {
        id: 'css-forms',
        title: 'CSS Forms',
        content: 'The look of an HTML form can be greatly improved with CSS.',
        codeExample: 'input[type=text] {\n  width: 100%;\n  padding: 12px 20px;\n  margin: 8px 0;\n  box-sizing: border-box;\n}',
      },
      {
        id: 'css-counters',
        title: 'CSS Counters',
        content: 'CSS counters are "variables" maintained by CSS whose values can be incremented by CSS rules.',
        codeExample: 'body {\n  counter-reset: section;\n}\n\nh2::before {\n  counter-increment: section;\n  content: "Section " counter(section) ": ";\n}',
      },
      {
        id: 'css-website-layout',
        title: 'CSS Website Layout',
        content: 'A website layout is the way a website is displayed on a screen.',
        codeExample: '.header {\n  background-color: #f1f1f1;\n  text-align: center;\n  padding: 20px;\n}',
      },
      {
        id: 'css-units',
        title: 'CSS Units',
        content: 'CSS has several different units for expressing a length.',
        codeExample: 'h1 {\n  font-size: 2.5em;\n}',
      },
      {
        id: 'css-specificity',
        title: 'CSS Specificity',
        content: 'If there are two or more conflicting CSS rules that point to the same element, the browser follows some rules to determine which one is most specific.',
        codeExample: 'p { color: red; }\n.test { color: green; }',
      },
      {
        id: 'css-important',
        title: 'CSS !important',
        content: 'The !important rule in CSS is used to add more importance to a property/value than normal.',
        codeExample: '#myid {\n  background-color: blue !important;\n}',
      },
      {
        id: 'css-math-functions',
        title: 'CSS Math Functions',
        content: 'The CSS math functions allow mathematical expressions to be used as property values.',
        codeExample: '#div1 {\n  width: calc(100% - 100px);\n}',
      },
      {
        id: 'css-rounded-corners',
        title: 'CSS Rounded Corners',
        content: 'With the CSS border-radius property, you can give any element "rounded corners"!',
        codeExample: '#rcorners1 {\n  border-radius: 25px;\n  background: #73AD21;\n  padding: 20px; \n  width: 200px;\n  height: 150px;  \n}',
      },
      {
        id: 'css-border-images',
        title: 'CSS Border Images',
        content: 'The CSS border-image property allows you to specify an image to be used instead of the normal border around an element.',
        codeExample: '#borderimg {\n  border: 10px solid transparent;\n  padding: 15px;\n  border-image: url(border.png) 30 stretch;\n}',
      },
      {
        id: 'css-multi-backgrounds',
        title: 'CSS Multiple Backgrounds',
        content: 'CSS allows you to add multiple background images for an element, through the background-image property.',
        codeExample: '#example1 {\n  background-image: url(img_flwr.gif), url(paper.gif);\n  background-position: right bottom, left top;\n  background-repeat: no-repeat, repeat;\n}',
      },
      {
        id: 'css-colors-advanced',
        title: 'CSS Colors Advanced',
        content: 'CSS supports color names, RGB, HEX, HSL, RGBA, HSLA values.',
        codeExample: '#p1 {background-color: rgba(255, 0, 0, 0.3);}',
      },
      {
        id: 'css-gradients',
        title: 'CSS Gradients',
        content: 'CSS gradients let you display smooth transitions between two or more specified colors.',
        codeExample: '#grad1 {\n  background-image: linear-gradient(red, yellow);\n}',
      },
      {
        id: 'css-shadows',
        title: 'CSS Shadows',
        content: 'With CSS you can add shadow to text and to elements.',
        codeExample: 'h1 {\n  text-shadow: 2px 2px #ff0000;\n}',
      },
      {
        id: 'css-text-effects',
        title: 'CSS Text Effects',
        content: 'In this chapter you will learn about the following text properties: text-overflow, word-wrap, word-break, writing-mode.',
        codeExample: 'p.test1 {\n  white-space: nowrap; \n  width: 200px; \n  border: 1px solid #000000;\n  overflow: hidden;\n  text-overflow: clip;\n}',
      },
      {
        id: 'css-web-fonts',
        title: 'CSS Web Fonts',
        content: 'Web fonts allow Web designers to use fonts that are not installed on the user\'s computer.',
        codeExample: '@font-face {\n  font-family: myFirstFont;\n  src: url(sansation_light.woff);\n}',
      },
      {
        id: 'css-2d-transforms',
        title: 'CSS 2D Transforms',
        content: 'CSS transforms allow you to move, rotate, scale, and skew elements.',
        codeExample: 'div {\n  transform: rotate(20deg);\n}',
      },
      {
        id: 'css-3d-transforms',
        title: 'CSS 3D Transforms',
        content: 'CSS also supports 3D transformations.',
        codeExample: 'div {\n  transform: rotateY(150deg);\n}',
      },
      {
        id: 'css-transitions',
        title: 'CSS Transitions',
        content: 'CSS transitions allows you to change property values smoothly, over a given duration.',
        codeExample: 'div {\n  width: 100px;\n  height: 100px;\n  background: red;\n  transition: width 2s;\n}\n\ndiv:hover {\n  width: 300px;\n}',
      },
      {
        id: 'css-animations',
        title: 'CSS Animations',
        content: 'CSS allows animation of HTML elements without using JavaScript or Flash!',
        codeExample: '@keyframes example {\n  from {background-color: red;}\n  to {background-color: yellow;}\n}\n\ndiv {\n  width: 100px;\n  height: 100px;\n  background-color: red;\n  animation-name: example;\n  animation-duration: 4s;\n}',
      },
      {
        id: 'css-tooltips',
        title: 'CSS Tooltips',
        content: 'A tooltip is often used when a user moves the mouse pointer over an element, which will give more information about that element.',
        codeExample: '.tooltip {\n  position: relative;\n  display: inline-block;\n  border-bottom: 1px dotted black;\n}',
      },
      {
        id: 'css-image-styling',
        title: 'CSS Image Styling',
        content: 'Learn how to style images with CSS.',
        codeExample: 'img {\n  border-radius: 8px;\n}',
      },
      {
        id: 'css-object-fit',
        title: 'CSS Object-fit',
        content: 'The CSS object-fit property is used to specify how an <img> or <video> should be resized to fit its container.',
        codeExample: '.container {\n  width: 200px;\n  height: 400px;\n  object-fit: cover;\n}',
      },
      {
        id: 'css-object-position',
        title: 'CSS Object-position',
        content: 'The CSS object-position property is used together with object-fit to specify how an <img> or <video> should be positioned with x/y coordinates inside its own content box.',
        codeExample: 'img {\n  width: 200px;\n  height: 400px;\n  object-fit: cover;\n  object-position: 5% 10%;\n}',
      },
      {
        id: 'css-masking',
        title: 'CSS Masking',
        content: 'With CSS masking you create a mask layer to place over an element to partially or fully hide portions of the element.',
        codeExample: '.mask1 {\n  -webkit-mask-image: url(w3logo.png);\n  mask-image: url(w3logo.png);\n  -webkit-mask-repeat: no-repeat;\n  mask-repeat: no-repeat;\n}',
      },
      {
        id: 'css-buttons',
        title: 'CSS Buttons',
        content: 'Style buttons with CSS.',
        codeExample: '.button {\n  background-color: #4CAF50; /* Green */\n  border: none;\n  color: white;\n  padding: 15px 32px;\n  text-align: center;\n  text-decoration: none;\n  display: inline-block;\n  font-size: 16px;\n}',
      },
      {
        id: 'css-pagination',
        title: 'CSS Pagination',
        content: 'If you have a web site with lots of pages, you may wish to add some sort of pagination to each page.',
        codeExample: '.pagination {\n  display: inline-block;\n}\n\n.pagination a {\n  color: black;\n  float: left;\n  padding: 8px 16px;\n  text-decoration: none;\n}',
      },
      {
        id: 'css-multiple-columns',
        title: 'CSS Multiple Columns',
        content: 'The CSS multi-column layout allows easy definition of multiple columns of text - just like in newspapers.',
        codeExample: '.newspaper {\n  column-count: 3;\n}',
      },
      {
        id: 'css-user-interface',
        title: 'CSS User Interface',
        content: 'In this chapter you will learn about the following user interface properties: resize, outline-offset, appearance.',
        codeExample: 'div {\n  resize: both;\n  overflow: auto;\n}',
      },
      {
        id: 'css-variables',
        title: 'CSS Variables',
        content: 'The var() function is used to insert the value of a CSS variable.',
        codeExample: ':root {\n  --main-bg-color: coral;\n}\n\n#div1 {\n  background-color: var(--main-bg-color);\n}',
      },
      {
        id: 'css-box-sizing',
        title: 'CSS Box Sizing',
        content: 'The CSS box-sizing property allows us to include the padding and border in an element\'s total width and height.',
        codeExample: '* {\n  box-sizing: border-box;\n}',
      },
      {
        id: 'css-flexbox',
        title: 'CSS Flexbox',
        content: 'Flexbox is a one-dimensional layout method for arranging items in rows or columns.',
        codeExample: '.container {\n  display: flex;\n  flex-wrap: wrap;\n  background-color: DodgerBlue;\n}',
      },
      {
        id: 'css-grid',
        title: 'CSS Grid',
        content: 'The CSS Grid Layout Module offers a grid-based layout system, with rows and columns, making it easier to design web pages without having to use floats and positioning.',
        codeExample: '.grid-container {\n  display: grid;\n  grid-template-columns: auto auto auto;\n  background-color: #2196F3;\n  padding: 10px;\n}',
      },
      {
        id: 'css-media-queries',
        title: 'CSS Media Queries',
        content: 'Media query is a CSS technique introduced in CSS3. It uses the @media rule to include a block of CSS properties only if a certain condition is true.',
        codeExample: '@media only screen and (max-width: 600px) {\n  body {\n    background-color: lightblue;\n  }\n}',
      },
      {
        id: 'html-media',
        title: 'HTML Media',
        content: 'Multimedia on the web is sound, music, videos, movies, and animations.',
        codeExample: '<video width="320" height="240" controls>\n  <source src="movie.mp4" type="video/mp4">\n  Your browser does not support the video tag.\n</video>',
      },
      {
        id: 'html-video',
        title: 'HTML Video',
        content: 'The HTML <video> element is used to show a video on a web page.',
        codeExample: '<video width="400" controls>\n  <source src="mov_bbb.mp4" type="video/mp4">\n  <source src="mov_bbb.ogg" type="video/ogg">\n  Your browser does not support HTML video.\n</video>',
      },
      {
        id: 'html-audio',
        title: 'HTML Audio',
        content: 'The HTML <audio> element is used to play an audio file on a web page.',
        codeExample: '<audio controls>\n  <source src="horse.ogg" type="audio/ogg">\n  <source src="horse.mp3" type="audio/mpeg">\n  Your browser does not support the audio element.\n</audio>',
      },
      {
        id: 'html-plugins',
        title: 'HTML Plugins',
        content: 'Plugins are computer programs that extend the standard functionality of a web browser.',
        codeExample: '<object data="horse.wav"></object>\n<embed src="horse.wav">',
      },
      {
        id: 'html-youtube',
        title: 'HTML YouTube',
        content: 'The easiest way to play videos in HTML, is to use YouTube.',
        codeExample: '<iframe width="420" height="315"\nsrc="https://www.youtube.com/embed/tgbNymZ7vqY">\n</iframe>',
      },
      {
        id: 'html-geolocation',
        title: 'HTML Geolocation',
        content: 'The HTML Geolocation API is used to locate a user\'s position.',
        codeExample: 'var x = document.getElementById("demo");\nfunction getLocation() {\n  if (navigator.geolocation) {\n    navigator.geolocation.getCurrentPosition(showPosition);\n  } else {\n    x.innerHTML = "Geolocation is not supported by this browser.";\n  }\n}',
      },
      {
        id: 'html-drag-drop',
        title: 'HTML Drag and Drop',
        content: 'Drag and drop is a very common feature. It is when you "grab" an object and drag it to a different location.',
        codeExample: '<div id="div1" ondrop="drop(event)" ondragover="allowDrop(event)"></div>\n<img id="drag1" src="img_logo.gif" draggable="true" ondragstart="drag(event)">',
      },
      {
        id: 'html-web-storage',
        title: 'HTML Web Storage',
        content: 'With web storage, web applications can store data locally within the user\'s browser.',
        codeExample: '// Store\nlocalStorage.setItem("lastname", "Smith");\n// Retrieve\ndocument.getElementById("result").innerHTML = localStorage.getItem("lastname");',
      },
      {
        id: 'html-web-workers',
        title: 'HTML Web Workers',
        content: 'A web worker is a JavaScript running in the background, without affecting the performance of the page.',
        codeExample: 'var i = 0;\nfunction timedCount() {\n  i = i + 1;\n  postMessage(i);\n  setTimeout("timedCount()",500);\n}\ntimedCount();',
      },
      {
        id: 'html-sse',
        title: 'HTML SSE',
        content: 'Server-Sent Events (SSE) allow a web page to get updates from a server.',
        codeExample: 'var source = new EventSource("demo_sse.php");\nsource.onmessage = function(event) {\n  document.getElementById("result").innerHTML += event.data + "<br>";\n};',
      }
    ]
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    description: 'The language for programming web pages',
    color: 'bg-yellow-100',
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to JavaScript',
        content: 'JavaScript is the world\'s most popular programming language. JavaScript is the programming language of the Web.',
        codeExample: 'function sayHello() {\n  console.log("Hello, World!");\n}\nsayHello();',
      },
      {
        id: 'where-to',
        title: 'JavaScript Where To',
        content: 'In HTML, JavaScript code is inserted between <script> and </script> tags.',
        codeExample: '<script>\ndocument.getElementById("demo").innerHTML = "My First JavaScript";\n</script>',
      },
      {
        id: 'output',
        title: 'JavaScript Output',
        content: 'JavaScript can "display" data in different ways: Writing into an HTML element, using innerHTML. Writing into the HTML output using document.write(). Writing into an alert box, using window.alert(). Writing into the browser console, using console.log().',
        codeExample: 'document.getElementById("demo").innerHTML = 5 + 6;\ndocument.write(5 + 6);\nwindow.alert(5 + 6);\nconsole.log(5 + 6);',
      },
      {
        id: 'statements',
        title: 'JavaScript Statements',
        content: 'A computer program is a list of "instructions" to be "executed" by a computer. In a programming language, these programming instructions are called statements.',
        codeExample: 'let x, y, z;    // Statement 1\nx = 5;          // Statement 2\ny = 6;          // Statement 3\nz = x + y;      // Statement 4',
      },
      {
        id: 'syntax',
        title: 'JavaScript Syntax',
        content: 'JavaScript syntax is the set of rules, how JavaScript programs are constructed.',
        codeExample: '// How to create variables:\nvar x;\nlet y;\n\n// How to use variables:\nx = 5;\ny = 6;\nlet z = x + y;',
      },
      {
        id: 'comments',
        title: 'JavaScript Comments',
        content: 'JavaScript comments can be used to explain JavaScript code, and to make it more readable.',
        codeExample: '// This is a single line comment\n/* This is a \nmulti-line comment */',
      },
      {
        id: 'variables',
        title: 'JavaScript Variables',
        content: 'Variables are containers for storing data (storing data values).',
        codeExample: 'var x = 5;\nvar y = 6;\nvar z = x + y;',
      },
      {
        id: 'let',
        title: 'JavaScript Let',
        content: 'The let keyword was introduced in ES6 (2015). Variables defined with let cannot be Redeclared. Variables defined with let must be Declared before use. Variables defined with let have Block Scope.',
        codeExample: 'let x = "John Doe";\nlet x = 0; // SyntaxError: \'x\' has already been declared',
      },
      {
        id: 'const',
        title: 'JavaScript Const',
        content: 'The const keyword was introduced in ES6 (2015). Variables defined with const cannot be Redeclared. Variables defined with const cannot be Reassigned. Variables defined with const have Block Scope.',
        codeExample: 'const PI = 3.141592653589793;\nPI = 3.14;      // This will give an error\nPI = PI + 10;   // This will also give an error',
      },
      {
        id: 'operators',
        title: 'JavaScript Operators',
        content: 'The assignment operator (=) assigns a value to a variable. The addition operator (+) adds numbers. The multiplication operator (*) multiplies numbers.',
        codeExample: 'let x = 5;\nlet y = 2;\nlet z = x + y;',
      },
      {
        id: 'arithmetic',
        title: 'JavaScript Arithmetic',
        content: 'Arithmetic operators perform arithmetic on numbers (literals or variables).',
        codeExample: 'let x = 100 + 50;',
      },
      {
        id: 'assignment',
        title: 'JavaScript Assignment',
        content: 'Assignment operators assign values to JavaScript variables.',
        codeExample: 'let x = 10;\nx += 5;',
      },
      {
        id: 'data-types',
        title: 'JavaScript Data Types',
        content: 'JavaScript variables can hold many data types: numbers, strings, objects and more.',
        codeExample: 'let length = 16;                               // Number\nlet lastName = "Johnson";                      // String\nlet x = {firstName:"John", lastName:"Doe"};    // Object',
      },
      {
        id: 'functions',
        title: 'JavaScript Functions',
        content: 'A JavaScript function is a block of code designed to perform a particular task.',
        codeExample: 'function myFunction(p1, p2) {\n  return p1 * p2;   // The function returns the product of p1 and p2\n}',
      },
      {
        id: 'objects',
        title: 'JavaScript Objects',
        content: 'In real life, a car is an object. A car has properties like weight and color, and methods like start and stop.',
        codeExample: 'const car = {type:"Fiat", model:"500", color:"white"};',
      },
      {
        id: 'events',
        title: 'JavaScript Events',
        content: 'HTML events are "things" that happen to HTML elements. When JavaScript is used in HTML pages, JavaScript can "react" on these events.',
        codeExample: '<button onclick="document.getElementById(\'demo\').innerHTML = Date()">The time is?</button>',
      }
    ]
  },
  {
    id: 'python',
    title: 'Python',
    description: 'A popular programming language',
    color: 'bg-blue-100',
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to Python',
        content: 'Python is a popular programming language. It was created by Guido van Rossum, and released in 1991.',
        codeExample: 'print("Hello, World!")',
      },
      {
        id: 'getstarted',
        title: 'Python Get Started',
        content: 'To check if you have python installed on a Windows PC, search in the start bar for Python or run the following on the Command Line (cmd.exe): python --version',
        codeExample: 'C:\\Users\\Your Name>python --version',
      },
      {
        id: 'syntax',
        title: 'Python Syntax',
        content: 'Python syntax can be executed by writing directly in the Command Line. Or by creating a python file on the server, using the .py file extension, and running it in the Command Line.',
        codeExample: 'print("Hello, World!")',
      },
      {
        id: 'comments',
        title: 'Python Comments',
        content: 'Comments can be used to explain Python code. Comments can be used to make the code more readable.',
        codeExample: '#This is a comment\nprint("Hello, World!")',
      },
      {
        id: 'variables',
        title: 'Python Variables',
        content: 'Variables are containers for storing data values.',
        codeExample: 'x = 5\ny = "John"\nprint(x)\nprint(y)',
      },
      {
        id: 'variable-names',
        title: 'Python Variable Names',
        content: 'A variable can have a short name (like x and y) or a more descriptive name (age, carname, total_volume).',
        codeExample: 'myvar = "John"\nmy_var = "John"\n_my_var = "John"\nmyVar = "John"\nMYVAR = "John"\nmyvar2 = "John"',
      },
      {
        id: 'assign-multiple-values',
        title: 'Python Assign Multiple Values',
        content: 'Python allows you to assign values to multiple variables in one line.',
        codeExample: 'x, y, z = "Orange", "Banana", "Cherry"\nprint(x)\nprint(y)\nprint(z)',
      },
      {
        id: 'output-variables',
        title: 'Python Output Variables',
        content: 'The Python print() function is often used to output variables.',
        codeExample: 'x = "Python is awesome"\nprint(x)',
      },
      {
        id: 'global-variables',
        title: 'Python Global Variables',
        content: 'Variables that are created outside of a function (as in all of the examples above) are known as global variables.',
        codeExample: 'x = "awesome"\n\ndef myfunc():\n  print("Python is " + x)\n\nmyfunc()',
      },
      {
        id: 'data-types',
        title: 'Python Data Types',
        content: 'In programming, data type is an important concept. Variables can store data of different types, and different types can do different things.',
        codeExample: 'x = 5    # int\ny = 2.8  # float\nz = 1j   # complex',
      },
      {
        id: 'numbers',
        title: 'Python Numbers',
        content: 'There are three numeric types in Python: int, float, complex.',
        codeExample: 'x = 1    # int\ny = 2.8  # float\nz = 1j   # complex',
      },
      {
        id: 'casting',
        title: 'Python Casting',
        content: 'There may be times when you want to specify a type on to a variable. This can be done with casting.',
        codeExample: 'x = int(1)   # x will be 1\ny = int(2.8) # y will be 2\nz = int("3") # z will be 3',
      },
      {
        id: 'strings',
        title: 'Python Strings',
        content: 'Strings in python are surrounded by either single quotation marks, or double quotation marks.',
        codeExample: 'print("Hello")\nprint(\'Hello\')',
      },
      {
        id: 'booleans',
        title: 'Python Booleans',
        content: 'Booleans represent one of two values: True or False.',
        codeExample: 'print(10 > 9)\nprint(10 == 9)\nprint(10 < 9)',
      },
      {
        id: 'operators',
        title: 'Python Operators',
        content: 'Operators are used to perform operations on variables and values.',
        codeExample: 'print(10 + 5)',
      },
      {
        id: 'lists',
        title: 'Python Lists',
        content: 'Lists are used to store multiple items in a single variable.',
        codeExample: 'mylist = ["apple", "banana", "cherry"]',
      }
    ]
  },
  {
    id: 'java',
    title: 'Java',
    description: 'A high-level, class-based, object-oriented programming language.',
    color: 'bg-orange-100',
    lessons: [
      {
        id: 'intro',
        title: 'Java Introduction',
        content: 'Java is a popular programming language, created in 1995. It is owned by Oracle, and more than 3 billion devices run Java.',
        codeExample: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello World");\n  }\n}',
        exercise: {
          question: 'What is the name of the method that is the entry point for Java applications?',
          answer: 'main'
        }
      },
      {
        id: 'variables',
        title: 'Java Variables',
        content: 'Variables are containers for storing data values.',
        codeExample: 'String name = "John";\nint myNum = 15;\nfloat myFloatNum = 5.99f;\nchar myLetter = \'D\';\nboolean myBool = true;',
      },
      {
        id: 'data-types',
        title: 'Java Data Types',
        content: 'Data types are divided into two groups: Primitive and Non-primitive.',
        codeExample: 'byte myByte = 100;\nshort myShort = 5000;\nlong myLong = 15000000000L;\ndouble myDouble = 19.99d;',
      },
      {
        id: 'operators',
        title: 'Java Operators',
        content: 'Operators are used to perform operations on variables and values.',
        codeExample: 'int x = 100 + 50;\nint y = x - 30;\nint z = x * y;',
      },
      {
        id: 'strings',
        title: 'Java Strings',
        content: 'Strings are used for storing text.',
        codeExample: 'String greeting = "Hello";\nSystem.out.println(greeting.length());\nSystem.out.println(greeting.toUpperCase());',
      },
      {
        id: 'math',
        title: 'Java Math',
        content: 'The Java Math class has many methods that allows you to perform mathematical tasks on numbers.',
        codeExample: 'Math.max(5, 10);\nMath.min(5, 10);\nMath.sqrt(64);\nMath.abs(-4.7);\nMath.random();',
      },
      {
        id: 'booleans',
        title: 'Java Booleans',
        content: 'Very often, in programming, you will need a data type that can only have one of two values, like YES / NO, ON / OFF, TRUE / FALSE.',
        codeExample: 'boolean isJavaFun = true;\nboolean isFishTasty = false;\nSystem.out.println(isJavaFun);\nSystem.out.println(isFishTasty);',
      },
      {
        id: 'if-else',
        title: 'Java If...Else',
        content: 'Java has the following conditional statements: Use if to specify a block of code to be executed, if a specified condition is true.',
        codeExample: 'if (20 > 18) {\n  System.out.println("20 is greater than 18");\n}',
      },
      {
        id: 'switch',
        title: 'Java Switch',
        content: 'Use the switch statement to select one of many code blocks to be executed.',
        codeExample: 'int day = 4;\nswitch (day) {\n  case 1: System.out.println("Monday"); break;\n  case 2: System.out.println("Tuesday"); break;\n  default: System.out.println("Looking forward to the Weekend");\n}',
      },
      {
        id: 'while-loop',
        title: 'Java While Loop',
        content: 'Loops can execute a block of code as long as a specified condition is reached.',
        codeExample: 'int i = 0;\nwhile (i < 5) {\n  System.out.println(i);\n  i++;\n}',
      },
      {
        id: 'for-loop',
        title: 'Java For Loop',
        content: 'When you know exactly how many times you want to loop through a block of code, use the for loop instead of a while loop.',
        codeExample: 'for (int i = 0; i < 5; i++) {\n  System.out.println(i);\n}',
      },
      {
        id: 'arrays',
        title: 'Java Arrays',
        content: 'Arrays are used to store multiple values in a single variable, instead of declaring separate variables for each value.',
        codeExample: 'String[] cars = {"Volvo", "BMW", "Ford", "Mazda"};\nint[] myNum = {10, 20, 30, 40};',
      },
      {
        id: 'methods',
        title: 'Java Methods',
        content: 'A method is a block of code which only runs when it is called.',
        codeExample: 'static void myMethod() {\n  System.out.println("I just got executed!");\n}\n\npublic static void main(String[] args) {\n  myMethod();\n}',
      },
      {
        id: 'classes',
        title: 'Java Classes/Objects',
        content: 'Java is an object-oriented programming language. Everything in Java is associated with classes and objects.',
        codeExample: 'public class Main {\n  int x = 5;\n\n  public static void main(String[] args) {\n    Main myObj = new Main();\n    System.out.println(myObj.x);\n  }\n}',
      }
    ]
  },
  {
    id: 'cpp',
    title: 'C++',
    description: 'A powerful general-purpose programming language.',
    color: 'bg-blue-100',
    lessons: [
      {
        id: 'intro',
        title: 'C++ Introduction',
        content: 'C++ is a cross-platform language that can be used to create high-performance applications.',
        codeExample: '#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World!";\n  return 0;\n}',
        exercise: {
          question: 'Which object is used to output text in C++?',
          answer: 'cout'
        }
      },
      {
        id: 'getstarted',
        title: 'C++ Get Started',
        content: 'To start using C++, you need two things: A text editor, like Notepad, to write C++ code. A compiler, like GCC, to translate the C++ code into a language that the computer will understand.',
        codeExample: '#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World!";\n  return 0;\n}',
      },
      {
        id: 'syntax',
        title: 'C++ Syntax',
        content: 'Let\'s break down the following code to understand it better.',
        codeExample: '#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World!";\n  return 0;\n}',
      },
      {
        id: 'output',
        title: 'C++ Output (Print Text)',
        content: 'The cout object, together with the << operator, is used to output values/print text.',
        codeExample: 'cout << "Hello World!";',
      },
      {
        id: 'newlines',
        title: 'C++ New Lines',
        content: 'To insert a new line, you can use the \\n character.',
        codeExample: 'cout << "Hello World! \\n";\ncout << "I am learning C++";',
      },
      {
        id: 'comments',
        title: 'C++ Comments',
        content: 'Comments can be used to explain C++ code, and to make it more readable.',
        codeExample: '// This is a comment\ncout << "Hello World!";',
      },
      {
        id: 'variables',
        title: 'C++ Variables',
        content: 'Variables are containers for storing data values.',
        codeExample: 'int myNum = 5;\ndouble myFloatNum = 5.99;\nchar myLetter = \'D\';\nstring myText = "Hello";\nbool myBoolean = true;',
      },
      {
        id: 'user-input',
        title: 'C++ User Input',
        content: 'You have already learned that cout is used to output (print) values. Now we will use cin to get user input.',
        codeExample: 'int x;\ncout << "Type a number: ";\ncin >> x;\ncout << "Your number is: " << x;',
      },
      {
        id: 'operators',
        title: 'C++ Operators',
        content: 'Operators are used to perform operations on variables and values.',
        codeExample: 'int x = 100 + 50;\nint y = x - 30;\nint z = x * y;',
      },
      {
        id: 'strings',
        title: 'C++ Strings',
        content: 'Strings are used for storing text.',
        codeExample: 'string greeting = "Hello";\ncout << greeting.length();\ncout << greeting[0];',
      },
      {
        id: 'math',
        title: 'C++ Math',
        content: 'C++ has many functions that allows you to perform mathematical tasks on numbers.',
        codeExample: 'cout << max(5, 10);\ncout << min(5, 10);\ncout << sqrt(64);\ncout << round(2.6);\ncout << log(2);',
      },
      {
        id: 'booleans',
        title: 'C++ Booleans',
        content: 'Very often, in programming, you will need a data type that can only have one of two values, like YES / NO, ON / OFF, TRUE / FALSE.',
        codeExample: 'bool isCodingFun = true;\nbool isFishTasty = false;\ncout << isCodingFun;\ncout << isFishTasty;',
      },
      {
        id: 'conditions',
        title: 'C++ Conditions',
        content: 'C++ supports the usual logical conditions from mathematics.',
        codeExample: 'if (20 > 18) {\n  cout << "20 is greater than 18";\n}',
      },
      {
        id: 'switch',
        title: 'C++ Switch',
        content: 'Use the switch statement to select one of many code blocks to be executed.',
        codeExample: 'int day = 4;\nswitch (day) {\n  case 1: cout << "Monday"; break;\n  case 2: cout << "Tuesday"; break;\n  default: cout << "Looking forward to the Weekend";\n}',
      },
      {
        id: 'while-loop',
        title: 'C++ While Loop',
        content: 'Loops can execute a block of code as long as a specified condition is reached.',
        codeExample: 'int i = 0;\nwhile (i < 5) {\n  cout << i << "\\n";\n  i++;\n}',
      },
      {
        id: 'for-loop',
        title: 'C++ For Loop',
        content: 'When you know exactly how many times you want to loop through a block of code, use the for loop instead of a while loop.',
        codeExample: 'for (int i = 0; i < 5; i++) {\n  cout << i << "\\n";\n}',
      },
      {
        id: 'arrays',
        title: 'C++ Arrays',
        content: 'Arrays are used to store multiple values in a single variable, instead of declaring separate variables for each value.',
        codeExample: 'string cars[4] = {"Volvo", "BMW", "Ford", "Mazda"};\nint myNum[3] = {10, 20, 30};',
      },
      {
        id: 'pointers',
        title: 'C++ Pointers',
        content: 'A pointer however, is a variable that stores the memory address as its value.',
        codeExample: 'string food = "Pizza";\nstring* ptr = &food;\ncout << food;\ncout << &food;\ncout << ptr;',
      }
    ]
  },
  {
    id: 'c',
    title: 'C',
    description: 'A general-purpose programming language that is extremely popular, simple and flexible.',
    color: 'bg-gray-100',
    lessons: [
      {
        id: 'intro',
        title: 'C Introduction',
        content: 'C is a general-purpose programming language that has been around for a long time.',
        codeExample: '#include <stdio.h>\n\nint main() {\n  printf("Hello World!");\n  return 0;\n}',
        exercise: {
          question: 'Which function is used to print text in C?',
          answer: 'printf'
        }
      },
      {
        id: 'getstarted',
        title: 'C Get Started',
        content: 'To start using C, you need two things: A text editor, like Notepad, to write C code. A compiler, like GCC, to translate the C code into a language that the computer will understand.',
        codeExample: '#include <stdio.h>\n\nint main() {\n  printf("Hello World!");\n  return 0;\n}',
      },
      {
        id: 'syntax',
        title: 'C Syntax',
        content: 'Let\'s break down the following code to understand it better.',
        codeExample: '#include <stdio.h>\n\nint main() {\n  printf("Hello World!");\n  return 0;\n}',
      },
      {
        id: 'output',
        title: 'C Output (Print Text)',
        content: 'To output values or print text in C, you can use the printf() function.',
        codeExample: 'printf("Hello World!");',
      },
      {
        id: 'newlines',
        title: 'C New Lines',
        content: 'To insert a new line, you can use the \\n character.',
        codeExample: 'printf("Hello World!\\nI am learning C.");',
      },
      {
        id: 'comments',
        title: 'C Comments',
        content: 'Comments can be used to explain C code, and to make it more readable.',
        codeExample: '// This is a comment\nprintf("Hello World!");',
      },
      {
        id: 'variables',
        title: 'C Variables',
        content: 'Variables are containers for storing data values.',
        codeExample: 'int myNum = 15;\nfloat myFloatNum = 5.99;\nchar myLetter = \'D\';',
      },
      {
        id: 'data-types',
        title: 'C Data Types',
        content: 'A variable in C must be a specified data type, and you must use a format specifier inside the printf() function to display it.',
        codeExample: 'int myNum = 5;\nfloat myFloatNum = 5.99;\ndouble myDoubleNum = 19.99;\nchar myLetter = \'D\';',
      },
      {
        id: 'constants',
        title: 'C Constants',
        content: 'When you don\'t want others (or yourself) to override existing variable values, use the const keyword.',
        codeExample: 'const int myNum = 15;\nmyNum = 10; // error',
      },
      {
        id: 'operators',
        title: 'C Operators',
        content: 'Operators are used to perform operations on variables and values.',
        codeExample: 'int x = 100 + 50;\nint y = x - 30;\nint z = x * y;',
      },
      {
        id: 'booleans',
        title: 'C Booleans',
        content: 'Very often, in programming, you will need a data type that can only have one of two values, like YES / NO, ON / OFF, TRUE / FALSE.',
        codeExample: '#include <stdbool.h>\nbool isProgrammingFun = true;\nbool isFishTasty = false;',
      },
      {
        id: 'if-else',
        title: 'C If...Else',
        content: 'C has the following conditional statements: Use if to specify a block of code to be executed, if a specified condition is true.',
        codeExample: 'if (20 > 18) {\n  printf("20 is greater than 18");\n}',
      },
      {
        id: 'switch',
        title: 'C Switch',
        content: 'Use the switch statement to select one of many code blocks to be executed.',
        codeExample: 'int day = 4;\nswitch (day) {\n  case 1: printf("Monday"); break;\n  case 2: printf("Tuesday"); break;\n  default: printf("Looking forward to the Weekend");\n}',
      },
      {
        id: 'while-loop',
        title: 'C While Loop',
        content: 'Loops can execute a block of code as long as a specified condition is reached.',
        codeExample: 'int i = 0;\nwhile (i < 5) {\n  printf("%d\\n", i);\n  i++;\n}',
      },
      {
        id: 'for-loop',
        title: 'C For Loop',
        content: 'When you know exactly how many times you want to loop through a block of code, use the for loop instead of a while loop.',
        codeExample: 'for (int i = 0; i < 5; i++) {\n  printf("%d\\n", i);\n}',
      },
      {
        id: 'arrays',
        title: 'C Arrays',
        content: 'Arrays are used to store multiple values in a single variable, instead of declaring separate variables for each value.',
        codeExample: 'int myNumbers[] = {25, 50, 75, 100};\nprintf("%d", myNumbers[0]);',
      },
      {
        id: 'strings',
        title: 'C Strings',
        content: 'Strings are used for storing text/characters.',
        codeExample: 'char greetings[] = "Hello World!";\nprintf("%s", greetings);',
      },
      {
        id: 'pointers',
        title: 'C Pointers',
        content: 'A pointer is a variable that stores the memory address of another variable as its value.',
        codeExample: 'int myAge = 43;\nint* ptr = &myAge;\nprintf("%d\\n", myAge);\nprintf("%p\\n", &myAge);\nprintf("%p\\n", ptr);',
      }
    ]
  },
  {
    id: 'csharp',
    title: 'C#',
    description: 'A modern, object-oriented, and type-safe programming language.',
    color: 'bg-purple-100',
    lessons: [
      {
        id: 'intro',
        title: 'C# Introduction',
        content: 'C# is pronounced "C-Sharp". It is an object-oriented programming language created by Microsoft.',
        codeExample: 'using System;\n\nnamespace HelloWorld {\n  class Program {\n    static void Main(string[] args) {\n      Console.WriteLine("Hello World!");\n    }\n  }\n}',
        exercise: {
          question: 'Which method is used to write a line of text to the console in C#?',
          answer: 'Console.WriteLine'
        }
      },
      {
        id: 'getstarted',
        title: 'C# Get Started',
        content: 'The easiest way to get started with C#, is to use an IDE. An IDE (Integrated Development Environment) is used to edit and compile code.',
        codeExample: 'using System;\n\nnamespace HelloWorld {\n  class Program {\n    static void Main(string[] args) {\n      Console.WriteLine("Hello World!");\n    }\n  }\n}',
      },
      {
        id: 'syntax',
        title: 'C# Syntax',
        content: 'Let\'s break down the following code to understand it better.',
        codeExample: 'using System;\n\nnamespace HelloWorld {\n  class Program {\n    static void Main(string[] args) {\n      Console.WriteLine("Hello World!");\n    }\n  }\n}',
      },
      {
        id: 'output',
        title: 'C# Output',
        content: 'To output values or print text in C#, you can use the WriteLine() method.',
        codeExample: 'Console.WriteLine("Hello World!");',
      },
      {
        id: 'comments',
        title: 'C# Comments',
        content: 'Comments can be used to explain C# code, and to make it more readable.',
        codeExample: '// This is a comment\nConsole.WriteLine("Hello World!");',
      },
      {
        id: 'variables',
        title: 'C# Variables',
        content: 'Variables are containers for storing data values.',
        codeExample: 'string name = "John";\nint myNum = 15;\ndouble myDoubleNum = 5.99D;\nchar myLetter = \'D\';\nbool myBool = true;',
      },
      {
        id: 'data-types',
        title: 'C# Data Types',
        content: 'A variable in C# must be a specified data type.',
        codeExample: 'int myNum = 5;\nlong myLongNum = 15000000000L;\nfloat myFloatNum = 5.75F;\ndouble myDoubleNum = 19.99D;\nbool isCSharpFun = true;\nchar myGrade = \'B\';',
      },
      {
        id: 'type-casting',
        title: 'C# Type Casting',
        content: 'Type casting is when you assign a value of one data type to another type.',
        codeExample: 'int myInt = 9;\ndouble myDouble = myInt; // Automatic casting\n\ndouble myDouble2 = 9.78;\nint myInt2 = (int) myDouble2; // Manual casting',
      },
      {
        id: 'user-input',
        title: 'C# User Input',
        content: 'You have already learned that Console.WriteLine() is used to output (print) values. Now we will use Console.ReadLine() to get user input.',
        codeExample: 'Console.WriteLine("Enter username:");\nstring userName = Console.ReadLine();\nConsole.WriteLine("Username is: " + userName);',
      },
      {
        id: 'operators',
        title: 'C# Operators',
        content: 'Operators are used to perform operations on variables and values.',
        codeExample: 'int x = 100 + 50;\nint y = x - 30;\nint z = x * y;',
      },
      {
        id: 'math',
        title: 'C# Math',
        content: 'The C# Math class has many methods that allows you to perform mathematical tasks on numbers.',
        codeExample: 'Math.Max(5, 10);\nMath.Min(5, 10);\nMath.Sqrt(64);\nMath.Abs(-4.7);\nMath.Round(9.99);',
      },
      {
        id: 'strings',
        title: 'C# Strings',
        content: 'Strings are used for storing text.',
        codeExample: 'string greeting = "Hello";\nConsole.WriteLine(greeting.Length);\nConsole.WriteLine(greeting.ToUpper());',
      },
      {
        id: 'booleans',
        title: 'C# Booleans',
        content: 'Very often, in programming, you will need a data type that can only have one of two values, like YES / NO, ON / OFF, TRUE / FALSE.',
        codeExample: 'bool isCSharpFun = true;\nbool isFishTasty = false;\nConsole.WriteLine(isCSharpFun);\nConsole.WriteLine(isFishTasty);',
      },
      {
        id: 'if-else',
        title: 'C# If...Else',
        content: 'C# has the following conditional statements: Use if to specify a block of code to be executed, if a specified condition is true.',
        codeExample: 'if (20 > 18) {\n  Console.WriteLine("20 is greater than 18");\n}',
      },
      {
        id: 'switch',
        title: 'C# Switch',
        content: 'Use the switch statement to select one of many code blocks to be executed.',
        codeExample: 'int day = 4;\nswitch (day) {\n  case 1: Console.WriteLine("Monday"); break;\n  case 2: Console.WriteLine("Tuesday"); break;\n  default: Console.WriteLine("Looking forward to the Weekend");\n}',
      },
      {
        id: 'while-loop',
        title: 'C# While Loop',
        content: 'Loops can execute a block of code as long as a specified condition is reached.',
        codeExample: 'int i = 0;\nwhile (i < 5) {\n  Console.WriteLine(i);\n  i++;\n}',
      },
      {
        id: 'for-loop',
        title: 'C# For Loop',
        content: 'When you know exactly how many times you want to loop through a block of code, use the for loop instead of a while loop.',
        codeExample: 'for (int i = 0; i < 5; i++) {\n  Console.WriteLine(i);\n}',
      },
      {
        id: 'arrays',
        title: 'C# Arrays',
        content: 'Arrays are used to store multiple values in a single variable, instead of declaring separate variables for each value.',
        codeExample: 'string[] cars = {"Volvo", "BMW", "Ford", "Mazda"};\nint[] myNum = {10, 20, 30, 40};',
      },
      {
        id: 'methods',
        title: 'C# Methods',
        content: 'A method is a block of code which only runs when it is called.',
        codeExample: 'static void MyMethod() {\n  Console.WriteLine("I just got executed!");\n}\n\nstatic void Main(string[] args) {\n  MyMethod();\n}',
      }
    ]
  },
  {
    id: 'typescript',
    title: 'TypeScript',
    description: 'JavaScript with syntax for types. A strongly typed superset of JavaScript.',
    color: 'bg-sky-100',
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to TypeScript',
        content: 'TypeScript is a strongly typed programming language that builds on JavaScript, giving you better tooling at any scale.',
        codeExample: 'let message: string = "Hello, World!";\nconsole.log(message);',
        exercise: {
          question: 'What is the keyword used to declare a variable with a specific type in TypeScript?',
          answer: 'let'
        }
      },
      {
        id: 'basic-types',
        title: 'TypeScript Basic Types',
        content: 'TypeScript supports several basic types, such as number, string, boolean, array, and more.',
        codeExample: 'let isDone: boolean = false;\nlet decimal: number = 6;\nlet color: string = "blue";\nlet list: number[] = [1, 2, 3];',
      },
      {
        id: 'interfaces',
        title: 'TypeScript Interfaces',
        content: 'One of TypeScript\'s core principles is that type checking focuses on the shape that values have.',
        codeExample: 'interface User {\n  name: string;\n  id: number;\n}\n\nconst user: User = {\n  name: "Hayes",\n  id: 0,\n};',
      },
      {
        id: 'classes',
        title: 'TypeScript Classes',
        content: 'TypeScript offers full support for the class keyword introduced in ES6.',
        codeExample: 'class Point {\n  x: number;\n  y: number;\n}\n\nconst pt = new Point();\npt.x = 0;\npt.y = 0;',
      },
      {
        id: 'functions',
        title: 'TypeScript Functions',
        content: 'Functions are the fundamental building block of any applications in JavaScript.',
        codeExample: 'function add(x: number, y: number): number {\n  return x + y;\n}',
      }
    ]
  },
  {
    id: 'php',
    title: 'PHP',
    description: 'A popular general-purpose scripting language that is especially suited to web development.',
    color: 'bg-violet-100',
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to PHP',
        content: 'PHP is a widely-used, open source scripting language. PHP scripts are executed on the server.',
        codeExample: '<?php\necho "Hello World!";\n?>',
        exercise: {
          question: 'What does PHP stand for?',
          answer: 'PHP: Hypertext Preprocessor'
        }
      },
      {
        id: 'syntax',
        title: 'PHP Syntax',
        content: 'A PHP script can be placed anywhere in the document. A PHP script starts with <?php and ends with ?>.',
        codeExample: '<?php\n// PHP code goes here\n?>',
      },
      {
        id: 'comments',
        title: 'PHP Comments',
        content: 'Comments in PHP code are not read as part of the program. Their only purpose is to be read by someone who is looking at the code.',
        codeExample: '<?php\n// This is a single-line comment\n# This is also a single-line comment\n/* This is a multi-line comment */\n?>',
      },
      {
        id: 'variables',
        title: 'PHP Variables',
        content: 'In PHP, a variable starts with the $ sign, followed by the name of the variable.',
        codeExample: '<?php\n$txt = "Hello world!";\n$x = 5;\n$y = 10.5;\n?>',
      },
      {
        id: 'echo-print',
        title: 'PHP Echo / Print',
        content: 'echo and print are more or less the same. They are both used to output data to the screen.',
        codeExample: '<?php\necho "<h2>PHP is Fun!</h2>";\necho "Hello world!<br>";\nprint "I\'m about to learn PHP!";\n?>',
      },
      {
        id: 'data-types',
        title: 'PHP Data Types',
        content: 'Variables can store data of different types, and different data types can do different things.',
        codeExample: '<?php\n$x = "Hello world!";\n$y = 5985;\n$z = 10.365;\n$cars = array("Volvo","BMW","Toyota");\n?>',
      },
      {
        id: 'strings',
        title: 'PHP Strings',
        content: 'A string is a sequence of characters, like "Hello world!".',
        codeExample: '<?php\necho strlen("Hello world!"); // outputs 12\n?>',
      },
      {
        id: 'numbers',
        title: 'PHP Numbers',
        content: 'One thing to notice about PHP is that it provides automatic data type conversion.',
        codeExample: '<?php\n$x = 5985;\nvar_dump(is_int($x));\n?>',
      },
      {
        id: 'math',
        title: 'PHP Math',
        content: 'PHP has a set of math functions that allows you to perform mathematical tasks on numbers.',
        codeExample: '<?php\necho(pi()); // returns 3.1415926535898\n?>',
      },
      {
        id: 'constants',
        title: 'PHP Constants',
        content: 'Constants are like variables except that once they are defined they cannot be changed or undefined.',
        codeExample: '<?php\ndefine("GREETING", "Welcome to W3Schools.com!");\necho GREETING;\n?>',
      },
      {
        id: 'operators',
        title: 'PHP Operators',
        content: 'Operators are used to perform operations on variables and values.',
        codeExample: '<?php\necho 10 + 5;\n?>',
      },
      {
        id: 'if-else',
        title: 'PHP If...Else...Elseif',
        content: 'Conditional statements are used to perform different actions based on different conditions.',
        codeExample: '<?php\n$t = date("H");\nif ($t < "20") {\n  echo "Have a good day!";\n}\n?>',
      },
      {
        id: 'switch',
        title: 'PHP Switch',
        content: 'The switch statement is used to perform different actions based on different conditions.',
        codeExample: '<?php\n$favcolor = "red";\nswitch ($favcolor) {\n  case "red":\n    echo "Your favorite color is red!";\n    break;\n  default:\n    echo "Your favorite color is neither red, blue, nor green!";\n}\n?>',
      },
      {
        id: 'loops',
        title: 'PHP Loops',
        content: 'Often when you write code, you want the same block of code to run over and over again a certain number of times.',
        codeExample: '<?php\n$x = 1;\nwhile($x <= 5) {\n  echo "The number is: $x <br>";\n  $x++;\n}\n?>',
      },
      {
        id: 'functions',
        title: 'PHP Functions',
        content: 'The real power of PHP comes from its functions. PHP has more than 1000 built-in functions, and in addition you can create your own custom functions.',
        codeExample: '<?php\nfunction writeMsg() {\n  echo "Hello world!";\n}\nwriteMsg();\n?>',
      },
      {
        id: 'arrays',
        title: 'PHP Arrays',
        content: 'An array stores multiple values in one single variable.',
        codeExample: '<?php\n$cars = array("Volvo", "BMW", "Toyota");\necho "I like " . $cars[0] . ", " . $cars[1] . " and " . $cars[2] . ".";\n?>',
      }
    ]
  },
  {
    id: 'ruby',
    title: 'Ruby',
    description: 'A dynamic, open source programming language with a focus on simplicity and productivity.',
    color: 'bg-rose-100',
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to Ruby',
        content: 'Ruby is a dynamic, open source programming language with a focus on simplicity and productivity.',
        codeExample: 'puts "Hello World!"',
        exercise: {
          question: 'What is the command to print text in Ruby?',
          answer: 'puts'
        }
      },
      {
        id: 'getstarted',
        title: 'Ruby Get Started',
        content: 'To get started with Ruby, you can install it on your computer and use the irb (Interactive Ruby) tool to run Ruby code in your terminal.',
        codeExample: '$ irb\n2.7.0 :001 > puts "Hello World!"',
      },
      {
        id: 'syntax',
        title: 'Ruby Syntax',
        content: 'Ruby is a highly readable language. It uses keywords like def, end, and puts.',
        codeExample: 'def hello\n  puts "Hello World!"\nend\nhello',
      },
      {
        id: 'comments',
        title: 'Ruby Comments',
        content: 'Comments in Ruby start with the # character.',
        codeExample: '# This is a comment\nputs "Hello World!"',
      },
      {
        id: 'variables',
        title: 'Ruby Variables',
        content: 'Variables are used to store information to be referenced and manipulated in a computer program.',
        codeExample: 'name = "John"\nage = 25\nis_ruby_fun = true',
      },
      {
        id: 'data-types',
        title: 'Ruby Data Types',
        content: 'Ruby has several data types, including strings, numbers, booleans, arrays, and hashes.',
        codeExample: 'my_string = "Hello"\nmy_number = 10\nmy_array = [1, 2, 3]\nmy_hash = { "name" => "John", "age" => 25 }',
      },
      {
        id: 'strings',
        title: 'Ruby Strings',
        content: 'Strings are used for storing text. You can use single or double quotes.',
        codeExample: 'puts "Hello".length\nputs "Hello".reverse',
      },
      {
        id: 'numbers',
        title: 'Ruby Numbers',
        content: 'Ruby supports integers and floating-point numbers.',
        codeExample: 'x = 5\ny = 2.5',
      },
      {
        id: 'operators',
        title: 'Ruby Operators',
        content: 'Ruby supports standard arithmetic and logical operators.',
        codeExample: 'puts 10 + 5',
      },
      {
        id: 'if-else',
        title: 'Ruby If...Else',
        content: 'Conditional statements in Ruby use if, elsif, and else.',
        codeExample: 'if 10 > 5\n  puts "10 is greater than 5"\nend',
      },
      {
        id: 'loops',
        title: 'Ruby Loops',
        content: 'Ruby has several ways to loop, including while, until, and each.',
        codeExample: '5.times do\n  puts "Hello"\nend',
      },
      {
        id: 'methods',
        title: 'Ruby Methods',
        content: 'Methods are defined using the def keyword.',
        codeExample: 'def say_hi(name)\n  puts "Hi #{name}"\nend\nsay_hi("John")',
      },
      {
        id: 'classes',
        title: 'Ruby Classes',
        content: 'Ruby is a pure object-oriented language. Everything is an object.',
        codeExample: 'class Person\n  def initialize(name)\n    @name = name\n  end\nend',
      }
    ]
  },
  {
    id: 'go',
    title: 'Go',
    description: 'An open source programming language that makes it easy to build simple, reliable, and efficient software.',
    color: 'bg-cyan-100',
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to Go',
        content: 'Go is an open source programming language that makes it easy to build simple, reliable, and efficient software.',
        codeExample: 'package main\nimport "fmt"\n\nfunc main() {\n  fmt.Println("Hello World")\n}',
        exercise: {
          question: 'What is the package name for the main entry point in Go?',
          answer: 'main'
        }
      },
      {
        id: 'getstarted',
        title: 'Go Get Started',
        content: 'To get started with Go, you can install it on your computer and use the go run command to run Go files.',
        codeExample: '$ go run hello.go',
      },
      {
        id: 'syntax',
        title: 'Go Syntax',
        content: 'A Go file consists of a package declaration, import statements, and functions.',
        codeExample: 'package main\nimport "fmt"\n\nfunc main() {\n  fmt.Println("Hello World")\n}',
      },
      {
        id: 'comments',
        title: 'Go Comments',
        content: 'Go supports single-line and multi-line comments.',
        codeExample: '// This is a comment\n/* This is a \nmulti-line comment */',
      },
      {
        id: 'variables',
        title: 'Go Variables',
        content: 'In Go, there are different types of variables, for example: int, float32, string, bool.',
        codeExample: 'var student1 string = "John"\nvar student2 = "Jane"\nx := 2',
      },
      {
        id: 'data-types',
        title: 'Go Data Types',
        content: 'Data types are used to classify one particular type of data.',
        codeExample: 'var a bool = true\nvar b int = 5\nvar c float32 = 3.14\nvar d string = "Hi!"',
      },
      {
        id: 'constants',
        title: 'Go Constants',
        content: 'Constants are unchangeable values.',
        codeExample: 'const PI = 3.14',
      },
      {
        id: 'operators',
        title: 'Go Operators',
        content: 'Go supports standard arithmetic and logical operators.',
        codeExample: 'fmt.Println(10 + 5)',
      },
      {
        id: 'conditions',
        title: 'Go Conditions',
        content: 'Go supports the usual logical conditions from mathematics.',
        codeExample: 'if 20 > 18 {\n  fmt.Println("20 is greater than 18")\n}',
      },
      {
        id: 'switch',
        title: 'Go Switch',
        content: 'Use the switch statement to select one of many code blocks to be executed.',
        codeExample: 'day := 4\nswitch day {\n  case 1: fmt.Println("Monday")\n  default: fmt.Println("Weekend")\n}',
      },
      {
        id: 'loops',
        title: 'Go Loops',
        content: 'Go has only one looping construct, the for loop.',
        codeExample: 'for i := 0; i < 5; i++ {\n  fmt.Println(i)\n}',
      },
      {
        id: 'functions',
        title: 'Go Functions',
        content: 'A function is a block of code which only runs when it is called.',
        codeExample: 'func myMessage() {\n  fmt.Println("I just got executed!")\n}\n\nfunc main() {\n  myMessage()\n}',
      },
      {
        id: 'structs',
        title: 'Go Structs',
        content: 'A struct (short for structure) is used to create a collection of members of different data types, into a single variable.',
        codeExample: 'type Person struct {\n  name string\n  age int\n}',
      }
    ]
  },
  {
    id: 'rust',
    title: 'Rust',
    description: 'A language empowering everyone to build reliable and efficient software.',
    color: 'bg-orange-100',
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to Rust',
        content: 'Rust is a multi-paradigm, general-purpose programming language designed for performance and safety.',
        codeExample: 'fn main() {\n    println!("Hello World!");\n}',
        exercise: {
          question: 'What is the keyword to define a function in Rust?',
          answer: 'fn'
        }
      },
      {
        id: 'getstarted',
        title: 'Rust Get Started',
        content: 'To get started with Rust, you can install it using rustup, which is the recommended way to install Rust.',
        codeExample: '$ curl --proto \'=https\' --tlsv1.2 -sSf https://sh.rustup.rs | sh',
      },
      {
        id: 'syntax',
        title: 'Rust Syntax',
        content: 'Rust syntax is similar to C and C++, but with a focus on memory safety.',
        codeExample: 'fn main() {\n    println!("Hello World!");\n}',
      },
      {
        id: 'comments',
        title: 'Rust Comments',
        content: 'Rust supports single-line and multi-line comments.',
        codeExample: '// This is a comment\n/* This is a \nmulti-line comment */',
      },
      {
        id: 'variables',
        title: 'Rust Variables',
        content: 'By default, variables are immutable in Rust.',
        codeExample: 'let x = 5;\nlet mut y = 10; // mutable',
      },
      {
        id: 'data-types',
        title: 'Rust Data Types',
        content: 'Every value in Rust is of a certain data type.',
        codeExample: 'let x: i32 = 5;\nlet y: f64 = 3.14;\nlet z: bool = true;\nlet c: char = \'z\';',
      },
      {
        id: 'operators',
        title: 'Rust Operators',
        content: 'Rust supports standard arithmetic and logical operators.',
        codeExample: 'let sum = 5 + 10;',
      },
      {
        id: 'conditions',
        title: 'Rust Conditions',
        content: 'Rust uses if and else for conditional logic.',
        codeExample: 'if number < 5 {\n    println!("condition was true");\n} else {\n    println!("condition was false");\n}',
      },
      {
        id: 'loops',
        title: 'Rust Loops',
        content: 'Rust has three kinds of loops: loop, while, and for.',
        codeExample: 'for number in (1..4).rev() {\n    println!("{number}!");\n}',
      },
      {
        id: 'functions',
        title: 'Rust Functions',
        content: 'Functions are defined using the fn keyword.',
        codeExample: 'fn my_function(x: i32) {\n    println!("The value of x is: {x}");\n}',
      },
      {
        id: 'ownership',
        title: 'Rust Ownership',
        content: 'Ownership is Rust\'s most unique feature, and it enables Rust to make memory safety guarantees without needing a garbage collector.',
        codeExample: 'let s1 = String::from("hello");\nlet s2 = s1; // s1 is no longer valid',
      }
    ]
  },
  {
    id: 'kotlin',
    title: 'Kotlin',
    description: 'A modern, cross-platform, statically typed programming language with type inference.',
    color: 'bg-pink-100',
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to Kotlin',
        content: 'Kotlin is a modern, cross-platform, statically typed programming language with type inference.',
        codeExample: 'fun main() {\n    println("Hello World!")\n}',
        exercise: {
          question: 'What is the keyword to define a function in Kotlin?',
          answer: 'fun'
        }
      },
      {
        id: 'getstarted',
        title: 'Kotlin Get Started',
        content: 'To get started with Kotlin, you can use IntelliJ IDEA, which has excellent support for Kotlin.',
        codeExample: 'fun main() {\n    println("Hello World!")\n}',
      },
      {
        id: 'syntax',
        title: 'Kotlin Syntax',
        content: 'Kotlin syntax is concise and expressive.',
        codeExample: 'fun main() {\n    println("Hello World!")\n}',
      },
      {
        id: 'comments',
        title: 'Kotlin Comments',
        content: 'Kotlin supports single-line and multi-line comments.',
        codeExample: '// This is a comment\n/* This is a \nmulti-line comment */',
      },
      {
        id: 'variables',
        title: 'Kotlin Variables',
        content: 'Kotlin uses two different keywords to declare variables: val and var.',
        codeExample: 'val name = "John" // immutable\nvar age = 25 // mutable',
      },
      {
        id: 'data-types',
        title: 'Kotlin Data Types',
        content: 'In Kotlin, everything is an object in the sense that we can call member functions and properties on any variable.',
        codeExample: 'val myNum: Int = 5\nval myDouble: Double = 5.99\nval myLetter: Char = \'D\'\nval myBoolean: Boolean = true',
      },
      {
        id: 'operators',
        title: 'Kotlin Operators',
        content: 'Kotlin supports standard arithmetic and logical operators.',
        codeExample: 'println(10 + 5)',
      },
      {
        id: 'strings',
        title: 'Kotlin Strings',
        content: 'Strings are used for storing text.',
        codeExample: 'val s = "Hello World!"\nprintln(s.length)',
      },
      {
        id: 'booleans',
        title: 'Kotlin Booleans',
        content: 'Kotlin has a Boolean type, which can have two values: true and false.',
        codeExample: 'val isKotlinFun: Boolean = true',
      },
      {
        id: 'if-else',
        title: 'Kotlin If...Else',
        content: 'In Kotlin, if is an expression, meaning it returns a value.',
        codeExample: 'val max = if (a > b) a else b',
      },
      {
        id: 'when',
        title: 'Kotlin When',
        content: 'The when expression replaces the switch operator of C-like languages.',
        codeExample: 'when (x) {\n    1 -> print("x == 1")\n    2 -> print("x == 2")\n    else -> print("x is neither 1 nor 2")\n}',
      },
      {
        id: 'loops',
        title: 'Kotlin Loops',
        content: 'Kotlin supports for, while, and do-while loops.',
        codeExample: 'for (item in collection) print(item)',
      },
      {
        id: 'functions',
        title: 'Kotlin Functions',
        content: 'Functions are declared using the fun keyword.',
        codeExample: 'fun double(x: Int): Int {\n    return 2 * x\n}',
      }
    ]
  },
  {
    id: 'swift',
    title: 'Swift',
    description: 'A powerful and intuitive programming language for iOS, iPadOS, macOS, tvOS, and watchOS.',
    color: 'bg-orange-200',
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to Swift',
        content: 'Swift is a powerful and intuitive programming language for iOS, iPadOS, macOS, tvOS, and watchOS.',
        codeExample: 'print("Hello, World!")',
        exercise: {
          question: 'What is the function to print text in Swift?',
          answer: 'print'
        }
      },
      {
        id: 'getstarted',
        title: 'Swift Get Started',
        content: 'To get started with Swift, you can use Xcode on a Mac or the Swift Playgrounds app on iPad.',
        codeExample: 'print("Hello, World!")',
      },
      {
        id: 'syntax',
        title: 'Swift Syntax',
        content: 'Swift syntax is modern and easy to read.',
        codeExample: 'print("Hello, World!")',
      },
      {
        id: 'comments',
        title: 'Swift Comments',
        content: 'Swift supports single-line and multi-line comments.',
        codeExample: '// This is a comment\n/* This is a \nmulti-line comment */',
      },
      {
        id: 'variables',
        title: 'Swift Variables',
        content: 'Use let to make a constant and var to make a variable.',
        codeExample: 'var myVariable = 42\nmyVariable = 50\nlet myConstant = 42',
      },
      {
        id: 'data-types',
        title: 'Swift Data Types',
        content: 'Swift is a type-safe language, which means the language helps you to be clear about the types of values your code can work with.',
        codeExample: 'let explicitDouble: Double = 70\nlet label = "The width is "\nlet width = 94',
      },
      {
        id: 'operators',
        title: 'Swift Operators',
        content: 'Swift supports standard arithmetic and logical operators.',
        codeExample: 'print(10 + 5)',
      },
      {
        id: 'strings',
        title: 'Swift Strings',
        content: 'Strings are used for storing text.',
        codeExample: 'let greeting = "Hello"\nprint(greeting.count)',
      },
      {
        id: 'booleans',
        title: 'Swift Booleans',
        content: 'Swift has a basic Boolean type, called Bool.',
        codeExample: 'let orangesAreOrange = true',
      },
      {
        id: 'conditions',
        title: 'Swift Conditions',
        content: 'Swift uses if and switch for conditional logic.',
        codeExample: 'if 20 > 18 {\n    print("20 is greater than 18")\n}',
      },
      {
        id: 'loops',
        title: 'Swift Loops',
        content: 'Swift supports for-in, while, and repeat-while loops.',
        codeExample: 'for index in 1...5 {\n    print("\(index) times 5 is \(index * 5)")\n}',
      },
      {
        id: 'functions',
        title: 'Swift Functions',
        content: 'Functions are defined using the func keyword.',
        codeExample: 'func greet(person: String) -> String {\n    let greeting = "Hello, " + person + "!"\n    return greeting\n}',
      }
    ]
  },
  {
    id: 'assembly',
    title: 'Assembly Language',
    description: 'A low-level programming language for a computer or other programmable device.',
    color: 'bg-zinc-200',
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to Assembly',
        content: 'Assembly language is a low-level programming language for a computer or other programmable device.',
        codeExample: 'section .text\n    global _start\n\n_start:\n    mov edx, len\n    mov ecx, msg\n    mov ebx, 1\n    mov eax, 4\n    int 0x80',
        exercise: {
          question: 'What is the instruction to move data from one location to another in x86 Assembly?',
          answer: 'mov'
        }
      },
      {
        id: 'registers',
        title: 'Assembly Registers',
        content: 'Processor operations mostly involve processing data. This data can be stored in memory and accessed from thereon.',
        codeExample: 'mov eax, 1\nmov ebx, 0\nint 0x80',
      },
      {
        id: 'memory-segments',
        title: 'Assembly Memory Segments',
        content: 'A segmented memory model divides the system memory into groups of independent segments referenced by pointers located in the segment registers.',
        codeExample: 'section .data\nmsg db \'Hello, world!\',0xa\nlen equ $ - msg',
      },
      {
        id: 'system-calls',
        title: 'Assembly System Calls',
        content: 'System calls are APIs for the interface between the user space and the kernel space.',
        codeExample: 'mov eax, 4 ; system call number (sys_write)\nmov ebx, 1 ; file descriptor (stdout)\nmov ecx, msg ; message to write\nmov edx, len ; message length\nint 0x80 ; call kernel',
      },
      {
        id: 'addressing-modes',
        title: 'Assembly Addressing Modes',
        content: 'Most assembly language instructions require operands to be processed. An operand address provides the location, where the data to be processed is stored.',
        codeExample: 'mov eax, [ebx] ; indirect addressing',
      },
      {
        id: 'variables',
        title: 'Assembly Variables',
        content: 'NASM provides various define directives for reserving storage space for variables.',
        codeExample: 'choice DB \'y\'\nnumber DW 12345\nneg_number DD -12345',
      },
      {
        id: 'constants',
        title: 'Assembly Constants',
        content: 'There are several directives provided by NASM that define constants.',
        codeExample: 'TOTAL_STUDENTS equ 50',
      },
      {
        id: 'arithmetic',
        title: 'Assembly Arithmetic Instructions',
        content: 'The INC instruction is used for incrementing an operand by one. The DEC instruction is used for decrementing an operand by one.',
        codeExample: 'inc eax\ndec ebx',
      },
      {
        id: 'logical',
        title: 'Assembly Logical Instructions',
        content: 'The processor instruction set provides the instructions AND, OR, XOR, TEST, and NOT Boolean logic.',
        codeExample: 'and al, bl\nor al, bl\nxor al, bl',
      },
      {
        id: 'conditions',
        title: 'Assembly Conditions',
        content: 'Conditional execution in assembly language is accomplished by several looping and branching instructions.',
        codeExample: 'cmp eax, ebx\nje label_equal',
      },
      {
        id: 'loops',
        title: 'Assembly Loops',
        content: 'The JMP instruction can be used for implementing loops.',
        codeExample: 'mov ecx, 10\nl1:\n    ; do something\n    loop l1',
      },
      {
        id: 'numbers',
        title: 'Assembly Numbers',
        content: 'Numerical data is generally represented in binary system.',
        codeExample: 'mov eax, 5',
      },
      {
        id: 'strings',
        title: 'Assembly Strings',
        content: 'We have already used variable-length strings. The variable-length strings can have as many characters as required.',
        codeExample: 'msg db \'Hello, world!\',0xa',
      },
      {
        id: 'arrays',
        title: 'Assembly Arrays',
        content: 'We have already discussed that the data definition directives to the assembler are used for allocating storage for variables.',
        codeExample: 'x dw 2, 5, 3, 1',
      },
      {
        id: 'procedures',
        title: 'Assembly Procedures',
        content: 'Procedures or subroutines are very important in assembly language, as the assembly language programs tend to be large in size.',
        codeExample: 'proc_name:\n   ; procedure body\n   ret',
      },
      {
        id: 'recursion',
        title: 'Assembly Recursion',
        content: 'A recursive procedure is one that calls itself.',
        codeExample: 'fact:\n    cmp bl, 1\n    jg do_recursion\n    mov ax, 1\n    ret',
      },
      {
        id: 'macros',
        title: 'Assembly Macros',
        content: 'Writing a macro is another way of ensuring modular programming in assembly language.',
        codeExample: '%macro print_string 2\n    mov eax, 4\n    mov ebx, 1\n    mov ecx, %1\n    mov edx, %2\n    int 0x80\n%endmacro',
      },
      {
        id: 'file-management',
        title: 'Assembly File Management',
        content: 'The system considers any input or output data as stream of bytes.',
        codeExample: 'mov eax, 5 ; sys_open\nmov ebx, file_name\nmov ecx, 0 ; read-only\nint 0x80',
      },
      {
        id: 'memory-management',
        title: 'Assembly Memory Management',
        content: 'The sys_brk() system call is provided by the kernel, to allocate memory without the need of moving it later.',
        codeExample: 'mov eax, 45 ; sys_brk\nxor ebx, ebx\nint 0x80',
      }
    ]
  },
  {
    id: 'r',
    title: 'R',
    description: 'A programming language and free software environment for statistical computing and graphics.',
    color: 'bg-blue-200',
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to R',
        content: 'R is a programming language and free software environment for statistical computing and graphics.',
        codeExample: 'print("Hello World!")',
        exercise: {
          question: 'What is the function to print text in R?',
          answer: 'print'
        }
      },
      {
        id: 'getstarted',
        title: 'R Get Started',
        content: 'To get started with R, you can install R and RStudio, a popular integrated development environment (IDE) for R.',
        codeExample: 'print("Hello World!")',
      },
      {
        id: 'syntax',
        title: 'R Syntax',
        content: 'R is a case-sensitive language. Comments start with #.',
        codeExample: '# This is a comment\nprint("Hello World!")',
      },
      {
        id: 'variables',
        title: 'R Variables',
        content: 'Variables are used to store data, such as numbers, strings, or vectors.',
        codeExample: 'name <- "John"\nage <- 25\nx = 5',
      },
      {
        id: 'data-types',
        title: 'R Data Types',
        content: 'R has several basic data types: numeric, integer, complex, logical, and character.',
        codeExample: 'x <- 10.5 # numeric\ny <- 10L # integer\nz <- TRUE # logical',
      },
      {
        id: 'numbers',
        title: 'R Numbers',
        content: 'There are three number types in R: numeric, integer, and complex.',
        codeExample: 'x <- 1\ny <- 2L\nz <- 1i',
      },
      {
        id: 'math',
        title: 'R Math',
        content: 'R has many built-in math functions.',
        codeExample: 'max(5, 10, 15)\nmin(5, 10, 15)\nsqrt(16)',
      },
      {
        id: 'strings',
        title: 'R Strings',
        content: 'Strings are used for storing text.',
        codeExample: 'str <- "Hello World!"\nnchar(str)',
      },
      {
        id: 'booleans',
        title: 'R Booleans',
        content: 'Booleans represent one of two values: TRUE or FALSE.',
        codeExample: '10 > 9',
      },
      {
        id: 'operators',
        title: 'R Operators',
        content: 'R supports arithmetic, relational, and logical operators.',
        codeExample: '10 + 5',
      },
      {
        id: 'if-else',
        title: 'R If...Else',
        content: 'Conditional statements in R use if, else if, and else.',
        codeExample: 'if (b > a) {\n  print("b is greater than a")\n}',
      },
      {
        id: 'while-loop',
        title: 'R While Loop',
        content: 'The while loop can execute a set of statements as long as a condition is true.',
        codeExample: 'i <- 1\nwhile (i < 6) {\n  print(i)\n  i <- i + 1\n}',
      },
      {
        id: 'for-loop',
        title: 'R For Loop',
        content: 'A for loop is used for iterating over a sequence.',
        codeExample: 'for (x in 1:10) {\n  print(x)\n}',
      },
      {
        id: 'functions',
        title: 'R Functions',
        content: 'A function is a block of code which only runs when it is called.',
        codeExample: 'my_function <- function() {\n  print("Hello World!")\n}\nmy_function()',
      },
      {
        id: 'vectors',
        title: 'R Vectors',
        content: 'A vector is a basic data structure in R. It contains elements of the same type.',
        codeExample: 'fruits <- c("apple", "banana", "orange")\nnumbers <- c(1, 2, 3, 4, 5)',
      },
      {
        id: 'lists',
        title: 'R Lists',
        content: 'A list in R can contain many different data types inside it.',
        codeExample: 'thislist <- list("apple", "banana", "cherry")\nthislist',
      },
      {
        id: 'matrices',
        title: 'R Matrices',
        content: 'A matrix is a two-dimensional data set with columns and rows.',
        codeExample: 'thismatrix <- matrix(c(1,2,3,4,5,6), nrow = 3, ncol = 2)\nthismatrix',
      },
      {
        id: 'arrays',
        title: 'R Arrays',
        content: 'Compared to matrices, arrays can have more than two dimensions.',
        codeExample: 'thisarray <- array(c(1:24), dim = c(4, 3, 2))\nthisarray',
      },
      {
        id: 'data-frames',
        title: 'R Data Frames',
        content: 'Data Frames are data displayed as a table.',
        codeExample: 'Data_Frame <- data.frame (\n  Training = c("Strength", "Stamina", "Other"),\n  Pulse = c(100, 150, 120),\n  Duration = c(60, 30, 45)\n)\nData_Frame',
      },
      {
        id: 'factors',
        title: 'R Factors',
        content: 'Factors are used to categorize data.',
        codeExample: 'music_genre <- factor(c("Jazz", "Rock", "Classic", "Classic", "Pop", "Jazz", "Rock", "Jazz"))\nmusic_genre',
      }
    ]
  },
  {
    id: 'matlab',
    title: 'MATLAB',
    description: 'A multi-paradigm numerical computing environment and proprietary programming language.',
    color: 'bg-red-200',
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to MATLAB',
        content: 'MATLAB is a multi-paradigm numerical computing environment and proprietary programming language.',
        codeExample: 'disp(\'Hello World\')',
        exercise: {
          question: 'What is the function to display text in MATLAB?',
          answer: 'disp'
        }
      },
      {
        id: 'getstarted',
        title: 'MATLAB Get Started',
        content: 'To get started with MATLAB, you can use the MATLAB desktop environment or the MATLAB Online version.',
        codeExample: 'disp(\'Hello World\')',
      },
      {
        id: 'syntax',
        title: 'MATLAB Syntax',
        content: 'MATLAB is a matrix-based language. Comments start with %.',
        codeExample: '% This is a comment\ndisp(\'Hello World\')',
      },
      {
        id: 'variables',
        title: 'MATLAB Variables',
        content: 'Variables are used to store data. You don\'t need to declare variables before using them.',
        codeExample: 'x = 5\ny = 10\nz = x + y',
      },
      {
        id: 'matrices',
        title: 'MATLAB Matrices',
        content: 'MATLAB is designed to work with matrices. A matrix is a rectangular array of numbers.',
        codeExample: 'A = [1 2 3; 4 5 6; 7 8 9]',
      },
      {
        id: 'operators',
        title: 'MATLAB Operators',
        content: 'MATLAB supports standard arithmetic and logical operators.',
        codeExample: '10 + 5',
      },
      {
        id: 'math',
        title: 'MATLAB Math',
        content: 'MATLAB has many built-in math functions.',
        codeExample: 'sin(pi/2)\nsqrt(16)',
      },
      {
        id: 'plotting',
        title: 'MATLAB Plotting',
        content: 'MATLAB is excellent for data visualization.',
        codeExample: 'x = 0:pi/100:2*pi;\ny = sin(x);\nplot(x,y)',
      },
      {
        id: 'if-else',
        title: 'MATLAB If...Else',
        content: 'Conditional statements in MATLAB use if, elseif, and else.',
        codeExample: 'if x > 10\n    disp(\'x is greater than 10\')\nend',
      },
      {
        id: 'loops',
        title: 'MATLAB Loops',
        content: 'MATLAB supports for and while loops.',
        codeExample: 'for i = 1:10\n    disp(i)\nend',
      },
      {
        id: 'functions',
        title: 'MATLAB Functions',
        content: 'Functions are stored in files with a .m extension.',
        codeExample: 'function y = average(x)\n    y = sum(x)/length(x);\nend',
      },
      {
        id: 'matrices',
        title: 'MATLAB Matrices',
        content: 'MATLAB is designed to operate primarily on whole matrices and arrays.',
        codeExample: 'A = [1 2 3; 4 5 6; 7 8 9]\nB = A\'',
      }
    ]
  },
  {
    id: 'sql',
    title: 'SQL',
    description: 'A standard language for accessing and manipulating databases.',
    color: 'bg-blue-100',
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to SQL',
        content: 'SQL is a standard language for accessing and manipulating databases.',
        codeExample: 'SELECT * FROM Customers;',
        exercise: {
          question: 'What does SQL stand for?',
          answer: 'Structured Query Language'
        }
      },
      {
        id: 'syntax',
        title: 'SQL Syntax',
        content: 'A database most often contains one or more tables. Each table is identified by a name (e.g. "Customers" or "Orders"). Tables contain records (rows) with data.',
        codeExample: 'SELECT * FROM Customers;',
      },
      {
        id: 'select',
        title: 'SQL SELECT Statement',
        content: 'The SELECT statement is used to select data from a database.',
        codeExample: 'SELECT CustomerName, City FROM Customers;',
      },
      {
        id: 'select-distinct',
        title: 'SQL SELECT DISTINCT Statement',
        content: 'The SELECT DISTINCT statement is used to return only distinct (different) values.',
        codeExample: 'SELECT DISTINCT Country FROM Customers;',
      },
      {
        id: 'where',
        title: 'SQL WHERE Clause',
        content: 'The WHERE clause is used to filter records.',
        codeExample: 'SELECT * FROM Customers WHERE Country=\'Mexico\';',
      },
      {
        id: 'and-or-not',
        title: 'SQL AND, OR and NOT Operators',
        content: 'The WHERE clause can be combined with AND, OR, and NOT operators.',
        codeExample: 'SELECT * FROM Customers WHERE Country=\'Germany\' AND City=\'Berlin\';',
      },
      {
        id: 'order-by',
        title: 'SQL ORDER BY Keyword',
        content: 'The ORDER BY keyword is used to sort the result-set in ascending or descending order.',
        codeExample: 'SELECT * FROM Customers ORDER BY Country;',
      },
      {
        id: 'insert',
        title: 'SQL INSERT INTO Statement',
        content: 'The INSERT INTO statement is used to insert new records in a table.',
        codeExample: 'INSERT INTO Customers (CustomerName, City, Country) VALUES (\'Cardinal\', \'Stavanger\', \'Norway\');',
      },
      {
        id: 'null-values',
        title: 'SQL NULL Values',
        content: 'A field with a NULL value is a field with no value.',
        codeExample: 'SELECT CustomerName, ContactName, Address FROM Customers WHERE Address IS NULL;',
      },
      {
        id: 'update',
        title: 'SQL UPDATE Statement',
        content: 'The UPDATE statement is used to modify the existing records in a table.',
        codeExample: 'UPDATE Customers SET ContactName = \'Alfred Schmidt\', City= \'Frankfurt\' WHERE CustomerID = 1;',
      },
      {
        id: 'delete',
        title: 'SQL DELETE Statement',
        content: 'The DELETE statement is used to delete existing records in a table.',
        codeExample: 'DELETE FROM Customers WHERE CustomerName=\'Alfreds Futterkiste\';',
      },
      {
        id: 'select-top',
        title: 'SQL SELECT TOP Clause',
        content: 'The SELECT TOP clause is used to specify the number of records to return.',
        codeExample: 'SELECT TOP 3 * FROM Customers;',
      },
      {
        id: 'min-max',
        title: 'SQL MIN() and MAX() Functions',
        content: 'The MIN() function returns the smallest value of the selected column. The MAX() function returns the largest value of the selected column.',
        codeExample: 'SELECT MIN(Price) FROM Products;',
      },
      {
        id: 'count-avg-sum',
        title: 'SQL COUNT(), AVG() and SUM() Functions',
        content: 'The COUNT() function returns the number of rows that matches a specified criterion. The AVG() function returns the average value of a numeric column. The SUM() function returns the total sum of a numeric column.',
        codeExample: 'SELECT COUNT(ProductID) FROM Products;',
      },
      {
        id: 'like',
        title: 'SQL LIKE Operator',
        content: 'The LIKE operator is used in a WHERE clause to search for a specified pattern in a column.',
        codeExample: 'SELECT * FROM Customers WHERE CustomerName LIKE \'a%\';',
      },
      {
        id: 'wildcards',
        title: 'SQL Wildcards',
        content: 'Wildcard characters are used to substitute one or more characters in a string.',
        codeExample: 'SELECT * FROM Customers WHERE City LIKE \'ber%\';',
      },
      {
        id: 'in',
        title: 'SQL IN Operator',
        content: 'The IN operator allows you to specify multiple values in a WHERE clause.',
        codeExample: 'SELECT * FROM Customers WHERE Country IN (\'Germany\', \'France\', \'UK\');',
      },
      {
        id: 'between',
        title: 'SQL BETWEEN Operator',
        content: 'The BETWEEN operator selects values within a given range. The values can be numbers, text, or dates.',
        codeExample: 'SELECT * FROM Products WHERE Price BETWEEN 10 AND 20;',
      },
      {
        id: 'aliases',
        title: 'SQL Aliases',
        content: 'SQL aliases are used to give a table, or a column in a table, a temporary name.',
        codeExample: 'SELECT CustomerID AS ID, CustomerName AS Customer FROM Customers;',
      },
      {
        id: 'joins',
        title: 'SQL Joins',
        content: 'A JOIN clause is used to combine rows from two or more tables, based on a related column between them.',
        codeExample: 'SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate\nFROM Orders\nINNER JOIN Customers ON Orders.CustomerID=Customers.CustomerID;',
      },
      {
        id: 'inner-join',
        title: 'SQL INNER JOIN Keyword',
        content: 'The INNER JOIN keyword selects records that have matching values in both tables.',
        codeExample: 'SELECT column_name(s)\nFROM table1\nINNER JOIN table2\nON table1.column_name = table2.column_name;',
      },
      {
        id: 'left-join',
        title: 'SQL LEFT JOIN Keyword',
        content: 'The LEFT JOIN keyword returns all records from the left table (table1), and the matching records from the right table (table2).',
        codeExample: 'SELECT column_name(s)\nFROM table1\nLEFT JOIN table2\nON table1.column_name = table2.column_name;',
      },
      {
        id: 'right-join',
        title: 'SQL RIGHT JOIN Keyword',
        content: 'The RIGHT JOIN keyword returns all records from the right table (table2), and the matching records from the left table (table1).',
        codeExample: 'SELECT column_name(s)\nFROM table1\nRIGHT JOIN table2\nON table1.column_name = table2.column_name;',
      },
      {
        id: 'full-join',
        title: 'SQL FULL OUTER JOIN Keyword',
        content: 'The FULL OUTER JOIN keyword returns all records when there is a match in left (table1) or right (table2) table records.',
        codeExample: 'SELECT column_name(s)\nFROM table1\nFULL OUTER JOIN table2\nON table1.column_name = table2.column_name\nWHERE condition;',
      },
      {
        id: 'self-join',
        title: 'SQL Self Join',
        content: 'A self join is a regular join, but the table is joined with itself.',
        codeExample: 'SELECT A.CustomerName AS CustomerName1, B.CustomerName AS CustomerName2, A.City\nFROM Customers A, Customers B\nWHERE A.CustomerID <> B.CustomerID\nAND A.City = B.City\nORDER BY A.City;',
      },
      {
        id: 'union',
        title: 'SQL UNION Operator',
        content: 'The UNION operator is used to combine the result-set of two or more SELECT statements.',
        codeExample: 'SELECT City FROM Customers\nUNION\nSELECT City FROM Suppliers\nORDER BY City;',
      },
      {
        id: 'group-by',
        title: 'SQL GROUP BY Statement',
        content: 'The GROUP BY statement groups rows that have the same values into summary rows, like "find the number of customers in each country".',
        codeExample: 'SELECT COUNT(CustomerID), Country\nFROM Customers\nGROUP BY Country;',
      },
      {
        id: 'having',
        title: 'SQL HAVING Clause',
        content: 'The HAVING clause was added to SQL because the WHERE keyword cannot be used with aggregate functions.',
        codeExample: 'SELECT COUNT(CustomerID), Country\nFROM Customers\nGROUP BY Country\nHAVING COUNT(CustomerID) > 5;',
      },
      {
        id: 'exists',
        title: 'SQL EXISTS Operator',
        content: 'The EXISTS operator is used to test for the existence of any record in a subquery.',
        codeExample: 'SELECT SupplierName\nFROM Suppliers\nWHERE EXISTS (SELECT ProductName FROM Products WHERE Products.SupplierID = Suppliers.supplierID AND Price < 20);',
      },
      {
        id: 'any-all',
        title: 'SQL ANY and ALL Operators',
        content: 'The ANY and ALL operators allow you to perform a comparison between a single column value and a range of other values.',
        codeExample: 'SELECT ProductName\nFROM Products\nWHERE ProductID = ANY (SELECT ProductID FROM OrderDetails WHERE Quantity = 10);',
      },
      {
        id: 'select-into',
        title: 'SQL SELECT INTO Statement',
        content: 'The SELECT INTO statement copies data from one table into a new table.',
        codeExample: 'SELECT * INTO CustomersBackup2017 FROM Customers;',
      },
      {
        id: 'insert-into-select',
        title: 'SQL INSERT INTO SELECT Statement',
        content: 'The INSERT INTO SELECT statement copies data from one table and inserts it into another table.',
        codeExample: 'INSERT INTO Customers (CustomerName, City, Country)\nSELECT SupplierName, City, Country FROM Suppliers;',
      },
      {
        id: 'case',
        title: 'SQL CASE Statement',
        content: 'The CASE statement goes through conditions and returns a value when the first condition is met (like an if-then-else statement).',
        codeExample: 'SELECT OrderID, Quantity,\nCASE\n    WHEN Quantity > 30 THEN "The quantity is greater than 30"\n    WHEN Quantity = 30 THEN "The quantity is 30"\n    ELSE "The quantity is under 30"\nEND AS QuantityText\nFROM OrderDetails;',
      },
      {
        id: 'null-functions',
        title: 'SQL NULL Functions',
        content: 'SQL IFNULL(), ISNULL(), COALESCE(), and NVL() Functions.',
        codeExample: 'SELECT ProductName, UnitPrice * (UnitsInStock + IFNULL(UnitsOnOrder, 0))\nFROM Products;',
      },
      {
        id: 'stored-procedures',
        title: 'SQL Stored Procedures',
        content: 'A stored procedure is a prepared SQL code that you can save, so the code can be reused over and over again.',
        codeExample: 'CREATE PROCEDURE SelectAllCustomers\nAS\nSELECT * FROM Customers\nGO;',
      },
      {
        id: 'comments',
        title: 'SQL Comments',
        content: 'Comments are used to explain sections of SQL statements, or to prevent execution of SQL statements.',
        codeExample: '--Select all:\nSELECT * FROM Customers;',
      },
      {
        id: 'operators',
        title: 'SQL Operators',
        content: 'Arithmetic, Comparison, and Logical Operators.',
        codeExample: 'SELECT * FROM Products\nWHERE Price > 30;',
      },
      {
        id: 'create-db',
        title: 'SQL CREATE DATABASE Statement',
        content: 'The CREATE DATABASE statement is used to create a new SQL database.',
        codeExample: 'CREATE DATABASE testDB;',
      },
      {
        id: 'drop-db',
        title: 'SQL DROP DATABASE Statement',
        content: 'The DROP DATABASE statement is used to drop an existing SQL database.',
        codeExample: 'DROP DATABASE testDB;',
      },
      {
        id: 'backup-db',
        title: 'SQL BACKUP DATABASE for SQL Server',
        content: 'The BACKUP DATABASE statement is used in SQL Server to create a full back up of an existing SQL database.',
        codeExample: 'BACKUP DATABASE testDB\nTO DISK = \'D:\\backups\\testDB.bak\';',
      },
      {
        id: 'create-table',
        title: 'SQL CREATE TABLE Statement',
        content: 'The CREATE TABLE statement is used to create a new table in a database.',
        codeExample: 'CREATE TABLE Persons (\n    PersonID int,\n    LastName varchar(255),\n    FirstName varchar(255),\n    Address varchar(255),\n    City varchar(255)\n);',
      },
      {
        id: 'drop-table',
        title: 'SQL DROP TABLE Statement',
        content: 'The DROP TABLE statement is used to drop an existing table in a database.',
        codeExample: 'DROP TABLE Persons;',
      },
      {
        id: 'alter-table',
        title: 'SQL ALTER TABLE Statement',
        content: 'The ALTER TABLE statement is used to add, delete, or modify columns in an existing table.',
        codeExample: 'ALTER TABLE Customers\nADD Email varchar(255);',
      },
      {
        id: 'constraints',
        title: 'SQL Constraints',
        content: 'SQL constraints are used to specify rules for the data in a table.',
        codeExample: 'CREATE TABLE Persons (\n    ID int NOT NULL,\n    LastName varchar(255) NOT NULL,\n    FirstName varchar(255),\n    Age int\n);',
      },
      {
        id: 'not-null',
        title: 'SQL NOT NULL Constraint',
        content: 'By default, a column can hold NULL values. The NOT NULL constraint enforces a column to NOT accept NULL values.',
        codeExample: 'CREATE TABLE Persons (\n    ID int NOT NULL,\n    LastName varchar(255) NOT NULL,\n    FirstName varchar(255) NOT NULL,\n    Age int\n);',
      },
      {
        id: 'unique',
        title: 'SQL UNIQUE Constraint',
        content: 'The UNIQUE constraint ensures that all values in a column are different.',
        codeExample: 'CREATE TABLE Persons (\n    ID int NOT NULL UNIQUE,\n    LastName varchar(255) NOT NULL,\n    FirstName varchar(255),\n    Age int\n);',
      },
      {
        id: 'primary-key',
        title: 'SQL PRIMARY KEY Constraint',
        content: 'The PRIMARY KEY constraint uniquely identifies each record in a table.',
        codeExample: 'CREATE TABLE Persons (\n    ID int NOT NULL,\n    LastName varchar(255) NOT NULL,\n    FirstName varchar(255),\n    Age int,\n    PRIMARY KEY (ID)\n);',
      },
      {
        id: 'foreign-key',
        title: 'SQL FOREIGN KEY Constraint',
        content: 'A FOREIGN KEY is a field (or collection of fields) in one table, that refers to the PRIMARY KEY in another table.',
        codeExample: 'CREATE TABLE Orders (\n    OrderID int NOT NULL,\n    OrderNumber int NOT NULL,\n    PersonID int,\n    PRIMARY KEY (OrderID),\n    FOREIGN KEY (PersonID) REFERENCES Persons(PersonID)\n);',
      },
      {
        id: 'check',
        title: 'SQL CHECK Constraint',
        content: 'The CHECK constraint is used to limit the value range that can be placed in a column.',
        codeExample: 'CREATE TABLE Persons (\n    ID int NOT NULL,\n    LastName varchar(255) NOT NULL,\n    FirstName varchar(255),\n    Age int CHECK (Age>=18)\n);',
      },
      {
        id: 'default',
        title: 'SQL DEFAULT Constraint',
        content: 'The DEFAULT constraint is used to set a default value for a column.',
        codeExample: 'CREATE TABLE Persons (\n    ID int NOT NULL,\n    LastName varchar(255) NOT NULL,\n    FirstName varchar(255),\n    Age int,\n    City varchar(255) DEFAULT \'Sandnes\'\n);',
      },
      {
        id: 'create-index',
        title: 'SQL CREATE INDEX Statement',
        content: 'The CREATE INDEX statement is used to create indexes in tables.',
        codeExample: 'CREATE INDEX idx_lastname\nON Persons (LastName);',
      },
      {
        id: 'auto-increment',
        title: 'SQL AUTO INCREMENT Field',
        content: 'Auto-increment allows a unique number to be generated automatically when a new record is inserted into a table.',
        codeExample: 'CREATE TABLE Persons (\n    Personid int NOT NULL AUTO_INCREMENT,\n    LastName varchar(255) NOT NULL,\n    FirstName varchar(255),\n    Age int,\n    PRIMARY KEY (Personid)\n);',
      },
      {
        id: 'dates',
        title: 'SQL Dates',
        content: 'The most difficult part when working with dates is to be sure that the format of the date you are trying to insert, matches the format of the date column in the database.',
        codeExample: 'SELECT * FROM Orders WHERE OrderDate=\'2008-11-11\';',
      },
      {
        id: 'views',
        title: 'SQL CREATE VIEW Statement',
        content: 'In SQL, a view is a virtual table based on the result-set of an SQL statement.',
        codeExample: 'CREATE VIEW [Brazil Customers] AS\nSELECT CustomerName, ContactName\nFROM Customers\nWHERE Country = "Brazil";',
      },
      {
        id: 'injection',
        title: 'SQL Injection',
        content: 'SQL injection is a code injection technique that might destroy your database.',
        codeExample: 'txtUserId = getRequestString("UserId");\ntxtSQL = "SELECT * FROM Users WHERE UserId = " + txtUserId;',
      },
      {
        id: 'hosting',
        title: 'SQL Hosting',
        content: 'If you want your web site to be able to store and retrieve data from a database, your web server should have access to a database-system that uses the SQL language.',
        codeExample: 'MySQL, SQL Server, MS Access, Oracle, Sybase, Informix, Postgres, and other database systems.',
      }
    ]
  },
  {
    id: 'dart',
    title: 'Dart',
    description: 'A client-optimized language for fast apps on any platform.',
    color: 'bg-sky-200',
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to Dart',
        content: 'Dart is a client-optimized language for fast apps on any platform.',
        codeExample: 'void main() {\n  print(\'Hello, World!\');\n}',
        exercise: {
          question: 'What is the function to print text in Dart?',
          answer: 'print'
        }
      },
      {
        id: 'getstarted',
        title: 'Dart Get Started',
        content: 'To get started with Dart, you can use DartPad, an online editor that lets you play with Dart code in your browser.',
        codeExample: 'void main() {\n  print(\'Hello, World!\');\n}',
      },
      {
        id: 'syntax',
        title: 'Dart Syntax',
        content: 'Every app has a main() function. To display text on the console, you can use the print() function.',
        codeExample: 'void main() {\n  print(\'Hello, World!\');\n}',
      },
      {
        id: 'comments',
        title: 'Dart Comments',
        content: 'Dart supports single-line comments, multi-line comments, and documentation comments.',
        codeExample: '// This is a single-line comment.\n/* This is a \nmulti-line comment. */\n/// This is a documentation comment.',
      },
      {
        id: 'variables',
        title: 'Dart Variables',
        content: 'Even in type-safe Dart code, most variables don\'t need explicit types, thanks to type inference.',
        codeExample: 'var name = \'Bob\';\nObject name2 = \'Bob\';\nString name3 = \'Bob\';',
      },
      {
        id: 'default-values',
        title: 'Dart Default Values',
        content: 'Uninitialized variables that have a nullable type have an initial value of null.',
        codeExample: 'int? lineCount;\nassert(lineCount == null);',
      },
      {
        id: 'late-variables',
        title: 'Dart Late Variables',
        content: 'The late modifier has two use cases: Declaring a non-nullable variable that\'s initialized after its declaration. Lazily initializing a variable.',
        codeExample: 'late String description;\n\nvoid main() {\n  description = \'Feather!\';\n  print(description);\n}',
      },
      {
        id: 'final-const',
        title: 'Dart Final and Const',
        content: 'If you never intend to change a variable, use final or const, either instead of var or in addition to a type.',
        codeExample: 'final name = \'Bob\';\nfinal String nickname = \'Bobby\';\nconst bar = 1000000;',
      },
      {
        id: 'data-types',
        title: 'Dart Data Types',
        content: 'The Dart language has special support for the following types: numbers, strings, booleans, lists, sets, maps.',
        codeExample: 'var x = 1;\nvar hex = 0xDEADBEEF;\nvar y = 1.1;\nvar exponents = 1.42e5;',
      },
      {
        id: 'numbers',
        title: 'Dart Numbers',
        content: 'Dart numbers come in two flavors: int and double.',
        codeExample: 'var x = 1;\nvar y = 1.1;',
      },
      {
        id: 'strings',
        title: 'Dart Strings',
        content: 'A Dart string is a sequence of UTF-16 code units. You can use either single or double quotes to create a string.',
        codeExample: 'var s1 = \'Single quotes work well for string literals.\';\nvar s2 = "Double quotes work just as well.";',
      },
      {
        id: 'booleans',
        title: 'Dart Booleans',
        content: 'To represent boolean values, Dart has a type named bool. Only two objects have type bool: the boolean literals true and false.',
        codeExample: 'var fullName = \'\';\nassert(fullName.isEmpty);',
      },
      {
        id: 'lists',
        title: 'Dart Lists',
        content: 'Perhaps the most common collection in nearly every programming language is the array, or ordered group of objects. In Dart, arrays are List objects.',
        codeExample: 'var list = [1, 2, 3];\nassert(list.length == 3);\nassert(list[1] == 2);',
      },
      {
        id: 'sets',
        title: 'Dart Sets',
        content: 'A set in Dart is an unordered collection of unique items.',
        codeExample: 'var halogens = {\'fluorine\', \'chlorine\', \'bromine\', \'iodine\', \'astatine\'};',
      },
      {
        id: 'maps',
        title: 'Dart Maps',
        content: 'In general, a map is an object that associates keys and values. Both keys and values can be any type of object.',
        codeExample: 'var gifts = {\n  // Key:    Value\n  \'first\': \'partridge\',\n  \'second\': \'turtledoves\',\n  \'fifth\': \'golden rings\'\n};',
      },
      {
        id: 'operators',
        title: 'Dart Operators',
        content: 'Dart supports the operators you\'d expect, such as +, -, *, /, and %.',
        codeExample: 'assert(2 + 3 == 5);\nassert(2 - 3 == -1);\nassert(2 * 3 == 6);\nassert(5 / 2 == 2.5);\nassert(5 ~/ 2 == 2);\nassert(5 % 2 == 1);',
      }
    ]
  }
];
