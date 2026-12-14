(function () {
    const toastEl = document.getElementById("liveToast");
    const toast = new bootstrap.Toast(toastEl, { delay: 2200 });
    const toastMessage = document.getElementById("toastMessage");

    function notify(msg) {
        toastMessage.textContent = msg;
        toast.show();
    }

    function clamp(val) {
        return Math.max(0, Math.min(100, Number(val) || 0));
    }

    function setBarValue(bar, value) {
        const v = clamp(value);
        bar.style.width = v + "%";
        bar.textContent = v + "%";
        bar.setAttribute("aria-valuenow", String(v));
    }

    function getBars() {
        return Array.from(document.querySelectorAll("#progressList .progress-bar"));
    }

    function syncEffectClasses() {
        const striped = document.getElementById("toggleStriped").checked;
        const animated = document.getElementById("toggleAnimated").checked;
        getBars().forEach((bar) => {
            bar.classList.toggle("progress-bar-striped", striped);
            bar.classList.toggle("progress-bar-animated", striped && animated);
        });
    }

    // สลับ active ของลิงก์ในแต่ละ Navbar เมื่อคลิก
    document.querySelectorAll(".navbar-nav .nav-link:not(.dropdown-toggle)").forEach((link) => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const navList = this.closest(".navbar-nav");
            navList.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
            this.classList.add("active");
            notify("เลือกเมนู: " + this.textContent.trim());
        });
    });

    document.querySelectorAll(".dropdown-item:not([data-bs-toggle='modal'])").forEach((item) => {
        item.addEventListener("click", function (e) {
            e.preventDefault();
            notify("คลิกเมนูย่อย: " + this.textContent.trim());
        });
    });

    // ค้นหาข้อความในหน้าและไฮไลต์
    document.getElementById("navSearchForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const q = document.getElementById("navSearchInput").value.trim().toLowerCase();
        document.querySelectorAll(".search-hit").forEach((el) => el.classList.remove("search-hit"));
        if (!q) {
            notify("พิมพ์คำที่ต้องการค้นหาก่อนครับ");
            return;
        }
        const targets = Array.from(document.querySelectorAll("nav, .progress, .card"));
        const match = targets.find((el) => el.textContent.toLowerCase().includes(q));
        if (match) {
            match.classList.add("search-hit");
            match.scrollIntoView({ behavior: "smooth", block: "center" });
            notify("พบส่วนที่ตรงกับ: " + q);
        } else {
            notify("ไม่พบข้อมูลที่ตรงกับ: " + q);
        }
    });

    // สลับโหมดมืด / สว่าง
    document.getElementById("btnToggleTheme").addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        notify(isDark ? "เปิดโหมดมืดแล้ว" : "เปิดโหมดสว่างแล้ว");
    });

    // ปุ่ม +10%, -10%, Reset
    document.getElementById("btnPlus10").addEventListener("click", function () {
        getBars().forEach((bar) => {
            const current = parseInt(bar.getAttribute("aria-valuenow"), 10) || 0;
            setBarValue(bar, current + 10);
        });
        notify("เพิ่มค่าทุกแถบ +10%");
    });

    document.getElementById("btnMinus10").addEventListener("click", function () {
        getBars().forEach((bar) => {
            const current = parseInt(bar.getAttribute("aria-valuenow"), 10) || 0;
            setBarValue(bar, current - 10);
        });
        notify("ลดค่าทุกแถบ -10%");
    });

    document.getElementById("btnReset").addEventListener("click", function () {
        document.querySelectorAll("#progressList .progress").forEach((wrapper) => {
            const bar = wrapper.querySelector(".progress-bar");
            const initial = wrapper.getAttribute("data-initial");
            if (bar && initial !== null) {
                setBarValue(bar, initial);
            }
        });
        document.getElementById("globalRange").value = 50;
        document.getElementById("rangeValueLabel").textContent = "50%";
        document.getElementById("toggleStriped").checked = true;
        document.getElementById("toggleAnimated").checked = true;
        syncEffectClasses();
        notify("รีเซ็ตค่ากลับเป็นเริ่มต้นแล้ว");
    });

    // ปรับค่าแถบด้วย Slider
    document.getElementById("globalRange").addEventListener("input", function () {
        const val = clamp(this.value);
        document.getElementById("rangeValueLabel").textContent = val + "%";
        getBars().forEach((bar) => setBarValue(bar, val));
    });

    // เปิด/ปิด Striped และ Animated
    document.getElementById("toggleStriped").addEventListener("change", syncEffectClasses);
    document.getElementById("toggleAnimated").addEventListener("change", syncEffectClasses);

    // เพิ่มแถบ Progress Bar ใหม่
    document.getElementById("addBarForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const colorClass = document.getElementById("newBarColor").value;
        const val = clamp(document.getElementById("newBarPercent").value);
        const striped = document.getElementById("toggleStriped").checked ? "progress-bar-striped" : "";
        const animated = document.getElementById("toggleAnimated").checked && striped ? "progress-bar-animated" : "";

        const wrapper = document.createElement("div");
        wrapper.className = "progress mb-3";
        wrapper.setAttribute("data-initial", String(val));

        const bar = document.createElement("div");
        bar.className = `progress-bar ${striped} ${animated} ${colorClass}`.trim();
        bar.setAttribute("role", "progressbar");
        bar.style.width = val + "%";
        bar.setAttribute("aria-valuenow", String(val));
        bar.setAttribute("aria-valuemin", "0");
        bar.setAttribute("aria-valuemax", "100");
        bar.textContent = val + "%";

        wrapper.appendChild(bar);
        document.getElementById("progressList").appendChild(wrapper);
        notify(`เพิ่มแถบใหม่ ${colorClass} (${val}%) แล้ว`);
    });
})();