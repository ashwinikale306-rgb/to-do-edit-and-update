const enrollForm = document.getElementById('enrollForm');
const enrollContainer = document.getElementById('enrollContainer');

const snameControl = document.getElementById('sname');
const mobileControl = document.getElementById('mobile');
const courseControl = document.getElementById('course');
const feesControl = document.getElementById('fees');
const paidControl = document.getElementById('paid');
const admDateControl = document.getElementById('admDate');
const submitBtn = document.getElementById('submitBtn');

let enrollArr = JSON.parse(localStorage.getItem('enrollArr')) || [];
let update_Id = null;

function saveData() {
    localStorage.setItem('enrollArr', JSON.stringify(enrollArr));
}

// READ
function createTable(arr) {
    let result = '';

    arr.forEach((en, i) => {
        result += `
            <tr>
                <td>${i + 1}</td>
                <td>${en.sname}</td>
                <td>${en.mobile}</td>
                <td>${en.course}</td>
                <td>₹${en.fees}</td>
                <td>₹${en.paid}</td>
                <td>${en.admDate}</td>
                <td>
                    <button class="btn btn-primary btn-sm"
                        onclick="onEdit(this)" data-id="${en.id}">Edit</button>
                    <button class="btn btn-danger btn-sm"
                        onclick="onDelete(this)" data-id="${en.id}">Delete</button>
                </td>
            </tr>
        `;
    });

    enrollContainer.innerHTML = result;
}
createTable(enrollArr);

// CREATE + UPDATE
function onSubmit(e) {
    e.preventDefault();

    let enrollObj = {
        sname: snameControl.value,
        mobile: mobileControl.value,
        course: courseControl.value,
        fees: feesControl.value,
        paid: paidControl.value,
        admDate: admDateControl.value
    };

    if (update_Id) {
        let index = enrollArr.findIndex(en => en.id == update_Id);
        enrollArr[index] = { ...enrollObj, id: update_Id };

        update_Id = null;
        submitBtn.innerText = 'Add Enrollment';
    } else {
        enrollObj.id = Date.now();
        enrollArr.push(enrollObj);
    }

    saveData();
    createTable(enrollArr);
    enrollForm.reset();
}

// EDIT
function onEdit(btn) {
    let id = btn.getAttribute('data-id');
    update_Id = id;

    let en = enrollArr.find(en => en.id == id);

    snameControl.value = en.sname;
    mobileControl.value = en.mobile;
    courseControl.value = en.course;
    feesControl.value = en.fees;
    paidControl.value = en.paid;
    admDateControl.value = en.admDate;

    submitBtn.innerText = 'Update Enrollment';
}

// DELETE
function onDelete(btn) {
    let id = btn.getAttribute('data-id');

    if (!confirm('Khatri ahe ka?')) return;

    let index = enrollArr.findIndex(en => en.id == id);

    if (index !== -1) {
        enrollArr.splice(index, 1);
        saveData();
        createTable(enrollArr);
    }
}

enrollForm.addEventListener('submit', onSubmit);