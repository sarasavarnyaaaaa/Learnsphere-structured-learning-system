/**
 * LearnSphere - Savera Community Initiative
 * Daily Teaching Update Controller (teaching.js)
 */

document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const targetStudentId = urlParams.get('student') || 'SAV-2024-042';

  initStudentDropdown(targetStudentId);
  initSubjectPills();
  initProgressSlider();
  initUnderstandingCards();
  initParticipationPills();
  initDraftHandling();
  initFormSubmission();
});

let currentSelectedSubject = 'Mathematics';
let currentUnderstandingLevel = 'Got the hang of it';
let currentUnderstandingPct = 80;
let currentParticipation = 'High (Active)';

function initStudentDropdown(preselectedId) {
  const select = document.getElementById('select-learner');
  if (!select) return;

  const students = DataStore.getStudents();
  select.innerHTML = '';

  students.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.name} (ID: ${s.id}, Grade ${s.grade})`;
    if (s.id === preselectedId) opt.selected = true;
    select.appendChild(opt);
  });

  updateLearnerDossier(select.value);

  select.addEventListener('change', () => {
    updateLearnerDossier(select.value);
  });
}

function updateLearnerDossier(studentId) {
  const student = DataStore.getStudentById(studentId);
  if (!student) return;

  // Pills in Step 1
  document.getElementById('badge-student-grade').textContent = `Grade ${student.grade}`;
  document.getElementById('badge-student-subject').textContent = `Assigned Subject: ${student.enrolledSubjects ? student.enrolledSubjects[0] : 'Mathematics'}`;
  document.getElementById('badge-student-last').textContent = `Last: ${student.stage || 'Unit Review'}`;

  // Dossier elements
  document.getElementById('dossier-avatar').textContent = student.initials;
  document.getElementById('dossier-name').textContent = student.name;
  document.getElementById('dossier-roll').textContent = `Roll: ${student.id} • Grade ${student.grade}-${student.section ? student.section.slice(-1) : 'A'}`;
  document.getElementById('dossier-center').textContent = `Centre: ${student.school || 'Campus Room B'}`;
  document.getElementById('dossier-attendance').textContent = `${student.attendance || 92}%`;
  document.getElementById('dossier-attendance-detail').textContent = `${student.attendancePresent || 46}/${student.attendanceTotal || 50} Sessions`;
  document.getElementById('dossier-avg-score').textContent = `${student.avgScore || 81}/100`;

  // Slider baseline
  const slider = document.getElementById('syllabus-slider');
  if (slider && student.syllabusDone) {
    slider.value = student.syllabusDone;
    document.getElementById('slider-progress-display').textContent = `${student.syllabusDone}%`;
  }
}

function initSubjectPills() {
  const pills = document.querySelectorAll('#subject-pills-group .select-pill-item');
  pills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      pills.forEach(p => p.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      currentSelectedSubject = target.getAttribute('data-subject');
    });
  });
}

function initProgressSlider() {
  const slider = document.getElementById('syllabus-slider');
  const display = document.getElementById('slider-progress-display');
  if (slider && display) {
    slider.addEventListener('input', () => {
      display.textContent = `${slider.value}%`;
    });
  }
}

function initUnderstandingCards() {
  const cards = document.querySelectorAll('.understanding-card-option');
  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      cards.forEach(c => c.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      currentUnderstandingLevel = target.getAttribute('data-level');
      currentUnderstandingPct = parseInt(target.getAttribute('data-pct'), 10);
    });
  });
}

function initParticipationPills() {
  const pills = document.querySelectorAll('#participation-pills-group .select-pill-item');
  pills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      pills.forEach(p => p.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      currentParticipation = target.getAttribute('data-participation');
    });
  });
}

function initDraftHandling() {
  const saveDraftBtn = document.getElementById('btn-save-draft');
  const restoreDraftBtn = document.getElementById('btn-restore-draft');
  const clearBtn = document.getElementById('btn-clear-form');

  const draft = DataStore.getDraftSession();
  if (draft && restoreDraftBtn) {
    restoreDraftBtn.style.display = 'inline-flex';
    restoreDraftBtn.addEventListener('click', () => {
      loadDraftIntoForm(draft);
      showToast('Previous draft session restored!', 'info');
    });
  }

  if (saveDraftBtn) {
    saveDraftBtn.addEventListener('click', () => {
      const draftData = collectFormData();
      DataStore.saveDraftSession(draftData);
      showToast('Draft progress saved locally to browser storage!', 'success');
      if (restoreDraftBtn) restoreDraftBtn.style.display = 'inline-flex';
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (confirm('Clear form and reset all fields?')) {
        document.getElementById('teaching-log-form').reset();
        DataStore.clearDraftSession();
        if (restoreDraftBtn) restoreDraftBtn.style.display = 'none';
        showToast('Teaching update form cleared.', 'info');
      }
    });
  }
}

function collectFormData() {
  const studentSelect = document.getElementById('select-learner');
  const studentId = studentSelect.value;
  const student = DataStore.getStudentById(studentId);

  return {
    studentId: studentId,
    studentName: student ? student.name : 'Rahul Sharma',
    date: document.getElementById('session-date').value,
    duration: document.getElementById('session-duration').value,
    subject: currentSelectedSubject,
    chapter: document.getElementById('chapter-title').value,
    conceptsExplained: document.getElementById('concepts-explained').value,
    updatedProgress: document.getElementById('syllabus-slider').value,
    understandingText: currentUnderstandingLevel,
    understandingPercent: currentUnderstandingPct,
    participation: currentParticipation,
    masteryCheck: document.querySelector('input[name="mastery-check"]:checked')?.value || 'Minimal guidance needed',
    stumblingBlocks: document.getElementById('stumbling-blocks').value,
    homeworkAssigned: document.getElementById('homework-tasks').value,
    homeworkDeadline: document.getElementById('homework-deadline').value
  };
}

function loadDraftIntoForm(draft) {
  if (draft.studentId) {
    const sel = document.getElementById('select-learner');
    sel.value = draft.studentId;
    updateLearnerDossier(draft.studentId);
  }
  if (draft.chapter) document.getElementById('chapter-title').value = draft.chapter;
  if (draft.conceptsExplained) document.getElementById('concepts-explained').value = draft.conceptsExplained;
  if (draft.updatedProgress) {
    const slider = document.getElementById('syllabus-slider');
    slider.value = draft.updatedProgress;
    document.getElementById('slider-progress-display').textContent = `${draft.updatedProgress}%`;
  }
  if (draft.stumblingBlocks) document.getElementById('stumbling-blocks').value = draft.stumblingBlocks;
  if (draft.homeworkAssigned) document.getElementById('homework-tasks').value = draft.homeworkAssigned;
  if (draft.homeworkDeadline) document.getElementById('homework-deadline').value = draft.homeworkDeadline;
}

function initFormSubmission() {
  const form = document.getElementById('teaching-log-form');
  const topSaveBtn = document.getElementById('btn-top-save-submit');

  const handleSubmit = (e) => {
    if (e) e.preventDefault();

    const data = collectFormData();
    if (!data.chapter) {
      showToast('Please enter the Chapter / Unit Title.', 'warning');
      return;
    }

    const newSession = DataStore.addTeachingSession({
      studentId: data.studentId,
      studentName: data.studentName,
      date: data.date,
      duration: data.duration,
      subject: data.subject,
      chapter: data.chapter,
      topic: `${data.chapter} (${data.conceptsExplained.substring(0, 45)}...)`,
      understandingText: data.understandingText,
      understandingPercent: data.understandingPercent,
      participation: data.participation,
      handoverNote: `${data.conceptsExplained} Stumbling block: ${data.stumblingBlocks}`,
      stumblingBlocks: data.stumblingBlocks,
      homeworkAssigned: data.homeworkAssigned,
      homeworkDeadline: data.homeworkDeadline,
      updatedProgress: data.updatedProgress
    });

    showToast('Teaching Log Saved & Handed Over! Baton passed successfully to tomorrow’s volunteer 🚀', 'success', 3500);

    setTimeout(() => {
      window.location.href = `student-profile.html?id=${data.studentId}`;
    }, 1200);
  };

  form.addEventListener('submit', handleSubmit);
  if (topSaveBtn) {
    topSaveBtn.addEventListener('click', () => {
      form.requestSubmit();
    });
  }
}
