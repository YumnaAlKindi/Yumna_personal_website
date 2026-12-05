const projects = [
  
{
  icon: "🌱",
  title: "Farming Application",
  description: "Graduation project: a mobile app connecting farmers with customers, with product listings, a booking system, and order management.",
  tags: ["Flutter", "Firebase", "Dart"],
  highlight: "Designed a user-friendly interface for both farmers and buyers",
  color: "green",
  code: "https://github.com/YumnaAlKindi/farmer-app.git",   // your GitHub link
  demo: ""    // leave empty or remove if there's no demo
},
{
  icon: "🧠",
  title: "Effect of AI Tools on Human Critical Thinking",
  description: "Research paper analyzing how AI tools affect human critical thinking, with a research-based evaluation of technology's influence since 2020.",
  tags: ["Research", "AI"],
  highlight: "2024",
  color: "purple",
  code: "",
  demo: ""
}
];

const skills = [
{ title: "Languages",          tags: ["Python", "JavaScript", "Dart"] },
{ title: "Mobile Development", tags: ["Flutter"] },
{ title: "Backend & Tools",    tags: ["Firebase Auth", "Firestore", "Storage", "Cloud Functions", "Git", "GitHub"] },
{ title: "Web & Integration",  tags: ["REST APIs", "JSON"] },
{ title: "Tools",              tags: ["VS Code", "Android Studio"] },
{ title: "Concepts",           tags: ["OOP", "Data Structures & Algorithms", "UI/UX Principles", "SDLC"] }
]


//projects template

const template = document.querySelector("#project-card");
const projectdiv = document.querySelector("#projects");

projects.forEach((project) => {
  const card = template.content.cloneNode(true);  

  //icon
  card.querySelector(".icon").textContent = project.icon;
  if(project.color === "blue") {
    card.querySelector(".banner").classList.add("blue");
  } 
  else if(project.color === "purple") {
    card.querySelector(".banner").classList.add("purple");
  } 
  else if(project.color === "orange") {
    card.querySelector(".banner").classList.add("orange");
  } 
  else if(project.color === "green") {
    card.querySelector(".banner").classList.add("green");
  }

  card.querySelector("h3").textContent = project.title;   
  card.querySelector("p").textContent = project.description;
  
  //tags
  const tagsdiv = card.querySelector(".tags");

  project.tags.forEach((t)=>{
        const span = document.createElement("span");
        span.textContent = t;
        span.classList.add("tag");

        tagsdiv.append(span); 
    });

  //highlights
  card.querySelector(".highlight").textContent = project.highlight;

  //links
  const links = card.querySelector(".links");
  links.querySelector(".code").href= project.codeUrl;
  links.querySelector(".demo").href= project.demoUrl;

  projectdiv.append(card);                              
});

//skills template

const skillsTemplate = document.querySelector("#skills-card");
const skillsDiv = document.querySelector("#skills");

skills.forEach((skill) => {
  const card = skillsTemplate.content.cloneNode(true);

  card.querySelector("h3").textContent = skill.title;

  const tagsdiv = card.querySelector(".tags");

    if(skill.color === "blue") {
      card.querySelector(".card").classList.add("blue");
    } 
    else if(skill.color === "purple") {
      card.querySelector(".banner").classList.add("purple");
    } 
    else if(skill.color === "orange") {
      card.querySelector(".banner").classList.add("orange");
    } 
    else if(skill.color === "green") {
      card.querySelector(".banner").classList.add("green");
    }

  skill.tags.forEach((t) => {
    const span = document.createElement("span");
    span.textContent = t;
    span.classList.add("tag");

    tagsdiv.append(span);
  });

  skillsDiv.append(card);
});
