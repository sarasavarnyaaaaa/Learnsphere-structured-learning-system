/**
 * LearnSphere - Savera Community Initiative
 * Student Profile & Progress Controller (profile.js)
 */

document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const studentId = urlParams.get('id') || 'SAV-2024-042';

  renderStudentProfile(studentId);
  initAssessmentModal(studentId);
  initPrintButton();

  window.addEventListener('learnsphere:data-updated', () => {
    renderStudentProfile(studentId);
  });
});

function renderStudentProfile(studentId) {
  const student = DataStore.getStudentById(studentId) || DataStore.getStudentById('SAV-2024-042');
  if (!student) return;

  // Header Elements
  document.getElementById('breadcrumb-cohort-label').textContent = `Back to Grade ${student.grade} Cohort`;
  document.getElementById('profile-name').textContent = student.name;
  document.getElementById('profile-grade-section').textContent = `Grade ${student.grade} • ${student.section || 'Section A'}`;
  document.getElementById('profile-status-badge').textContent = student.status;
  document.getElementById('profile-id').textContent = student.id;
  document.getElementById('profile-primary-mentor').textContent = student.primaryMentor || 'Unassigned';
  document.getElementById('profile-weekend-mentor').textContent = student.weekendMentor || 'Aman Verma';
  document.getElementById('profile-enrolled-date').textContent = student.enrolled;
  document.getElementById('profile-centre').textContent = `Savera Campus Centre: ${student.campusCenter || 'OA L01'}`;

  // Circular Stats
  document.getElementById('circle-attendance').textContent = `${student.attendance || 92}%`;
  document.getElementById('label-attendance-days').textContent = `${student.attendancePresent || 46}/${student.attendanceTotal || 50} Days Present`;

  document.getElementById('circle-syllabus').textContent = `${student.syllabusDone || 68}%`;
  document.getElementById('label-syllabus-units').textContent = `${student.syllabusUnitsDone || 28}/${student.syllabusTotalUnits || 43} Units Done`;

  // Links with student ID
  const teachingUpdateUrl = `daily-teaching-update.html?student=${student.id}`;
  document.getElementById('btn-add-teaching-update').href = teachingUpdateUrl;
  document.getElementById('btn-bottom-log-session').href = teachingUpdateUrl;
  document.getElementById('cta-mentoring-title').textContent = `Mentoring ${student.name.split(' ')[0]} Today?`;

  // Coordinator Note
  const coordNoteEl = document.getElementById('profile-coord-note');
  if (coordNoteEl && student.coordinatorNotes) {
    coordNoteEl.textContent = `"${student.coordinatorNotes}"`;
  }

  // Subject Curriculum Progress Cards
  renderSubjectCards(student);

  // Teaching History Timeline
  renderTeachingTimeline(student);

  // Assessment Scores
  renderAssessmentList(student);

  // Homework Tasks
  renderHomeworkList(student);
}

