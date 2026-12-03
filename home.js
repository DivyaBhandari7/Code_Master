function runCode() {

    document.getElementById('code').innerHTML =
        'def average(nums):\n' +
        '    total = 0\n' +
        '    for n in nums:\n' +
        '        total += n\n' +
        '    return total / len(nums)\n' +
        'print(average([4, 8, 6]))';

    document.getElementById('output').innerHTML =
        'Output: 6.0 - Code Fixed Successfully!';
}



var output =
"<div class='card'> <div class='thumb'> <b>Popular</b><span>Free</span> </div> <div class='card-body'><small>python</small><h3>NumPy and Pandas for Data Science</h3><p>Learn arrays, DataFrames and data cleaning.</p><div class='chips'><span>Beginner friendly</span><span>NumPy</span><span>Pandas</span></div> <div class='foot'> <span class='price free'>Free</span> <span class='btn'><a href='#'>View</a></span> </div> </div> </div><div class='card'> <div class='thumb'> <b>Popular</b><span>Free</span> </div> <div class='card-body'><small>python</small><h3>Python Full Course for Beginners</h3><p>Learn variables, loops, OOP and file handling.</p><div class='chips'><span>Beginner friendly</span><span>OOP</span><span>11+ hours</span></div> <div class='foot'> <span class='price free'>Free</span> <span class='btn'><a href='#'>View</a></span> </div> </div> </div><div class='card'> <div class='thumb'> <b>Popular</b><span>Free</span> </div> <div class='card-body'><small>python</small><h3>Low Level Design in Python</h3><p>Learn design patterns and SOLID principles.</p><div class='chips'><span>Design patterns</span><span>SOLID</span></div> <div class='foot'> <span class='price free'>Free</span> <span class='btn'><a href='#'>View</a></span> </div> </div> </div><div class='card'> <div class='thumb'> <b>Popular</b><span>₹2,499</span> </div> <div class='card-body'><small>dsa</small><h3>Zero to Hero: Python DSA</h3><p>Learn DSA with 400+ coding problems.</p><div class='chips'><span>1 year access</span><span>400+ problems</span><span>Certificate</span></div> <div class='foot'> <span class='price '>₹2,499</span> <span class='btn'><a href='#'>View</a></span> </div> </div> </div><div class='card'> <div class='thumb'> <b>Popular</b><span>₹2,199</span> </div> <div class='card-body'><small>backend</small><h3>FastAPI Web Development</h3><p>Build REST APIs and learn backend development.</p><div class='chips'><span>1 year access</span><span>JWT login</span><span>pytest</span></div> <div class='foot'> <span class='price '>₹2,199</span> <span class='btn'><a href='#'>View</a></span> </div> </div> </div><div class='card'> <div class='thumb'> <b>Popular</b><span>Free</span> </div> <div class='card-body'><small>dsa</small><h3>Python DSA YouTube Course</h3><p>Learn Python DSA basics with practice problems.</p><div class='chips'><span>Beginner friendly</span><span>Practice problems</span></div> <div class='foot'> <span class='price free'>Free</span> <span class='btn'><a href='#'>View</a></span> </div> </div> </div>";


document.getElementsByClassName('grid')[0].innerHTML = output;