console.log("Hello,Harman");
let name="harman";
let age=19;
console.log(age);
console.log(name);
let cows=2;
console.log(cows*3);
let land=20;
console.log(land/4);
let heading = document.getElementById("title");
let button = document.getElementById("btn");
let description = document.getElementById("description");
let original = heading.style.color;
let originaldescription = description.style.color;
let originalheadingtext = heading.textContent;
let originalbuttontext = button.textContent;

button.addEventListener("mouseover", function () {
    heading.textContent = "Welcome to my portfolio!";
    button.textContent = "Let's Explore!";
    heading.style.color = "black";
    description.style.color = "black";
});
button.addEventListener("mouseout", function () {

    heading.style.color = original;
    description.style.color = originaldescription;
    heading.textContent = originalheadingtext;
    button.textContent = originalbuttontext;
});
let projects=document.getElementById("projects");
let btn=document.getElementById("btn");
btn.addEventListener("click",function(){
    projects.scrollIntoView({
        behavior: "smooth"
    });
});
let button1=document.getElementById("button1");
let hero=document.getElementById("hero");
button1.addEventListener("click",function(){
    hero.scrollIntoView({
        behavior: "smooth"
    });
});
let button2=document.getElementById("button2");
let about=document.getElementById("about");
button2.addEventListener("click",function(){
    about.scrollIntoView({
        behavior: "smooth"  
    });
});
let button3=document.getElementById("button3");
button3.addEventListener("click",function(){
    projects.scrollIntoView({
        behavior: "smooth"
    });
});


let toggleButton=document.getElementById("theme-button");
let toggleButtontext=toggleButton.textContent;
let body=document.getElementById("theme");

toggleButton.addEventListener("click",function(){
body.classList.toggle("light");
if(body.classList.contains("light")) {
    toggleButton.textContent="Light Mode";
}
else{
toggleButton.textContent="Dark Mode";
}
});
console.log("Latest version loaded");