document.getElementById('upload').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // عرض الصورة
    const preview = document.getElementById('preview');
    preview.src = URL.createObjectURL(file);
    preview.style.display = 'block';

    const results = document.getElementById('results');
    results.innerHTML = '<p class="loading">⏳ Analyzing image...</p>';

    preview.onload = async () => {
        // تحميل النموذج
        const model = await mobilenet.load({version: 2, alpha: 1.0});

        // تحليل الصورة
        const predictions = await model.classify(preview, 5);

        // عرض النتائج
        results.innerHTML = '';
        predictions.forEach(p => {
            const percent = (p.probability * 100).toFixed(1);
            const div = document.createElement('div');
            div.className = 'result-item';
            div.innerHTML = `
                <span class="label">${p.className}</span>
                <span class="prob">${percent}%</span>
            `;
            results.appendChild(div);
        });
    };
});