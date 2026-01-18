function showTip() {
    const tips = [
        "Offer fruits and vegetables as snacks instead of sweets.",
        "Encourage children to drink water instead of sugary drinks.",
        "Eat meals together as a family whenever possible.",
        "Teach children where food comes from.",
        "Introduce new healthy foods step by step."
    ];

    const randomIndex = Math.floor(Math.random() * tips.length);
    document.getElementById("tip").textContent = tips[randomIndex];
}