function renderSubjectCards(student) {
  const container = document.getElementById('subject-cards-container');
  if (!container) return;

  const curriculum = student.subjectCurriculum && student.subjectCurriculum.length > 0
    ? student.subjectCurriculum
    : [
        { name: 'Mathematics', icon: 'fa-calculator', percentage: student.syllabusDone, status: 'On Track', chaptersDone: 6, totalChapters: 11, currentTopic: 'Linear Equations in 1 Variable', lastTaught: 'Today', mentor: 'Priya S.' },
        { name: 'Science', icon: 'fa-flask', percentage: 72, status: 'Ahead', chaptersDone: 8, totalChapters: 12, currentTopic: 'Acids, Bases & Salts', lastTaught: 'Oct 22', mentor: 'Aman V.' },
        { name: 'English', icon: 'fa-book-open', percentage: 80, status: 'Excellent', chaptersDone: 8, totalChapters: 10, currentTopic: 'Formal Letters & Tenses', lastTaught: 'Oct 20', mentor: 'Rohan R.' },
        { name: 'Social Studies', icon: 'fa-landmark', percentage: 60, status: 'Steady', chaptersDone: 6, totalChapters: 10, currentTopic: 'Our Environment & Ecosystem', lastTaught: 'Oct 18', mentor: 'Priya S.' }
      ];

  container.innerHTML = '';
  curriculum.forEach(subj => {
    let badgeClass = 'badge-sage';
    if (subj.status === 'Ahead' || subj.status === 'Excellent') badgeClass = 'badge-success';
    if (subj.status === 'Needs Remedial' || subj.status === 'Critical') badgeClass = 'badge-danger';
    if (subj.status === 'Review') badgeClass = 'badge-warning';

    const card = document.createElement('div');
    card.className = 'subject-progress-card';
    card.innerHTML = `
      <div>
        <div class="subj-card-head">
          <span class="subj-title">
            <i class="fa-solid ${subj.icon || 'fa-book'}" style="color: var(--secondary-green);"></i>
            ${subj.name}
          </span>
          <span class="badge ${badgeClass}" style="font-size: 0.72rem;">${subj.status}</span>
        </div>
        <div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 6px;">
          <span class="subj-pct">${subj.percentage}%</span>
          <span style="font-size: 0.76rem; color: var(--text-muted);">${subj.chaptersDone || 6} of ${subj.totalChapters || 11} Chapters</span>
        </div>
        <div class="mastery-bar-wrap" style="margin-bottom: 12px;">
          <div class="mastery-bar-fill" style="width: ${subj.percentage}%;"></div>
        </div>
        <div class="subj-current-topic">
          <span>CURRENT TOPIC</span>
          <strong style="color: var(--text-main); font-size: 0.78rem;">${subj.currentTopic}</strong>
        </div>
      </div>
      <div class="subj-foot">
        <span>Last taught: ${subj.lastTaught || 'Oct 24'}</span>
        <span>By ${subj.mentor || 'Priya S.'}</span>
      </div>
    `;
    container.appendChild(card);
  });
}

function renderTeachingTimeline(student) {
  const container = document.getElementById('teaching-history-timeline');
  if (!container) return;

  const sessions = DataStore.getTeachingSessions(student.id);
  container.innerHTML = '';

  if (sessions.length === 0) {
    container.innerHTML = `
      <p style="text-align: center; padding: 24px; color: var(--text-muted); font-size: 0.85rem;">
        No teaching session logs recorded for this student yet. Click "Add Teaching Update" above to record one!
      </p>
    `;
    return;
  }

  sessions.forEach(sess => {
    const item = document.createElement('div');
    item.className = 'timeline-item';
    item.innerHTML = `
      <div class="timeline-avatar-col">${sess.volunteerInitials || 'VS'}</div>
      <div class="timeline-body">
        <div class="timeline-title-row">
          <div>
            <span class="timeline-volunteer-name">${sess.volunteerName}</span>
            <span style="font-size: 0.76rem; color: var(--text-muted); margin-left: 8px;">&bull; ${sess.room || 'Room B'}</span>
          </div>
          <span class="timeline-date">${sess.date}</span>
        </div>
        <div style="margin: 4px 0 8px;">
          <span style="font-weight: 700; font-size: 0.86rem; color: var(--primary-dark);">${sess.subject}</span>
          <span class="badge badge-sage" style="margin-left: 8px; font-size: 0.72rem;">Understanding: ${sess.understandingPercent}% (${sess.understandingTag})</span>
        </div>
        <div class="timeline-topic">
          <strong>Topic Covered:</strong> ${sess.topic || sess.chapter}
        </div>
        ${sess.handoverNote ? `
          <div class="timeline-quote">
            <i class="fa-solid fa-quote-left" style="color: var(--sage-green); margin-right: 4px;"></i>
            ${sess.handoverNote}
          </div>
        ` : ''}
      </div>
    `;
    container.appendChild(item);
  });
}

