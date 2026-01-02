(function () {

    const input = document.getElementById("nv-input");
    const addBtn = document.getElementById("add-btn");
    const list = document.getElementById("pair-list");
    const sortNameBtn = document.getElementById("sort-name");
    const sortValueBtn = document.getElementById("sort-value");
    const deleteBtn = document.getElementById("delete");

    // Дозволені тільки літери та цифри, пробіли навколо '=' допускаються
    const regex = /^\s*[A-Za-z0-9]+\s*=\s*[A-Za-z0-9]+\s*$/;

    function addPair() {
        const text = input.value;

        if (!regex.test(text)) {
            alert("Невірний формат! Використовуйте Name=Value (тільки літери та цифри).");
            return;
        }

        const clean = text.replace(/\s*/g, "");

        const option = document.createElement("option");
        option.text = clean;
        option.value = clean;

        list.appendChild(option);
        input.value = "";
    }

    function getPairsArray() {
        const arr = [];
        const options = list.options;

        for (let i = 0; i < options.length; i++) {
            const parts = options[i].value.split("=");
            arr.push({
                name: parts[0],
                value: parts[1],
                raw: options[i].value
            });
        }
        return arr;
    }

    function rebuildList(arr) {
        list.innerHTML = "";

        for (let i = 0; i < arr.length; i++) {
            const opt = document.createElement("option");
            opt.text = arr[i].raw;
            opt.value = arr[i].raw;
            list.appendChild(opt);
        }
    }

    function sortByName() {
        const arr = getPairsArray();

        arr.sort((a, b) => {
            if (a.name < b.name) return -1;
            if (a.name > b.name) return 1;
            return 0;
        });

        rebuildList(arr);
    }

    function sortByValue() {
        const arr = getPairsArray();

        arr.sort((a, b) => {
            if (a.value < b.value) return -1;
            if (a.value > b.value) return 1;
            return 0;
        });

        rebuildList(arr);
    }

    function deleteSelected() {
        const options = list.options;

        for (let i = options.length - 1; i >= 0; i--) {
            if (options[i].selected) {
                list.remove(i);
            }
        }
    }

    addBtn.onclick = addPair;
    sortNameBtn.onclick = sortByName;
    sortValueBtn.onclick = sortByValue;
    deleteBtn.onclick = deleteSelected;

    input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            addPair();
        }
    });

})();