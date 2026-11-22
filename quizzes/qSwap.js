function  renderHtml(content){
    content.innerHTML = 
    `
      <h1>HTML Quiz</h1>

  <form id="quizForm">
    <div class="question">
      <p>1. What does HTML stand for?</p>
      <div class="options">
        <label><input type="radio" name="q1" value="a"> Hyper Text Markup Language</label>
        <label><input type="radio" name="q1" value="b"> High Tech Machine Learning</label>
        <label><input type="radio" name="q1" value="c"> Hyperlinks and Text Management Language</label>
      </div>
    </div>

    <div class="question">
      <p>2. Which tag is used to create a hyperlink?</p>
      <div class="options">
        <label><input type="radio" name="q2" value="a"> &lt;link&gt;</label>
        <label><input type="radio" name="q2" value="b"> &lt;a&gt;</label>
        <label><input type="radio" name="q2" value="c"> &lt;href&gt;</label>
      </div>
    </div>

    <div class="question">
      <p>3. Which tag is used to insert an image?</p>
      <div class="options">
        <label><input type="radio" name="q3" value="a"> &lt;img&gt;</label>
        <label><input type="radio" name="q3" value="b"> &lt;image&gt;</label>
        <label><input type="radio" name="q3" value="c"> &lt;pic&gt;</label>
      </div>
    </div>

    <button type="button" onclick="checkAnswers()">Submit Quiz</button>
  </form>

  <div id="result"></div>
  <br>
  <a href="../html_pages/htmlx.php">
    <button type="button">Back to learn</button>
</a>

  `;
}

function  renderCss(content){
    content.innerHTML = 
    `
      <h1>CSS Quiz</h1>

  <form id="quizForm">
    <div class="question">
      <p>1. Which property is used to change text color in CSS?</p>
      <div class="options">
        <label><input type="radio" name="qq1" value="a"> font-color</label>
        <label><input type="radio" name="qq1" value="b"> color</label>
        <label><input type="radio" name="qq1" value="c"> text-color</label>
      </div>
    </div>

    <div class="question">
      <p>2. Which CSS property controls the size of text?</p>
      <div class="options">
        <label><input type="radio" name="qq2" value="a"> text-size</label>
        <label><input type="radio" name="qq2" value="b"> font-size</label>
        <label><input type="radio" name="qq2" value="c"> size</label>
      </div>
    </div>

    <div class="question">
      <p>3. How do you select an element with the id "header" in CSS?</p>
      <div class="options">
        <label><input type="radio" name="qq3" value="a"> .header</label>
        <label><input type="radio" name="qq3" value="b"> #header</label>
        <label><input type="radio" name="qq3" value="c"> header</label>
      </div>
    </div>

    <button type="button" onclick="checkAnswers()">Submit Quiz</button>
  </form>

  <div id="result"></div>
    <br>
  <a href="../css_pages/cssx.php">
    <button type="button">Back to learn</button>
</a>

  `;
}

function  renderJs(content){
    content.innerHTML = 
    `
      <h1>JavaScript Quiz</h1>

  <form id="quizForm">
    <div class="question">
      <p>1. Which keyword is used to declare a variable in JavaScript?</p>
      <div class="options">
        <label><input type="radio" name="jq1" value="a"> var</label>
        <label><input type="radio" name="jq1" value="b"> int</label>
        <label><input type="radio" name="jq1" value="c"> dim</label>
      </div>
    </div>

    <div class="question">
      <p>2. What does <code>document.getElementById()</code> do?</p>
      <div class="options">
        <label><input type="radio" name="jq2" value="a"> Selects an element by its class</label>
        <label><input type="radio" name="jq2" value="b"> Selects an element by its id</label>
        <label><input type="radio" name="jq2" value="c"> Selects all elements</label>
      </div>
    </div>

    <div class="question">
      <p>3. Which symbol is used for comments in JavaScript?</p>
      <div class="options">
        <label><input type="radio" name="jq3" value="a"> // for single-line</label>
        <label><input type="radio" name="jq3" value="b"> &lt;!-- for single-line</label>
        <label><input type="radio" name="jq3" value="c"> # for single-line</label>
      </div>
    </div>

    <button type="button" onclick="checkAnswers()">Submit Quiz</button>
  </form>

  <div id="result"></div>
    <br>
  <a href="../js_pages/jsx.php">
    <button type="button">Back to learn</button>
</a>

  `;
}

function  renderPhp(content){
    content.innerHTML = 
    `

      <h1>PHP Quiz</h1>

  <form id="quizForm">
    <div class="question">
      <p>1. What does PHP stand for?</p>
      <div class="options">
        <label><input type="radio" name="pq1" value="a"> Personal Home Page</label>
        <label><input type="radio" name="pq1" value="b"> Private Hypertext Processor</label>
        <label><input type="radio" name="pq1" value="c"> PHP: Hypertext Preprocessor</label>
      </div>
    </div>

    <div class="question">
      <p>2. Which symbol is used to declare a variable in PHP?</p>
      <div class="options">
        <label><input type="radio" name="pq2" value="a"> &amp;</label>
        <label><input type="radio" name="pq2" value="b"> $</label>
        <label><input type="radio" name="pq2" value="c"> %</label>
      </div>
    </div>

    <div class="question">
      <p>3. Which function is used to output text in PHP?</p>
      <div class="options">
        <label><input type="radio" name="pq3" value="a"> print()</label>
        <label><input type="radio" name="pq3" value="b"> echo()</label>
        <label><input type="radio" name="pq3" value="c"> display()</label>
      </div>
    </div>

    <button type="button" onclick="checkAnswers()">Submit Quiz</button>
  </form>

  <div id="result"></div>
    <br>
  <a href="../php_pages/phpx.php">
    <button type="button">Back to learn</button>
</a>


  `;
}







document.querySelectorAll('.quiz').forEach(link => {
link.addEventListener('click', e => {
    e.preventDefault();


      const module = link.dataset.module;
      const content = document.getElementById('quizContent');


  
  

    if (module === 'qHtml') {
         renderHtml(content);
      
    }else if(module ==='qCss'){
      renderCss(content);
    }else if(module ==='qJs'){
      renderJs(content);
    }else if(module ==='qPhp'){
      renderPhp(content);
    }
  });
});


const content = document.getElementById('quizContent');
renderHtml(content);