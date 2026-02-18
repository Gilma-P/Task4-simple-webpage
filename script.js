// CAROUSEL ROTATION
let currentImageIndex = 0;
const carouselImages = document.querySelectorAll('.carousel-img');
const totalImages = carouselImages.length;

function rotateCarousel() {
    carouselImages.forEach(img => img.classList.remove('active'));
    carouselImages[currentImageIndex].classList.add('active');
    currentImageIndex = (currentImageIndex + 1) % totalImages;
}

// Rotate every 3 seconds
setInterval(rotateCarousel, 3000);

// CONTACT FORM
document.getElementById("contactForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const response = await fetch("https://7ytgk71f.api.sanity.io/v2023-01-01/data/mutate/production", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer skF26WE2V0czBvafLVUEvPhJQW7LJKSuwIFxyAlb7ptfz20EfEk7fL1FN9BUzVg31rLOz79UHnpojKWiV75xWy8PCCssLiNcfqCN6NIAlwbvKP0c3pRkGOkoiL4S00L25fgopoZzt8sFRlwCnc9MEaKczVygpNZBP9SVhnUgrX99ZRwRsYX4"
        },
        body: JSON.stringify({
            mutations: [
                {
                    create: {
                        _type: "contact",
                        name: name,
                        email: email,
                        message: message
                    }
                }
            ]
        })
    });

    if(response.ok){
        document.getElementById("formMessage").innerText = "Order sent successfully!";
        document.getElementById("contactForm").reset();
    } else {
        document.getElementById("formMessage").innerText = "Something went wrong.";
    }
});
