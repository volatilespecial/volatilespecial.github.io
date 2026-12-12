// V6 engine observer with intersectionObserver
const options = {
    root: null,
    rootMargin: "0px",
    scrollMargin: "0px",
    threshold: 0.7,
};

const callback = (entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            const textElements = document.querySelectorAll(".engine-text");
            textElements.forEach(text => {
                text.classList.add("visibleEngineText");
            });
            observer.unobserve(entry.target);
        }
    });
}

const observer = new IntersectionObserver(callback, options);
document.querySelectorAll(".v6Engine").forEach(img => {
    observer.observe(img);
});

function showSidebar(){
    const sideBar = document.querySelector(".sidebar");
    sideBar.classList.toggle("active");
}

function hideSidebar(){
    const sideBar = document.querySelector(".sidebar");
    sideBar.classList.toggle("active");
}

// Particles load - Vincent Garreau
particlesJS.load('particles-js', '/js/particles.json');

function projectReveal(className){
    let classNameFormat = "." + className;
    let card = document.querySelector(classNameFormat);
    card.classList.add("visibleCard");
    let body = document.body;
    body.classList.add("prevent-scroll");
}

function projectClose(className){
    let classNameFormat = "." + className;
    let card = document.querySelector(classNameFormat);
    card.classList.remove("visibleCard");
    let body = document.body;
    body.classList.remove("prevent-scroll");
}

const projectsLoad = 8;
let currentProjectCount = 0;
let totalProjectsCount = 0;
let cachedProjects = null;
let isGenerating = false;

async function projectGen(){
    if(isGenerating) return;
    if(cachedProjects && currentProjectCount >= totalProjectsCount) return;

    isGenerating = true;
    const inEnglishFolder = location.pathname.includes('/en/');

    try{
        if(!cachedProjects){
            let response;
            if(inEnglishFolder)
                response = await fetch("/js/projects_en.json");
            else
                response = await fetch("/js/projects.json");
            const data = await response.json();
            cachedProjects = data.projects;
            totalProjectsCount = cachedProjects.length;

        }
        const wrapper = document.querySelector(".projects-wrapper");
        const body = document.body;
        const projectStartIndex = currentProjectCount;
        const endIndex = Math.min(projectStartIndex + projectsLoad, totalProjectsCount);

        for(let index = projectStartIndex; index < endIndex; index++){
            const project = cachedProjects[index];

            const card = document.createElement("div");
            card.classList.add("project", "box-shadow-dark-mode");
            card.setAttribute("onclick", `projectReveal('project-${index}')`);

            const cardTitle = document.createElement("h2");
            cardTitle.classList.add("project-title");
            cardTitle.innerText = project.project_title;

            const cardDesc = document.createElement("p");
            cardDesc.classList.add("project-short-desc");
            cardDesc.innerHTML = project.project_short_desc;

            const images = project.images;

            const cardThumbnail = document.createElement("img");
            cardThumbnail.setAttribute("src", images[0].src);
            cardThumbnail.setAttribute("alt", images[0].alt);

            const cardSeeMore = document.createElement("p");
            cardSeeMore.classList.add("project-seemore");
            if(inEnglishFolder)
                cardSeeMore.innerText = "See more"
            else
                cardSeeMore.innerText = "Voir plus"

            card.appendChild(cardTitle);
            card.appendChild(cardDesc);
            card.appendChild(cardThumbnail);
            card.appendChild(cardSeeMore);

            wrapper.appendChild(card);

            const openProjectCard = document.createElement("div");
            openProjectCard.classList.add('project-card', `project-${index}`);

            const openProjectCardCloseButton = document.createElement("span");
            openProjectCardCloseButton.classList.add("project-close");
            openProjectCardCloseButton.setAttribute("onclick", `projectClose('project-${index}')`);
            openProjectCardCloseButton.innerHTML = "&times;";
            openProjectCard.appendChild(openProjectCardCloseButton);

            const openProjectCardTexts = document.createElement("div");
            openProjectCardTexts.classList.add("project-texts");

            const openProjectCardTitle = document.createElement("h2");
            openProjectCardTitle.classList.add("project-card-title");
            openProjectCardTitle.innerText = project.project_card_title;
            openProjectCardTexts.appendChild(openProjectCardTitle);

            const openProjectCardDesc = document.createElement("p");
            openProjectCardDesc.classList.add("project-desc");
            openProjectCardDesc.innerHTML = project.project_desc;
            openProjectCardTexts.appendChild(openProjectCardDesc);

            const openProjectCardLinks = document.createElement("p");
            const numberLinks = project.links.length;
            let linkString = ""
            project.links.forEach((link, indexY) => {
                linkString += `<a href='${link.href}' target='_blank'>${link.name}</a>`
                if(numberLinks - indexY != 1){
                    linkString += ' - ';
                }
            });
            openProjectCardLinks.innerHTML = linkString;  
            openProjectCardTexts.appendChild(openProjectCardLinks);

            openProjectCard.appendChild(openProjectCardTexts);

            const openProjectCardImages = document.createElement("div");

            openProjectCardImages.classList.add("project-images");
            images.forEach((image, index) => {
                if(index != 0){
                    const newImage = document.createElement("img");
                    newImage.setAttribute("src", image.src);
                    newImage.setAttribute("alt", image.alt);
                    newImage.setAttribute("loading", 'lazy');
                    openProjectCardImages.appendChild(newImage);
                }
            });
            openProjectCard.appendChild(openProjectCardImages);

            body.appendChild(openProjectCard);
        }

        currentProjectCount = endIndex;
    } finally {
        isGenerating = false;
    }
}

