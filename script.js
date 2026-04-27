





const container = document.querySelector('.container');
const mainBox = document.querySelector('.main__div');
container.append(mainBox);




// for (let i = 0; i < 12; i++) {
//     const div = document.createElement("div");
//     div.style.background = "rgb(124, 124, 135 , 0.5)";
//     div.style.borderRadius = "10px";
//     box.append(div);
//   }

  
  async function func() {
    try {
    let data = await fetch("https://jsonplaceholder.typicode.com/comments");
    let result = await data.json();
    

    result.forEach(({ name, email, body }) => {
    const box = document.createElement('div');
    box.classList.add("main__box");

 

   
    let h2 = document.createElement("h2");
    let emailEl = document.createElement("h3");
    let bodyEl = document.createElement("p");
    h2.classList.add("div__name");
    emailEl.classList.add("div__email");
    bodyEl.classList.add("div__body");
    
    emailEl.onclick = () => window.open("https://jsonplaceholder.typicode.com/comments");

   h2.innerHTML =  name;
   emailEl.innerHTML = email;
   bodyEl.innerHTML = body;

  

   box.append(h2, emailEl, bodyEl);
      mainBox.append(box);

    });

    } catch (error) {
        console.log(error);
        
    }
}
 


func()



