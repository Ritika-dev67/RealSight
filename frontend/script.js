
// ==========================================
// 1. DOM ELEMENTS
// ==========================================

const input = document.getElementById('fileInput');
const drop = document.getElementById('dropArea');
const choose = document.getElementById('chooseBtn');
const analyze = document.getElementById('analyzeBtn');

const preview = document.getElementById('previewWrap');
const fileRow = document.getElementById('fileRow');

let selectedFile = null;
let objectUrl = null;


// ==========================================
// 2. FILE SIZE FORMATTER
// ==========================================

function formatSize(bytes) {
    return bytes < 1024 * 1024
        ? (bytes / 1024).toFixed(1) + ' KB'
        : (bytes / 1024 / 1024).toFixed(2) + ' MB';
}


// ==========================================
// 3. LOAD SELECTED IMAGE OR VIDEO
// ==========================================

function loadFile(file) {

    if (!file) return;

    const extension = file.name.split('.').pop().toLowerCase();

    const validExtensions = [
        'jpg', 'jpeg', 'png', 'webp',
        'mp4', 'avi', 'mov', 'mkv'
    ];

    if (!validExtensions.includes(extension)) {
        alert('Please select a valid image or video file.');
        return;
    }

    selectedFile = file;

    if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
    }

    objectUrl = URL.createObjectURL(file);

    preview.innerHTML = '';
    preview.style.display = 'block';

    // Image preview
    if (['jpg', 'jpeg', 'png', 'webp'].includes(extension)) {

        const img = document.createElement('img');

        img.src = objectUrl;
        img.alt = 'Selected image preview';

        preview.appendChild(img);

    }

    // Video preview
    else {

        const video = document.createElement('video');

        video.src = objectUrl;
        video.controls = true;
        video.muted = true;

        preview.appendChild(video);
    }

    document.getElementById('uploadTitle').textContent =
        'Media ready to scan';

    document.getElementById('uploadText').textContent =
        'Preview your selected file below.';

    document.querySelector('.upload-icon').style.display = 'none';

    document.querySelector('.file-note').style.display = 'none';

    fileRow.style.display = 'flex';

    document.getElementById('fileName').textContent =
        file.name + ' · ' + formatSize(file.size);

    analyze.disabled = false;

    document.getElementById('result').style.display = 'none';

    document.getElementById('emptyState').style.display = 'flex';
}


// ==========================================
// 4. CLEAR SELECTED FILE
// ==========================================

function clearFile() {

    selectedFile = null;

    if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
    }

    objectUrl = null;

    preview.innerHTML = '';
    preview.style.display = 'none';

    fileRow.style.display = 'none';

    analyze.disabled = true;
    analyze.textContent = 'Analyze media';

    document.getElementById('uploadTitle').textContent =
        'Drop your file here';

    document.getElementById('uploadText').textContent =
        'Choose an image or video to begin authenticity analysis.';

    document.querySelector('.upload-icon').style.display = 'grid';

    document.querySelector('.file-note').style.display = 'block';

    document.getElementById('result').style.display = 'none';

    document.getElementById('emptyState').style.display = 'flex';

    input.value = '';
}


// ==========================================
// 5. FILE UPLOAD EVENTS
// ==========================================

// Choose file button
choose.addEventListener('click', () => {
    input.click();
});

// File selection
input.addEventListener('change', (event) => {
    loadFile(event.target.files[0]);
});

// Remove file button
document.getElementById('removeBtn')
    .addEventListener('click', clearFile);


// ==========================================
// 6. DRAG AND DROP EVENTS
// ==========================================

['dragenter', 'dragover'].forEach(eventName => {

    drop.addEventListener(eventName, (event) => {

        event.preventDefault();

        drop.classList.add('drag');

    });

});

['dragleave', 'drop'].forEach(eventName => {

    drop.addEventListener(eventName, (event) => {

        event.preventDefault();

        drop.classList.remove('drag');

    });

});

drop.addEventListener('drop', (event) => {

    loadFile(event.dataTransfer.files[0]);

});


// ==========================================
// 7. CONNECT FRONTEND TO FLASK BACKEND
// ==========================================

analyze.addEventListener('click', async () => {

    if (!selectedFile) {

        alert('Please select an image or video first!');

        return;
    }

    analyze.disabled = true;

    analyze.textContent = 'Analyzing media...';

    const emptyState = document.getElementById('emptyState');

    emptyState.style.display = 'flex';

    emptyState.querySelector('h3').textContent =
        'Processing media';

    emptyState.querySelector('p').textContent =
        'Python AI model is analyzing your file...';

    document.getElementById('result').style.display = 'none';


    try {

        // Create FormData
        const formData = new FormData();

        // Attach selected image or video
        formData.append('file', selectedFile);

        // Send request to Flask backend
        const response = await fetch(
            'http://127.0.0.1:5000/predict',
            {
                method: 'POST',
                body: formData
            }
        );

        // Read backend response
        const data = await response.json();

        // Handle backend errors
        if (!response.ok) {

            throw new Error(
                data.error || 'Prediction failed'
            );

        }

        console.log('Backend response:', data);

        // Display actual AI model prediction
        showResult(data);

    }

    catch (error) {

        console.error('Prediction error:', error);

        emptyState.style.display = 'flex';

        emptyState.querySelector('h3').textContent =
            'Analysis failed';

        emptyState.querySelector('p').textContent =
            error.message || 'Unable to connect to backend.';

    }

    finally {

        analyze.disabled = false;

        analyze.textContent = 'Run scan again →';

    }

});


// ==========================================
// 8. DISPLAY AI PREDICTION RESULT
// ==========================================

function showResult(data) {

    const prediction = String(data.prediction || '').toUpperCase();

    const confidence = Number(data.confidence);

    // Validate backend response
    if (
        !['REAL', 'FAKE'].includes(prediction) ||
        !Number.isFinite(confidence) ||
        confidence < 0 ||
        confidence > 100
    ) {

        throw new Error('Invalid prediction response from backend');

    }

    const isFake = prediction === 'FAKE';

    const color = isFake
        ? 'var(--red)'
        : 'var(--green)';


    // Prediction icon
    document.getElementById('resultSymbol').textContent =
        isFake ? '✧' : '✓';

    document.getElementById('resultSymbol').style.color =
        color;

    document.getElementById('resultSymbol').style.background =
        isFake ? '#3a2029' : '#15372d';


    // Prediction label
    document.getElementById('resultLabel').textContent =
        isFake
            ? 'Likely AI-generated / Fake'
            : 'Likely Authentic / Real';

    document.getElementById('resultLabel').style.color =
        color;


    // Confidence percentage
    document.getElementById('confidenceValue').textContent =
        confidence.toFixed(2) + '%';

    document.getElementById('barFill').style.width =
        confidence + '%';

    document.getElementById('barFill').style.background =
        color;


    // Media information
    document.getElementById('mediaType').textContent =
        selectedFile.type.startsWith('video/')
            ? 'VIDEO'
            : 'IMAGE';

    document.getElementById('mediaSize').textContent =
        formatSize(selectedFile.size);


    // Result description
    document.getElementById('resultSub').textContent =
        'Analysis completed using Python AI model';


    // Hide processing screen
    document.getElementById('emptyState').style.display =
        'none';


    // Display prediction result
    document.getElementById('result').style.display =
        'block';

}


// ==========================================
// 9. INITIAL STATE
// ==========================================

analyze.disabled = true;

console.log('VeriFace AI frontend initialized successfully.');






