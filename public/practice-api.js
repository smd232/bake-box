// practice-api.js  (GuTech practice server)
// Add this file BEFORE your own script. It pretends that a small server
// lives at https://api.gutech.example. Every other address is passed on
// to the real fetch, so real APIs still work.
(function () {
  const realFetch = window.fetch.bind(window);
  const courses = [
    { id: 1, title: "HTML Basics", category: "Web", price: 0, hours: 6 },
    { id: 2, title: "CSS Layouts", category: "Web", price: 1500, hours: 8 },
    { id: 3, title: "JavaScript Starter", category: "Web", price: 2500, hours: 10 },
    { id: 4, title: "Python for Beginners", category: "Programming", price: 2000, hours: 12 },
    { id: 5, title: "Data Analysis", category: "Data", price: 3500, hours: 14 },
    { id: 6, title: "UI Design Basics", category: "Design", price: 1800, hours: 7 }
  ];
  const events = [
    { id: 1, title: "Web Open Day", place: "Hall A" },
    { id: 2, title: "Hackathon", place: "Lab 4" },
    { id: 3, title: "Career Talk", place: "Hall B" }
  ];
  // ADDED (not in the teacher's screenshot): the Bake Box products,
  // so that Lab 12 Task 5 works. Same data as src/data/products.js.
  const products = [
    { id: 1, name: "Brownies", price: 450, inStock: true, left: 12, image: "/images/brownies.svg", description: "Fudgy, with cocoa and walnuts." },
    { id: 2, name: "Nankhatai", price: 350, inStock: true, left: 8, image: "/images/nankhatai.svg", description: "Crumbly, with cardamom and ghee." },
    { id: 3, name: "Rolls", price: 500, inStock: false, left: 0, image: "/images/rolls.svg", description: "Soft and buttery, baked fresh daily." },
    { id: 4, name: "Cupcakes", price: 400, inStock: true, left: 2, image: "/images/cupcakes.svg", description: "Vanilla sponge with creamy frosting." },
    { id: 5, name: "Cookies", price: 300, inStock: true, left: 20, image: "/images/cookies.svg", description: "Crunchy outside, chewy inside, with chocolate chips." }
  ];
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  function reply(status, body) {
    return {
      ok: status >= 200 && status < 300,
      status: status,
      json: () => wait(30).then(() => JSON.parse(JSON.stringify(body)))
    };
  }
  window.fetch = function (url, options) {
    const u = new URL(url, window.location.href);
    if (u.hostname === "offline.gutech.example") {
      return wait(400).then(() => { throw new TypeError("Failed to fetch"); });
    }
    if (u.hostname !== "api.gutech.example") return realFetch(url, options);
    const path = u.pathname.replace(/\/$/, "");
    const category = u.searchParams.get("category");
    const search = u.searchParams.get("search");
    let answer;
    let delay = 300;
    if (path === "/courses") {
      answer = reply(200, category ? courses.filter(c => c.category === category) : courses);
    } else if (/^\/courses\/\d+$/.test(path)) {
      const course = courses.find(c => c.id === Number(path.split("/")[2]));
      answer = course ? reply(200, course) : reply(404, { error: "Course not found" });
    } else if (path === "/products") {
      delay = 700;
      answer = reply(200, search
        ? products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
        : products);
    } else if (/^\/products\/\d+$/.test(path)) {
      delay = 600;
      const product = products.find(p => p.id === Number(path.split("/")[2]));
      answer = product ? reply(200, product) : reply(404, { error: "Product not found" });
    } else if (path === "/events") {
      answer = reply(200, { count: events.length, results: events });
    } else if (path === "/empty") {
      answer = reply(200, []);
    } else if (path === "/broken") {
      answer = reply(500, { error: "Server error" });
    } else {
      answer = reply(404, { error: "Not found" });
    }
    return wait(delay).then(() => answer);
  };
})();