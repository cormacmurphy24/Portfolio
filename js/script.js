// ---------- FEATURE 1: PROJECT CARDS WITH FILTERS ----------

// Every project shown in the Projects section
const projects = [
    {
      title: "Private AI for Health Data",
      year: "4th year · Final year project",
      category: "cloud",
      summary: "Testing how hospitals could use cloud AI without exposing patient details.",
      problem: "Patient notes can't go to a cloud AI service as they are, because names and IDs like PPSNs would leave the hospital.",
      work: "Built a Python prototype that finds and replaces personal details before a question goes to Azure OpenAI, added rules for Irish IDs (PPSN, MRN, Eircode), and wrote secure Terraform checked with Checkov.",
      result: "On its own the tool caught none of the Irish IDs. With my rules it caught all of them, including on test notes it hadn't seen before.",
      tags: ["Azure", "Python", "Terraform"]
    },
    {
      title: "Does Money Buy Success in F1?",
      year: "4th year · Data Visualisation",
      category: "dataviz",
      summary: "An interactive Tableau dashboard comparing F1 team budgets with results.",
      problem: "People say the richest teams win, but it's hard to see how much budget really explains results.",
      work: "Combined a Kaggle F1 results dataset with budget data I collected myself, cleaned and matched the two, and built a dashboard with filters.",
      result: "Before the 2021 budget cap, spending explained success. After it, budgets no longer separated the teams, so car design, team management and the drivers decided results.",
      tags: ["Tableau", "Data cleaning"]
    },
    {
      title: "Peptide Predictor Classifier",
      year: "3rd year · Nuritas internship",
      category: "ml",
      summary: "A model that screens peptide candidates, now live on AWS.",
      problem: "Testing every peptide configuration in the lab is slow and expensive.",
      work: "Reframed the problem from regression to classification, trained the model, and deployed it as a serverless AWS SageMaker endpoint using S3 and ECR.",
      result: "80–83% accuracy (0.70 F1), and the model is live in production.",
      tags: ["scikit-learn", "AWS SageMaker", "Docker"]
    },
    {
      title: "Characterising AI-Generated Peptides",
      year: "3rd year · Nuritas internship",
      category: "ml",
      summary: "Analysing about a million peptides made by 15 generative models.",
      problem: "The team needed to know which generative models produced the most promising peptides for four protein targets.",
      work: "Built a pipeline to characterise around one million candidates across 15 models and 4 targets, and trained a binding model.",
      result: "The binding model reached about 93% F1.",
      tags: ["Python", "MLflow", "pandas"]
    },
    {
      title: "Peptide Synthesis Difficulty Prediction",
      year: "3rd year · Nuritas internship",
      category: "ml",
      summary: "Predicting which peptides will be hard to make before lab time is spent.",
      problem: "A failed synthesis run wastes lab time and money.",
      work: "Built a Random Forest model on about 120,000 sequences and benchmarked it against my manager's existing baseline.",
      result: "Showed the baseline over-flags difficulty. The results now help the biology team decide where to spend lab time.",
      tags: ["Random Forest", "Python"]
    },
    {
      title: "Fare Play: Taxi Booking Web App",
      year: "2nd year · Group project",
      category: "web",
      summary: "A taxi booking website for Dublin.",
      problem: "Passengers need a quick way to book the right type of taxi for their trip.",
      work: "Built with SvelteKit and a Supabase database: a booking form, a Dublin map, and pages for event logs, customer details and payment history.",
      result: "Built the front end for the website.",
      tags: ["SvelteKit", "Supabase", "JavaScript"]
    },
    {
      title: "Buzzy",
      year: "Personal project",
      category: "web",
      summary: "A mobile app showing how busy Dublin pubs are, rated by the people inside.",
      problem: "You can't tell how busy a pub is until you get there.",
      work: "Designed and built a prototype in React Native with Expo, with a live map, 1–5 busyness ratings and a feed for sharing with friends.",
      result: "Working prototype tested with real users through Expo Go.",
      tags: ["React Native", "TypeScript", "Expo"]
    }
  ];
  
  const grid = document.getElementById("project-grid");
  
  // Builds a card for each project in the chosen category
  function showProjects(category) {
    let list = projects;
    if (category !== "all") {
      list = projects.filter(p => p.category === category);
    }
  
    // Message shown if a category has no projects
    if (list.length === 0) {
      grid.innerHTML = '<p class="text-body-secondary">No projects in this category yet.</p>';
      return;
    }
  
    let cards = "";
    list.forEach(p => {
      let tagBadges = "";
      p.tags.forEach(t => {
        tagBadges += `<span class="badge text-bg-light me-1">${t}</span>`;
      });
  
      cards += `
        <div class="col-md-6 col-lg-4">
          <div class="card h-100 project-card">
            <div class="card-body">
              <h3 class="h5 card-title">${p.title}</h3>
              <p class="small text-body-secondary mb-2">${p.year}</p>
              <p class="card-text">${p.summary}</p>
              ${tagBadges}
            </div>
            <div class="card-footer bg-transparent border-0">
              <button class="btn btn-link p-0" data-bs-toggle="modal" data-bs-target="#projectModal" data-index="${projects.indexOf(p)}">Read more</button>
            </div>
          </div>
        </div>`;
    });
    grid.innerHTML = cards;
  }
  
  // Filter buttons: highlight the clicked one and show its projects
  document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach(b => b.classList.remove("active"));
      button.classList.add("active");
      showProjects(button.dataset.filter);
    });
  });
  
  // Fills the project modal with the details of the card that was clicked
  document.getElementById("projectModal").addEventListener("show.bs.modal", event => {
    const p = projects[event.relatedTarget.dataset.index];
    document.getElementById("pm-title").textContent = p.title;
    document.getElementById("pm-problem").textContent = p.problem;
    document.getElementById("pm-work").textContent = p.work;
    document.getElementById("pm-result").textContent = p.result;
  });
  
  // Shows every project when the page first loads
  showProjects("all");
  
  
  // ---------- FEATURE 2: CONTACT FORM WITH FEEDBACK ----------
  
  const form = document.getElementById("contact-form");
  const sendBtn = document.getElementById("send-btn");
  
  // Checks each field when the user moves out of it
  form.querySelectorAll("input, textarea").forEach(field => {
    field.addEventListener("blur", () => {
      field.classList.toggle("is-invalid", !field.checkValidity());
      field.classList.toggle("is-valid", field.checkValidity());
    });
  });
  
  // Removes the error as soon as the field becomes valid while typing
  form.querySelectorAll("input, textarea").forEach(field => {
    field.addEventListener("input", () => {
      if (field.checkValidity()) {
        field.classList.remove("is-invalid");
        field.classList.add("is-valid");
      }
    });
  });
  
  form.addEventListener("submit", event => {
    event.preventDefault(); // stops the page from reloading
  
    // If anything is missing, show every error at once and keep what was typed
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }
  
    // Loading state: button disabled with a spinner so it can't be clicked twice
    sendBtn.disabled = true;
    sendBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending…';
  
    // After a short pause: show the success message and reset the form
    setTimeout(() => {
      bootstrap.Toast.getOrCreateInstance(document.getElementById("sent-toast")).show();
      form.reset();
      form.classList.remove("was-validated");
      form.querySelectorAll(".is-valid").forEach(f => f.classList.remove("is-valid"));
      sendBtn.disabled = false;
      sendBtn.textContent = "Send message";
    }, 1200);
  });

    // Closes the mobile menu after a link in it is tapped
    document.querySelectorAll("#menu .nav-link").forEach(link => {
        link.addEventListener("click", () => {
        const menu = bootstrap.Offcanvas.getInstance(document.getElementById("menu"));
        if (menu) {
            menu.hide();
        }
        });
    });