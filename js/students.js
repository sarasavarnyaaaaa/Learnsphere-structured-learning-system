/**
 * LearnSphere - Savera Community Initiative
 * Student Management Controller (students.js)
 */

document.addEventListener('DOMContentLoaded', () => {
  let currentPage = 1;
  const pageSize = 8;
  let activeGradeBand = 'all';

  const tbody = document.getElementById('student-table-tbody');
  const searchInput = document.getElementById('filter-search-input');
  const subjectSelect = document.getElementById('filter-subject-select');
  const volunteerSelect = document.getElementById('filter-volunteer-select');
  const sortSelect = document.getElementById('filter-sort-select');
  const gradePills = document.querySelectorAll('.grade-pill-btn');
  const paginationSummary = document.getElementById('pagination-summary');

  function getFilteredStudents() {
    let list = DataStore.getStudents();
    const query = (searchInput.value || '').trim().toLowerCase();
    const subject = subjectSelect.value;
    const volunteer = volunteerSelect.value;
    const sort = sortSelect.value;

    // Search query filter
    if (query) {
      list = list.filter(s =>
        s.name.toLowerCase().includes(query) ||
        s.id.toLowerCase().includes(query) ||
        (s.school && s.school.toLowerCase().includes(query))
      );
    }

    // Grade Band filter
    if (activeGradeBand !== 'all') {
      list = list.filter(s => s.gradeBand === activeGradeBand);
    }

    // Subject filter
    if (subject !== 'all') {
      list = list.filter(s =>
        s.enrolledSubjects && s.enrolledSubjects.some(sub => sub.toLowerCase().includes(subject.toLowerCase()))
      );
    }

    // Volunteer filter
    if (volunteer !== 'all') {
      list = list.filter(s =>
        (s.assignedVolunteer && s.assignedVolunteer.toLowerCase().includes(volunteer.toLowerCase())) ||
        (s.primaryMentor && s.primaryMentor.toLowerCase().includes(volunteer.toLowerCase()))
      );
    }

    // Sorting
    list.sort((a, b) => {
      if (sort === 'progress-desc') return (b.syllabusDone || 0) - (a.syllabusDone || 0);
      if (sort === 'progress-asc') return (a.syllabusDone || 0) - (b.syllabusDone || 0);
      if (sort === 'attendance-desc') return (b.attendance || 0) - (a.attendance || 0);
      if (sort === 'name-asc') return a.name.localeCompare(b.name);
      return 0;
    });

    return list;
  }

  function renderTable() {
    const filtered = getFilteredStudents();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    if (currentPage > totalPages) currentPage = totalPages;

    const startIndex = (currentPage - 1) * pageSize;
    const pageItems = filtered.slice(startIndex, startIndex + pageSize);

    tbody.innerHTML = '';

    if (pageItems.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align: center; padding: 36px; color: var(--text-muted);">
            <i class="fa-solid fa-magnifying-glass" style="font-size: 1.6rem; margin-bottom: 8px; display: block; opacity: 0.5;"></i>
            No students match your filter criteria. Try clearing search filters.
          </td>
        </tr>
      `;
      if (paginationSummary) paginationSummary.textContent = 'Showing 0 students';
      return;
    }

    pageItems.forEach(s => {
      const tr = document.createElement('tr');

      // Badges and status
      let badgeStyle = 'badge-success';
      if (s.status === 'Needs Support') badgeStyle = 'badge-warning';
      if (s.status === 'Pending Volunteer') badgeStyle = 'badge-danger';
      if (s.status === 'Thriving') badgeStyle = 'badge-sage';

      // Bar color
      let barColor = 'green';
      if (s.syllabusDone < 45) barColor = 'red';
      else if (s.syllabusDone < 60) barColor = 'yellow';

      // Subjects pills
      const subjHtml = (s.enrolledSubjects || ['Math', 'Science'])
        .map(sub => `<span class="subject-tag">${sub.replace('Mathematics', 'Math')}</span>`)
        .join('');

      // Volunteer tag
      let volTag = `<span style="font-weight: 600; color: var(--text-main);"><span class="badge-dot dot-success" style="margin-right: 5px;"></span>${s.assignedVolunteer || s.primaryMentor}</span>`;
      if ((s.assignedVolunteer || '').includes('Unassigned')) {
        volTag = `<span class="badge badge-danger"><i class="fa-solid fa-link-slash"></i> Unassigned</span>`;
      }

      tr.innerHTML = `
        <td>
          <div class="student-table-meta">
            <div class="student-initials-badge ${s.badgeColor || 'teal'}">${s.initials}</div>
            <div>
              <span class="table-student-name">${s.name}</span>
              <span class="table-student-id">${s.id}</span>
            </div>
          </div>
        </td>
        <td><strong>Grade ${s.grade}</strong></td>
        <td>${volTag}</td>
        <td>
          <div class="subject-tag-list">${subjHtml}</div>
        </td>
        <td>
          <div class="table-progress-wrap">
            <div style="display: flex; justify-content: space-between; font-size: 0.74rem;">
              <strong>${s.syllabusDone}%</strong>
              <span style="color: var(--text-muted);">${s.stage || 'Stage 4/6'}</span>
            </div>
            <div class="table-progress-track">
              <div class="table-progress-fill ${barColor}" style="width: ${s.syllabusDone}%;"></div>
            </div>
          </div>
        </td>
        <td>
          <span class="badge ${badgeStyle}">
            ${s.status === 'Thriving' ? '<i class="fa-solid fa-star"></i>' : ''} ${s.status}
          </span>
        </td>
        <td style="font-size: 0.76rem; color: var(--text-muted); white-space: nowrap;">
          ${s.lastUpdated || 'Recently'}
        </td>
        <td>
          <div style="display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            <a href="student-profile.html?id=${s.id}" class="btn btn-outline btn-sm" title="View Profile">
              View Profile
            </a>
            ${s.assignedVolunteer === 'Unassigned' ? `
              <button class="btn btn-primary btn-sm btn-table-pair" data-id="${s.id}" data-name="${s.name}" title="Assign Volunteer">
                <i class="fa-solid fa-user-plus"></i> Pair
              </button>
            ` : `
              <button class="btn btn-outline btn-sm btn-table-edit" data-id="${s.id}" title="Edit Student">
                <i class="fa-solid fa-pen"></i>
              </button>
            `}
            <button class="btn btn-outline btn-sm btn-table-delete" data-id="${s.id}" data-name="${s.name}" title="Delete" style="color: var(--danger-text);">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </td>
      `;

      tbody.appendChild(tr);
    });

    if (paginationSummary) {
      paginationSummary.textContent = `Showing ${startIndex + 1}–${Math.min(startIndex + pageSize, total)} of ${total} students enrolled in Savera`;
    }

    attachRowActions();
  }

  function attachRowActions() {
    // Edit action
    tbody.querySelectorAll('.btn-table-edit').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const student = DataStore.getStudentById(id);
        if (student) {
          openEditModal(student);
        }
      });
    });

    // Delete action
    tbody.querySelectorAll('.btn-table-delete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const name = e.currentTarget.getAttribute('data-name');
        if (confirm(`Are you sure you want to remove ${name} (${id}) from the active student roster?`)) {
          DataStore.deleteStudent(id);
          showToast(`Student ${name} removed from roster.`, 'info');
          renderTable();
          updateHeaderStats();
        }
      });
    });

    // Pair volunteer action
    tbody.querySelectorAll('.btn-table-pair').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const name = e.currentTarget.getAttribute('data-name');
        openPairingModal(id, name);
      });
    });
  }

  // Filter Event Listeners
  searchInput.addEventListener('input', () => { currentPage = 1; renderTable(); });
  subjectSelect.addEventListener('change', () => { currentPage = 1; renderTable(); });
  volunteerSelect.addEventListener('change', () => { currentPage = 1; renderTable(); });
  sortSelect.addEventListener('change', () => { renderTable(); });

  gradePills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      gradePills.forEach(p => p.classList.remove('active'));
      e.target.classList.add('active');
      activeGradeBand = e.target.getAttribute('data-band');
      currentPage = 1;
      renderTable();
    });
  });

  // Export Directory CSV
  document.getElementById('btn-export-directory-csv').addEventListener('click', () => {
    DataStore.exportCSV('students');
    showToast('Student Directory CSV exported successfully!', 'success');
  });

  // Add Student Modal
  const addModal = document.getElementById('modal-add-student');
  const openAddBtn = document.getElementById('btn-open-add-student');
  const closeAddBtn = document.getElementById('btn-close-add-student');
  const cancelAddBtn = document.getElementById('btn-cancel-add-student');
  const addForm = document.getElementById('form-add-student');

  const closeAdd = () => addModal.classList.remove('active');
  openAddBtn.addEventListener('click', () => addModal.classList.add('active'));
  closeAddBtn.addEventListener('click', closeAdd);
  cancelAddBtn.addEventListener('click', closeAdd);

  addForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('add-student-name').value.trim();
    const grade = document.getElementById('add-student-grade').value;
    const section = document.getElementById('add-student-section').value.trim();
    const mentor = document.getElementById('add-student-mentor').value;
    const subjectsStr = document.getElementById('add-student-subjects').value.trim();
    const baseline = document.getElementById('add-student-baseline').value;

    const subjects = subjectsStr ? subjectsStr.split(',').map(s => s.trim()) : ['Mathematics', 'Science'];

    const newStudent = DataStore.addStudent({
      name,
      grade,
      section,
      primaryMentor: mentor,
      enrolledSubjects: subjects,
      syllabusDone: baseline || 50,
      avgScore: 75
    });

    closeAdd();
    addForm.reset();
    showToast(`Added ${newStudent.name} (${newStudent.id}) to directory!`, 'success');
    renderTable();
    updateHeaderStats();
  });

  // Edit Student Modal
  const editModal = document.getElementById('modal-edit-student');
  const closeEditBtn = document.getElementById('btn-close-edit-student');
  const cancelEditBtn = document.getElementById('btn-cancel-edit-student');
  const editForm = document.getElementById('form-edit-student');

  const closeEdit = () => editModal.classList.remove('active');
  closeEditBtn.addEventListener('click', closeEdit);
  cancelEditBtn.addEventListener('click', closeEdit);

  function openEditModal(student) {
    document.getElementById('edit-student-id').value = student.id;
    document.getElementById('edit-student-name').value = student.name;
    document.getElementById('edit-student-grade').value = student.grade;
    document.getElementById('edit-student-status').value = student.status || 'Active';
    document.getElementById('edit-student-mentor').value = student.primaryMentor || '';
    document.getElementById('edit-student-notes').value = student.coordinatorNotes || '';
    editModal.classList.add('active');
  }

  editForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('edit-student-id').value;
    const updated = {
      name: document.getElementById('edit-student-name').value.trim(),
      grade: parseInt(document.getElementById('edit-student-grade').value, 10),
      status: document.getElementById('edit-student-status').value,
      primaryMentor: document.getElementById('edit-student-mentor').value.trim(),
      assignedVolunteer: document.getElementById('edit-student-mentor').value.trim(),
      coordinatorNotes: document.getElementById('edit-student-notes').value.trim()
    };

    DataStore.updateStudent(id, updated);
    closeEdit();
    showToast(`Updated student profile for ${updated.name}!`, 'success');
    renderTable();
  });

  // Pairing Modal
  const pairModal = document.getElementById('modal-assign-volunteer');
  const closePairBtn = document.getElementById('btn-close-pairing');
  const cancelPairBtn = document.getElementById('btn-cancel-pairing');
  const confirmPairBtn = document.getElementById('btn-confirm-pairing');
  let pairingStudentId = null;

  const closePair = () => pairModal.classList.remove('active');
  closePairBtn.addEventListener('click', closePair);
  cancelPairBtn.addEventListener('click', closePair);

  function openPairingModal(studentId, studentName) {
    pairingStudentId = studentId;
    document.getElementById('pairing-student-name').textContent = studentName;
    pairModal.classList.add('active');
  }

  confirmPairBtn.addEventListener('click', () => {
    if (pairingStudentId) {
      const selectedVolunteer = document.getElementById('select-pairing-mentor').value;
      DataStore.updateStudent(pairingStudentId, {
        primaryMentor: selectedVolunteer,
        assignedVolunteer: selectedVolunteer,
        status: 'Active',
        lastUpdated: 'Just now • Paired'
      });
      closePair();
      showToast(`Paired mentor ${selectedVolunteer} with student!`, 'success');
      renderTable();
      updateHeaderStats();
    }
  });

  function updateHeaderStats() {
    const students = DataStore.getStudents();
    const activeEl = document.getElementById('kpi-active-learners');
    const mentorsEl = document.getElementById('kpi-mentors-count');
    const supportEl = document.getElementById('kpi-needs-support');
    const unassignedEl = document.getElementById('kpi-unassigned-count');

    if (activeEl) activeEl.textContent = students.length;
    if (mentorsEl) mentorsEl.textContent = DataStore.getMentors().length;
    if (supportEl) supportEl.textContent = students.filter(s => s.status === 'Needs Support').length;
    if (unassignedEl) unassignedEl.textContent = students.filter(s => (s.assignedVolunteer || '').includes('Unassigned')).length;
  }

  // Initial render
  renderTable();
  updateHeaderStats();
});