function renderAssessmentList(student) {
  const container = document.getElementById('profile-assessments-list');
  if (!container) return;

  const assessments = DataStore.getAssessments(a => a.studentId === student.id);
  container.innerHTML = '';

  if (assessments.length === 0) {
    container.innerHTML = `<p style="font-size: 0.8rem; color: var(--text-muted);">No assessments recorded yet.</p>`;
    return;
  }

  assessments.slice(0, 3).forEach(ass => {
    const row = document.createElement('div');
    row.style.cssText = 'display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; background: #FAFAF8; border-radius: 8px; border: 1px solid var(--border-subtle);';
    row.innerHTML = `
      <div style="display: flex; align-items: center; gap: 10px;">
        <span style="font-size: 1.1rem; color: var(--secondary-green); font-weight: 700;">Σ</span>
        <div>
          <div style="font-weight: 700; font-size: 0.84rem; color: var(--text-main);">${ass.assessmentTitle}</div>
          <div style="font-size: 0.72rem; color: var(--text-muted);">${ass.date} &bull; Evaluated</div>
        </div>
      </div>
      <div style="text-align: right;">
        <span style="font-weight: 700; font-size: 0.95rem; color: var(--primary-dark);">${ass.score}/${ass.total}</span>
        <span class="badge ${ass.badgeClass}" style="margin-left: 6px; font-size: 0.7rem;">${ass.percentage}%</span>
      </div>
    `;
    container.appendChild(row);
  });
}

function renderHomeworkList(student) {
  const container = document.getElementById('profile-homework-list');
  if (!container) return;

  const hwList = DataStore.getHomework(h => h.studentId === student.id);
  container.innerHTML = '';

  if (hwList.length === 0) {
    container.innerHTML = `<p style="font-size: 0.8rem; color: var(--text-muted);">No assigned homework for this week.</p>`;
    return;
  }

  hwList.slice(0, 2).forEach(hw => {
    const item = document.createElement('div');
    item.style.cssText = 'padding: 10px 12px; background: #FAFAF8; border-radius: 8px; border: 1px solid var(--border-subtle); font-size: 0.82rem;';
    item.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 4px;">
        <span style="font-size: 0.72rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">
          ${hw.subject} &bull; <span style="color: ${hw.isCompleted ? 'var(--secondary-green)' : 'var(--danger-text)'};">${hw.dueDate}</span>
        </span>
        <span class="badge ${hw.badgeClass}" style="font-size: 0.7rem;">${hw.status}</span>
      </div>
      <strong style="color: var(--text-main); display: block; margin-bottom: 2px;">${hw.title}</strong>
      <p style="font-size: 0.76rem; color: var(--text-muted); line-height: 1.35;">${hw.details}</p>
    `;
    container.appendChild(item);
  });
}

function initAssessmentModal(studentId) {
  const modal = document.getElementById('modal-record-assessment');
  const openBtn = document.getElementById('btn-open-record-assessment');
  const closeBtn = document.getElementById('btn-close-assessment');
  const cancelBtn = document.getElementById('btn-cancel-assessment');
  const form = document.getElementById('form-record-assessment');
  const student = DataStore.getStudentById(studentId) || DataStore.getStudentById('SAV-2024-042');

  if (!modal || !openBtn) return;
  const closeModal = () => modal.classList.remove('active');

  openBtn.addEventListener('click', () => {
    if (student) {
      document.getElementById('modal-student-display').value = `${student.name} (${student.id}, Grade ${student.grade})`;
    }
    document.getElementById('ass-date').value = new Date().toISOString().slice(0, 10);
    modal.classList.add('active');
  });

  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('ass-title').value.trim();
    const subject = document.getElementById('ass-subject').value;
    const dateVal = document.getElementById('ass-date').value;
    const score = document.getElementById('ass-score').value;
    const total = document.getElementById('ass-total').value;
    const remarks = document.getElementById('ass-remarks').value.trim();

    DataStore.addAssessment({
      assessmentTitle: title,
      studentId: student.id,
      studentName: student.name,
      subject: subject,
      date: dateVal ? new Date(dateVal).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Today',
      score: score,
      total: total,
      remarks: remarks
    });

    closeModal();
    form.reset();
    showToast(`Assessment recorded for ${student.name}! Total scores updated.`, 'success');
    renderStudentProfile(student.id);
  });
}

function initPrintButton() {
  const btn = document.getElementById('btn-print-profile');
  if (btn) {
    btn.addEventListener('click', () => {
      window.print();
    });
  }
}
