
const container = document.getElementById('heading');
container.innerHTML = '<h1 class="h1">Web Development Services</h1>';


document.getElementById("portfolioBtn").addEventListener("click", function() {
  window.location.href = "Portfoliobutton.html";
});


document.getElementById("contactBtn").addEventListener("click", function() {
    window.location.href = "Contactbutton.html";
});



const dropdownHTML = `
  <div class="dropdown">
    <button class="dropbtn">Services</button>
    <div class="dropdown-content">
      <a href="#webdevelopment">Web Development</a>
      <a href="#app">Application Development</a>
    </div>
  </div>
`;

// Insert into a target element (e.g., a <nav> or container div)
document.querySelector('#menuboton').innerHTML = dropdownHTML;



const htmlContent = `
<section>
  <h2 class="h2" id="webdevelopment">Web Development</h2>
  <div class="webdeve">
    <div><img src="https://static.vecteezy.com/system/resources/thumbnails/072/929/774/small/a-finger-touches-a-digital-screen-displaying-a-web-development-interface-with-icons-representing-coding-cloud-computing-database-and-website-design-symbolizing-innovation-and-technological-advancement-photo.jpg" alt="" class="image"></div>
    <div>Web development is the process of building, launching, and maintaining websites and web applications that run in a web browser. It covers everything from writing code for what you see on screen to managing the servers and databases behind the scenes. Main Areas of Web Development • Front-end (client-side): Builds the visual layout, buttons, menus, and interactive features users see in their browser, mainly using HTML, CSS, and JavaScript (plus frameworks like React or Vue). • Back-end (server-side): Handles behind-the-scenes logic, user accounts, databases, APIs, and security using languages and tools like Python, Node.js, Java, PHP, and SQL or NoSQL databases. • Full-stack: Combines both front-end and back-end work to build complete web applications from end to end. Common Examples & Uses • Everyday sites: Blogs, news outlets, portfolios, and company homepages. • Web apps: Online stores, banking portals, booking tools, and browser-based productivity software. • Ongoing upkeep: Speed optimization, mobile responsiveness, security patches, and search engine readiness. On r/webdevelopment on Reddit, multiple users describe web development as a broad umbrella covering websites and web apps across front-end, back-end, and full-stack roles—distinct from web design, which centers on visual look and feel.</div>
  </div>
  <h3 class="h3" id="app">Mobile Application Development</h3>
  <div class="papp">
    <div><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvcOo8Dvv39ePPJJxyALxQRK_PfJLz6z9UQExD-5w-c-qJwnN1IJZDkPsq&s=10" alt="" class="image2"></div>
    <div>Mobile application development is the process of planning, designing, building, testing, and maintaining software for wireless handheld devices—most notably smartphones and tablets running iOS or Android. Unlike traditional desktop software, mobile apps are tailored for touch interfaces, variable network connections, and tighter hardware limits like battery life, memory, and screen size, while often tapping into device sensors (such as cameras, GPS, or accelerometers) and cloud backends. One critical difference, however, is that mobile apps are often written specifically to take advantage of the unique features of a particular mobile device. For example, a gaming app might be written to take advantage of the iPhone’s accelerometer, or a mobile health app might be written to take advantage of a smartwatch’s temperature sensor.</div>
  </div>
  </div>
</section>
`;

document.body.insertAdjacentHTML('sectioncontainer', htmlContent);




const container = document.createElement('piedepagina');
container.innerHTML = `
<div class="div">
    <div class="p">
      <div class="izquierda">
        <div>Developer:</div>
        <div>Augusto R. C.</div>
      </div>
      <div class="paraderecha">©2026 All rights reserved.</div>
    </div> 
  </div>
`;

document.body.appendChild(container.firstElementChild);