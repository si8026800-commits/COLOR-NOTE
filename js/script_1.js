const paletteList = document.getElementById("palette-list");
const pageType = document.body.dataset.page || "all";

function createPaletteCard(palette) {
    const [name, category, colorText] = palette;
    const colors = colorText.split(",");

    const colorItems = colors.map(color => `
        <div class="color-item">
            <div class="color-box" style="background-color: #${color};"></div>
            <button class="color-code" data-color="#${color}" title="클릭해서 색상 코드 복사">
                #${color}
            </button>
        </div>
    `).join("");

    return `
        <article class="palette-card">
            <div class="palette-info">
                <span class="palette-category">${category}</span>
                <h3>${name}</h3>
            </div>
            <div class="color-list">${colorItems}</div>
        </article>
    `;
}

function renderPalettes() {
    if (!paletteList) return;

    let filtered = paletteData;

    if (pageType === "pastel" || pageType === "vintage" ||
        pageType === "nature" || pageType === "modern") {
        filtered = paletteData.filter(item => item[1] ===
            pageType.charAt(0).toUpperCase() + pageType.slice(1));
        
        const categoryNames = {
            pastel: "파스텔",
            vintage: "빈티지",
            nature: "자연",
            modern: "모던"
        };
        filtered = paletteData.filter(item => item[1] === categoryNames[pageType]);
    }

    if (pageType === "home") {
        filtered = paletteData.slice(0, 8);
    }

    paletteList.innerHTML = filtered.map(createPaletteCard).join("");
}

paletteList?.addEventListener("click", async (event) => {
    const button = event.target.closest(".color-code");
    if (!button) return;

    const color = button.dataset.color;

    try {
        await navigator.clipboard.writeText(color);
        button.textContent = "복사 완료!";
        setTimeout(() => {
            button.textContent = color;
        }, 1000);
    } catch (error) {
        alert("색상 코드: " + color);
    }
});

renderPalettes();
