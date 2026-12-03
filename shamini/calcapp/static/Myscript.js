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