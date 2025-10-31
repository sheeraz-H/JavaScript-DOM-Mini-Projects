const testmonials = [
  {
    name: "Charise G",
    photoUrl: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D",
    text: "I am extremely satisfied with Apple's mobiles. Their products offer a seamless experience that surpasses all others on the market. Their innovation and quality are truly exceptional."
  },
  {
    name: "Sarah Johnson",
    photoUrl: "https://images.unsplash.com/photo-1701615004837-40d8573b6652?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8dXNlcnxlbnwwfDJ8MHx8fDA%3D",
    text: "Apple's mobiles offer a seamless experience like no other. Their innovative technology and sleek design make using their products a pleasure. I am always impressed by the performance and reliability of Apple devices."
  },
  {
    name: "Rachel Anderson",
    photoUrl: "https://images.unsplash.com/photo-1628157588553-5eeea00af15c?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHVzZXJ8ZW58MHwyfDB8fHww ",
    text: "I am highly impressed with Apple and their exceptional mobiles. The quality of their products is unmatched, and the sleek design is simply remarkable. I can't imagine using any other brand. Thank you, Apple, for creating such amazing devices."
  },
];

const imgEl = document.querySelector("img");
const textEl = document.querySelector(".text");
const usernameEl = document.querySelector(".username");

let idx = 0;

updateTestimonial();

function updateTestimonial(){
  const  {name, photoUrl, text} = testmonials[idx];
  imgEl.src = photoUrl;
  textEl.innerText = text;
  usernameEl.innerText = name;
  idx++;
if(idx === testmonials.length){
  idx = 0;
};
  setTimeout(() => {
    updateTestimonial();
  }, 2000);

};