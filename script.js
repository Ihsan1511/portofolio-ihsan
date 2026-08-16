/* =====================================================
   TAB NAVIGATION
   ===================================================== */

function showTab(tabName, button) {

    const tabs =
        document.querySelectorAll(".tab");

    const buttons =
        document.querySelectorAll(".nav-btn");


    tabs.forEach(function(tab) {

        tab.classList.remove("active");

    });


    buttons.forEach(function(btn) {

        btn.classList.remove("active");

    });


    const selected =
        document.getElementById(tabName);


    if (selected) {

        selected.classList.add("active");

    }


    if (button) {

        button.classList.add("active");

    }


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}



/* =====================================================
   GO TO SECTION
   ===================================================== */

function goTo(tabName) {

    const buttons =
        document.querySelectorAll(".nav-btn");

    let index = 0;


    if (tabName === "home") {
        index = 0;
    }

    if (tabName === "about") {
        index = 1;
    }

    if (tabName === "skills") {
        index = 2;
    }

    if (tabName === "projects") {
        index = 3;
    }

    if (tabName === "contact") {
        index = 4;
    }


    showTab(
        tabName,
        buttons[index]
    );

}



/* =====================================================
   PROJECT FILTER
   ===================================================== */

function filterProjects(category, button) {

    const projects =
        document.querySelectorAll(".project-card");

    const buttons =
        document.querySelectorAll(".filter-btn");


    buttons.forEach(function(btn) {

        btn.classList.remove("active");

    });


    button.classList.add("active");


    projects.forEach(function(project) {

        const projectCategory =
            project.dataset.category;


        if (
            category === "all" ||
            projectCategory === category
        ) {

            project.classList.remove("hide");

        } else {

            project.classList.add("hide");

        }

    });

}



/* =====================================================
   PROJECT MODAL
   ===================================================== */

function openModal(title, text) {

    const modal =
        document.getElementById("modal");


    document.getElementById(
        "modal-title"
    ).textContent = title;


    document.getElementById(
        "modal-text"
    ).textContent = text;


    modal.classList.add("show");

}


function closeModal() {

    document
        .getElementById("modal")
        .classList.remove("show");

}



/* =====================================================
   CLOSE MODAL WHEN CLICKING OUTSIDE
   ===================================================== */

document.addEventListener(
    "click",
    function(event) {

        const modal =
            document.getElementById("modal");


        if (event.target === modal) {

            closeModal();

        }

    }
);



/* =====================================================
   ESC TO CLOSE MODAL
   ===================================================== */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            closeModal();

        }

    }
);



/* =====================================================
   BACK TO TOP
   ===================================================== */

window.addEventListener(
    "scroll",
    function() {

        const button =
            document.getElementById("backTop");


        if (window.scrollY > 350) {

            button.classList.add("show");

        } else {

            button.classList.remove("show");

        }

    }
);


function backToTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}