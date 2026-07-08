document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = 'login.html';
    return;
  }

  let allStudents = [];

  // Load Students
  async function loadStudents() {
    try {
      const res = await fetch('http://localhost:5000/api/students', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        allStudents = data.students;
        renderTable(allStudents);
        document.getElementById('totalStudents').textContent = allStudents.length;
        document.getElementById('activeStudents').textContent = allStudents.length;
      }
    } catch (error) {
      console.error("Load Error:", error);
    }
  }

  function renderTable(students) {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = students.map(s => `
      <tr>
        <td><strong>${s.studentId}</strong></td>
        <td>${s.firstName} ${s.lastName}</td>
        <td>${s.gender}</td>
        <td>${s.department || 'General'}</td>
        <td>${s.level || 'Year 1'}</td>
        <td>
          <button class="btn btn-sm btn-warning me-1" onclick="showEditModal('${s.id}')">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteStudent('${s.id}')">Delete</button>
        </td>
      </tr>
    `).join('');
  }

  function searchStudents() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    const filtered = allStudents.filter(s => 
      `${s.firstName} ${s.lastName}`.toLowerCase().includes(term) || 
      s.studentId.toLowerCase().includes(term)
    );
    renderTable(filtered);
  }

  // Add Form
  const addForm = document.getElementById('addForm');
  if (addForm) {
    addForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = {
        studentId: document.getElementById('studentId').value,
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        gender: document.getElementById('gender').value,
        department: document.getElementById('department').value || 'General',
        level: document.getElementById('level').value || 'Year 1'
      };

      try {
        const res = await fetch('http://localhost:5000/api/students', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify(data)
        });

        if (res.ok) {
          alert('✅ Mwanafunzi ameongezwa!');
          bootstrap.Modal.getInstance(document.getElementById('addModal')).hide();
          addForm.reset();
          loadStudents();
        }
      } catch (error) {
        console.error(error);
        alert('Error adding student');
      }
    });
  }

  // Edit Form
  const editForm = document.getElementById('editForm');
  if (editForm) {
    editForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = document.getElementById('editId').value;

      const data = {
        studentId: document.getElementById('editStudentId').value,
        firstName: document.getElementById('editFirstName').value,
        lastName: document.getElementById('editLastName').value,
        gender: document.getElementById('editGender').value,
        department: document.getElementById('editDepartment').value,
        level: document.getElementById('editLevel').value
      };

      await fetch(`http://localhost:5000/api/students/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(data)
      });

      bootstrap.Modal.getInstance(document.getElementById('editModal')).hide();
      loadStudents();
      alert('✅ Student updated successfully!');
    });
  }

  // Show Edit Modal
  window.showEditModal = function(id) {
    const student = allStudents.find(s => s.id === id);
    if (!student) return;

    document.getElementById('editId').value = student.id;
    document.getElementById('editStudentId').value = student.studentId;
    document.getElementById('editFirstName').value = student.firstName;
    document.getElementById('editLastName').value = student.lastName;
    document.getElementById('editGender').value = student.gender;
    document.getElementById('editDepartment').value = student.department || '';
    document.getElementById('editLevel').value = student.level || '';

    new bootstrap.Modal(document.getElementById('editModal')).show();
  };

  window.deleteStudent = function(id) {
    if (confirm('Futa mwanafunzi?')) {
      fetch(`http://localhost:5000/api/students/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      }).then(() => loadStudents());
    }
  };

  window.logout = function() {
    localStorage.clear();
    window.location.href = 'login.html';
  };

  // Initialize
  loadStudents();
});