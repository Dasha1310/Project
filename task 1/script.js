(function () {

    const input = document.getElementById("nv-input");
    const addBtn = document.getElementById("add-btn");
    const list = document.getElementById("pair-list");
    const sortNameBtn = document.getElementById("sort-name");
    const sortValueBtn = document.getElementById("sort-value");
    const deleteBtn = document.getElementById("delete");

    const regex = /^\s*[A-Za-z0-9]+\s*=\s*[A-Za-z0-9]+\s*$/;

    function addPair() {
        const text = input.value;

        if (!regex.test(text)) {
            alert("Невірний формат! Використовуйте Name=Value (тільки літери та цифри).");
            return;
        }

        const clean = text.replace(/\s*/g, "");

        const option = document.createElement("option");
        option.value = clean;
        option.text = clean;

        list.appendChild(option);
        input.value = "";
    }

    function getPairsArray() {
        const result = [];
        const options = list.options;

        for (let i = 0; i < options.length; i++) {
            const parts = options[i].value.split("=");

            result.push({
                name: parts[0],
                value: parts[1],
                raw: options[i].value
            });
        }

        return result;
    }

    function rebuildList(arr) {
        list.innerHTML = "";

        for (let i = 0; i < arr.length; i++) {
            const opt = document.createElement("option");
            opt.value = arr[i].raw;
            opt.text = arr[i].raw;
            list.appendChild(opt);
        }
    }

    function smartCompare(a, b) {
        const numA = Number(a);
        const numB = Number(b);

        if (!Number.isNaN(numA) && !Number.isNaN(numB)) {
            return numA - numB;
        }

        if (a < b) return -1;
        if (a > b) return 1;
        return 0;
    }

    function sortBy(field) {
        const arr = getPairsArray();

        arr.sort(function (x, y) {
            return smartCompare(x[field], y[field]);
        });

        rebuildList(arr);
    }

    function deleteSelected() {
        for (let i = list.options.length - 1; i >= 0; i--) {
            if (list.options[i].selected) {
                list.remove(i);
            }
        }
    }

    addBtn.onclick = addPair;
    sortNameBtn.onclick = function () {
        sortBy("name");
    };
    sortValueBtn.onclick = function () {
        sortBy("value");
    };
    deleteBtn.onclick = deleteSelected;

    input.onkeydown = function (e) {
        if (e.key === "Enter") {
            addPair();
        }
    };

})();