# Ex.06 Design of a Standard Calculator
## Date:03-12-2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
cal.html
```
<html>
<head>
    <title>Simple Calculator</title>
    <link rel="stylesheet" href="style.css">
    <script src="Myscript.js"></script>
</head>
<body>
    <h1>SIMPLE CALCULATOR</h1>
    <h3>SHAMINI - 26016698</h3>
    <div class="container">
        <input type="text" disabled id="display">
        <br><br>
        <div class="parent">
            <div class="child">
                <button onclick="append('1')">1</button>
                <button onclick="append('2')">2</button>
                <button onclick="append('3')">3</button>
            </div>
            <br><br>
            <div class="child">
                <button onclick="append('4')">4</button>
                <button onclick="append('5')">5</button>
                <button onclick="append('6')">6</button>
            </div>
            <br><br>
            <div class="child">
                <button onclick="append('7')">7</button>
                <button onclick="append('8')">8</button>
                <button onclick="append('9')">9</button>
            </div>
            <br><br>
            <div class="child">
                <button onclick="append('+')">+</button>
                <button onclick="append('-')">-</button>
                <button onclick="append('*')">*</button>
            </div>
            <br><br>
            <div class="child">
                <button onclick="append('/')">/</button>
                <button onclick="append('0')">0</button>
                <button onclick="append('.')">.</button>
            </div>
            <br><br>
            <div class="child">
                <button onclick="Result()">=</button>
                <button onclick="clearDisplay()">AC</button>
            </div>
        </div>
    </div>
</body>
</html>

style.css
body
{
    text-align: center;
}

h1
{
    color: purple;
}

h3
{
    color: rgb(143, 229, 5);
}

.container
{
    border: 3px solid skyblue;
    width: 30%;
    padding: 20px;
    background: linear-gradient(45deg, pink, yellow, skyblue);
    border-radius: 10px;
}

input
{
    width: 90%;
    padding: 12px;
    font-size: 22px;
}

button
{
    border-radius: 50%;
    border: 2px solid purple;
    background: lavender;
    width: 55px;
    height: 55px;
    font-size: 20px;
    box-shadow: 10px 10px 40px grey;
}

.parent
{
    display: flex;
    flex-direction: column;
    justify-content: space-around;
}

.child
{
    display: flex;
    justify-content: space-around;
}

Myscript.js
function append(x)
{
    document.getElementById('display').value += x;
}

function Result()
{
    var expr = document.getElementById('display').value;

    document.getElementById('display').value = eval(expr);
}

function clearDisplay()
{
    document.getElementById('display').value = "";
}
```



## OUTPUT:
![alt text](<Screenshot (233).png>) 
![alt text](<Screenshot (232).png>)
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