window.addEventListener('scroll', () => {
    if(isGenerating || currentProjectCount >= totalProjectsCount) return;

    const {scrollTop, scrollHeight, clientHeight} = document.documentElement;
    if(scrollTop + clientHeight >= scrollHeight - 50){
        projectGen();
    }
});

const SUN_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3"><path d="M14.13,14.13Q15,13.25 15,12T14.13,9.88T12,9T9.88,9.88T9,12t0.88,2.13T12,15t2.13-0.88ZM8.46,15.54Q7,14.08 7,12Q7,9.92 8.46,8.46T12,7t3.54,1.46T17,12t-1.46,3.54T12,17q-2.07,0-3.54-1.46ZM5,13H1V11H5v2Zm18,0H19V11h4v2ZM11,5V1h2V5H11Zm0,18V19h2v4H11ZM6.4,7.75L3.88,5.32L5.3,3.85l2.4,2.5L6.4,7.75Zm12.3,12.4l-2.42-2.52l1.32-1.38l2.52,2.43L18.7,20.15ZM16.25,6.4l2.43-2.52L20.15,5.3l-2.5,2.4l-1.4-1.3ZM3.85,18.7l2.53-2.43L7.75,17.6L5.33,20.13L3.85,18.7ZM12,12Z"/></svg>';
const MOON_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3"><path d="M12,21q-3.75,0-6.38-2.63T3,12T5.63,5.63T12,3q0.35,0 0.69,0.02q0.34,0.02 0.66,0.07q-1.03,0.73-1.64,1.89T11.1,7.5q0,2.25 1.57,3.82T16.5,12.9q1.38,0 2.53-0.61t1.88-1.64q0.05,0.33 0.07,0.66T21,12q0,3.75-2.63,6.38T12,21Zm0-2q2.2,0 3.95-1.21t2.55-3.16q-0.5,0.13-1,0.2t-1,0.08q-3.07,0-5.24-2.16Q9.1,10.58 9.1,7.5q0-0.5 0.08-1t0.2-1Q7.43,6.3 6.21,8.05T5,12q0,2.9 2.05,4.95T12,19Zm-0.25-6.75Z"/></svg>';

function changeThemeIcon(isDark) {
    document.querySelectorAll('.dark-mode-btn').forEach(btn => {
        const link = btn.querySelector('a');
        if (link) link.innerHTML = isDark ? SUN_SVG : MOON_SVG;
    });
}

function darkMode() {
    const root = document.documentElement;
    const nextIsDark = !root.classList.contains('dark-mode');
    root.classList.toggle('dark-mode', nextIsDark);
    localStorage.setItem('userTheme', nextIsDark ? 'dark' : 'light');
    changeThemeIcon(nextIsDark);
}

function checkLanguage() {
    const savedLanguage = localStorage.getItem('preferredLanguage');
    const file = location.pathname.split('/').pop() || 'index.html';
    const inEnglishFolder = location.pathname.includes('/en/');
    
    if(savedLanguage){
        if(savedLanguage === 'fr' && inEnglishFolder){
            location.replace(`../${file}`);
            return;
        } else if(savedLanguage === 'en' && !inEnglishFolder) {
            location.replace(`en/${file}`);
            return;
        }
    }

    const isFrench = navigator.language.toLowerCase().startsWith('fr');

    if(!isFrench && !inEnglishFolder && !savedLanguage){
        location.replace(`/en/${file}`);
    }
}

function switchLanguage(lang) {
    localStorage.setItem('preferredLanguage', lang);
}

function main(){
    const isDark = document.documentElement.classList.contains('dark-mode');
    changeThemeIcon(isDark);
    checkLanguage();
}

main();