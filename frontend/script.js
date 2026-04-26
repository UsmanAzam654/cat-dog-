function uploadImage() {
    const fileInput = document.getElementById("imageInput");
    const file = fileInput.files[0];

    // ⚠️ safety check
    if (!file) {
        alert("Please select an image first!");
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("result").innerText = data.prediction;
    })
    .catch(err => console.log(err));
}