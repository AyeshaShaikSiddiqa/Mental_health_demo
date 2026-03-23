function analyzeAndRedirect() {
    const text = document.getElementById("userText").value.trim();

    if (text === "") {
        alert("Please enter some text");
        return;
    }

    const checkedBoxes = document.querySelectorAll(
        ".label-grid input[type='checkbox']:checked"
    );

    if (checkedBoxes.length === 0) {
        localStorage.removeItem("selectedLabels");
    } else {
        const selectedLabels = Array.from(checkedBoxes).map(
            box => box.value
        );
        localStorage.setItem(
            "selectedLabels",
            JSON.stringify(selectedLabels)
        );
    }

    localStorage.setItem("userText", text);

    window.location.href = "results.html";
}
